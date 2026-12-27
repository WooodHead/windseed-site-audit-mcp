// 网络请求安全校验模块：防止 SSRF 访问内网地址，并限制响应体积与超时时间。

const MAX_RESPONSE_BYTES = 512 * 1024;
const DEFAULT_TIMEOUT_MS = 8000;

/** 校验纯域名格式，防止注入非法字符或内网主机名 */
export function normalizeDomain(raw: string): string | null {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .split("?")[0]
    .split("#")[0]
    .split(":")[0]
    .replace(/\.+$/, "");

  if (!cleaned || cleaned.length > 253) return null;
  if (isBlockedHost(cleaned)) return null;
  // 至少包含一个点，每段仅允许字母、数字和连字符
  const labels = cleaned.split(".");
  if (labels.length < 2) return null;
  const labelRe = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
  for (const label of labels) {
    if (!labelRe.test(label)) return null;
  }
  // 顶级域不能全为数字（屏蔽 IPv4 地址直接传入）
  if (/^\d+$/.test(labels[labels.length - 1])) return null;
  return cleaned;
}

/** 判断主机名是否属于本地、内网或保留地址 */
export function isBlockedHost(hostname: string): boolean {
  const h = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "").replace(/\.+$/, "");
  if (!h) return true;
  if (
    h === "localhost" ||
    h.endsWith(".localhost") ||
    h.endsWith(".local") ||
    h.endsWith(".internal") ||
    h.endsWith(".arpa") ||
    h === "metadata.google.internal" ||
    h === "metadata"
  ) {
    return true;
  }

  // 屏蔽 IPv6 字面量与 IPv4 映射地址
  if (h.includes(":")) return true;

  // 屏蔽纯数字/十六进制/八进制 IPv4 写法
  if (/^\d+$/.test(h) || /^0x[0-9a-f]+$/i.test(h)) return true;

  const ipv4Match = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    // 一律拒绝裸 IPv4 请求，避免绕过域名校验访问内网或云元数据服务
    return true;
  }

  // 拦截含十进制/十六进制点分 IP 变体
  const parts = h.split(".");
  if (parts.length > 0 && parts.every((p) => /^(0x[0-9a-f]+|\d+)$/i.test(p))) {
    return true;
  }

  return false;
}

/** 校验并规范化待抓取的公开网页地址（仅允许 http / https） */
export function normalizePublicUrl(raw: string): URL | null {
  const input = raw.trim();
  if (!input) return null;
  // 若已带其他协议前缀（如 file:、ftp:、javascript:），直接拒绝
  if (/^[a-z][a-z0-9+.-]*:/i.test(input) && !/^https?:\/\//i.test(input)) {
    return null;
  }
  const withScheme = /^https?:\/\//i.test(input) ? input : `https://${input}`;
  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  if (parsed.username || parsed.password) return null;
  if (!parsed.hostname.includes(".")) return null;
  if (isBlockedHost(parsed.hostname)) return null;
  if (parsed.port && parsed.port !== "80" && parsed.port !== "443") return null;
  return parsed;
}

/** 受限抓取公网文本内容，拦截内网重定向并限制最大读取字节 */
export async function safeFetchText(
  initialUrl: URL,
  opts?: { timeoutMs?: number; maxBytes?: number; accept?: string; fetchImpl?: typeof fetch },
): Promise<{ ok: boolean; status: number; finalUrl: string; text: string; truncated: boolean; error?: string }> {
  const timeoutMs = opts?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxBytes = opts?.maxBytes ?? MAX_RESPONSE_BYTES;
  const fetcher = opts?.fetchImpl ?? fetch;

  let current = initialUrl;
  let redirects = 0;

  while (redirects <= 3) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const resp = await fetcher(current.toString(), {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent": "WindSeedSiteAuditMCP/1.0 (+https://mcp.windtask.com)",
          Accept: opts?.accept ?? "text/html,application/xhtml+xml,text/plain;q=0.8,*/*;q=0.2",
        },
      });

      if (resp.status >= 300 && resp.status < 400) {
        const loc = resp.headers.get("location");
        if (!loc) {
          return { ok: false, status: resp.status, finalUrl: current.toString(), text: "", truncated: false, error: "Redirect missing Location header" };
        }
        const nextUrl = new URL(loc, current);
        if (nextUrl.protocol !== "https:" && nextUrl.protocol !== "http:") {
          return { ok: false, status: resp.status, finalUrl: current.toString(), text: "", truncated: false, error: "Blocked non-HTTP redirect" };
        }
        if (isBlockedHost(nextUrl.hostname) || nextUrl.username || nextUrl.password) {
          return { ok: false, status: resp.status, finalUrl: current.toString(), text: "", truncated: false, error: "Blocked redirect to restricted host" };
        }
        if (nextUrl.port && nextUrl.port !== "80" && nextUrl.port !== "443") {
          return { ok: false, status: resp.status, finalUrl: current.toString(), text: "", truncated: false, error: "Blocked redirect to non-standard port" };
        }
        current = nextUrl;
        redirects += 1;
        continue;
      }

      const reader = resp.body?.getReader();
      if (!reader) {
        const text = (await resp.text()).slice(0, maxBytes);
        return { ok: resp.ok, status: resp.status, finalUrl: current.toString(), text, truncated: false };
      }

      const chunks: Uint8Array[] = [];
      let total = 0;
      let truncated = false;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value) continue;
        if (total + value.byteLength > maxBytes) {
          const remaining = maxBytes - total;
          if (remaining > 0) chunks.push(value.subarray(0, remaining));
          truncated = true;
          await reader.cancel().catch(() => {});
          break;
        }
        chunks.push(value);
        total += value.byteLength;
      }

      const merged = new Uint8Array(chunks.reduce((acc, c) => acc + c.byteLength, 0));
      let offset = 0;
      for (const c of chunks) {
        merged.set(c, offset);
        offset += c.byteLength;
      }
      const text = new TextDecoder("utf-8", { fatal: false, ignoreBOM: false }).decode(merged);
      return { ok: resp.ok, status: resp.status, finalUrl: current.toString(), text, truncated };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return { ok: false, status: 0, finalUrl: current.toString(), text: "", truncated: false, error: msg };
    } finally {
      clearTimeout(timer);
    }
  }

  return { ok: false, status: 0, finalUrl: current.toString(), text: "", truncated: false, error: "Too many redirects" };
}
