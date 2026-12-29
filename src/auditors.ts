// 4 个免登录免费实时审查与商业基准查询工具，返回可直接执行的修复建议及开源工具或商业数据集地址。

import { VERIFIED_BENCHMARKS, type NicheBenchmark } from "./benchmarks";
import { normalizeDomain, normalizePublicUrl, safeFetchText } from "./security";

export interface CheckItem {
  check: string;
  status: "pass" | "warn" | "fail";
  detail: string;
  fix?: string;
}

type DohAnswer = { name?: string; type?: number; data?: string };
type DohResponse = { Status?: number; Answer?: DohAnswer[] };

const SEO_KIT_FOOTER =
  "\nFree MIT CLI: https://github.com/WooodHead/seo-email-audit-cli-lite\nCustom competitor pricing brief ($20) or full teardown & rewrite ($100): https://audit.windtask.com/#pricing";

const CRO_KIT_FOOTER =
  "\nFree MIT CLI: https://github.com/WooodHead/shopify-cro-audit-cli-lite\nCustom competitor pricing brief ($20) or full teardown & rewrite ($100): https://audit.windtask.com/#pricing";

/** 商业利基查询结果底部引导至实时自助 MCP、按次付费接口与定制简报 */
const NICHE_FOOTER =
  "\nNeed live queries beyond 40 curated rows? Connect MarketScope MCP (https://marketscope.windseed.app/mcp) for 31.6k commercial SaaS pricing pages, 259k digital products & 8M+ app store records — instant $19 Credit Pack or $19/mo Pro: https://marketscope.windseed.app/#pricing\nMore live checks and open-source docs: https://mcp.windtask.com\nLive Pay-Per-Event APIs (Apify Store): 31k+ SaaS ($4/1K) https://apify.com/windseed/saas-pricing-traffic-intelligence | Digital Products ($2/1K) https://apify.com/windseed/digital-products-marketplace-intel\nCustom competitor pricing brief ($20) or full teardown & rewrite ($100): https://audit.windtask.com/#pricing";

/** 去除 DNS TXT 记录外层引号并拼接多段字符串 */
function stripTxtQuotes(raw: string): string {
  const parts = raw.match(/"([^"]*)"/g);
  if (!parts) return raw.replace(/^"|"$/g, "").trim();
  return parts.map((p) => p.slice(1, -1)).join("").trim();
}

/** 通过 Cloudflare DNS-over-HTTPS 查询 TXT 或 MX 记录 */
async function queryDoh(
  name: string,
  type: "TXT" | "MX",
  fetchImpl: typeof fetch = fetch,
): Promise<string[]> {
  const url = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const resp = await fetchImpl(url, {
      method: "GET",
      signal: controller.signal,
      headers: { Accept: "application/dns-json" },
    });
    if (!resp.ok) return [];
    const data = (await resp.json()) as DohResponse;
    const answers = Array.isArray(data.Answer) ? data.Answer : [];
    const expectedType = type === "TXT" ? 16 : 15;
    return answers
      .filter((a) => a.type === expectedType && typeof a.data === "string")
      .map((a) => (type === "TXT" ? stripTxtQuotes(a.data!) : a.data!.trim()));
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

/** 从纯文本结果计算检查得分（0–100） */
function scoreChecks(checks: CheckItem[]): number {
  if (checks.length === 0) return 0;
  let total = 0;
  for (const c of checks) {
    if (c.status === "pass") total += 1;
    else if (c.status === "warn") total += 0.5;
  }
  return Math.round((total / checks.length) * 100);
}

/** 将检查明细格式化为简洁易读的文本 */
function formatChecks(title: string, score: number, checks: CheckItem[], footer: string): string {
  const lines: string[] = [`${title} — Score: ${score}/100`, ""];
  for (const c of checks) {
    const tag = c.status === "pass" ? "PASS" : c.status === "warn" ? "WARN" : "FAIL";
    lines.push(`[${tag}] ${c.check}: ${c.detail}`);
    if (c.fix) {
      lines.push(`  Fix: ${c.fix}`);
    }
  }
  lines.push(footer);
  return lines.join("\n");
}

/** 解析 SPF、DMARC、MX 和 MTA-STS 检查结果（便于单元测试复用） */
export function evaluateEmailDnsRecords(
  domain: string,
  records: { txt: string[]; dmarc: string[]; mx: string[]; mtaSts: string[] },
): { score: number; checks: CheckItem[]; text: string } {
  const checks: CheckItem[] = [];

  // 1. MX 记录检查
  if (records.mx.length > 0) {
    checks.push({
      check: "MX records",
      status: "pass",
      detail: `Found ${records.mx.length} MX record(s): ${records.mx.slice(0, 2).join(", ")}`,
    });
  } else {
    checks.push({
      check: "MX records",
      status: "warn",
      detail: `No MX records found on ${domain}.`,
      fix: `If ${domain} receives email, add MX records from your mail host (Google Workspace, Fastmail, Resend, etc.).`,
    });
  }

  // 2. SPF 记录检查
  const spfRecords = records.txt.filter((t) => /^v=spf1(\s|$)/i.test(t));
  if (spfRecords.length === 1) {
    const spf = spfRecords[0];
    if (/\+all/i.test(spf)) {
      checks.push({
        check: "SPF policy",
        status: "fail",
        detail: `Permissive +all found: ${spf}`,
        fix: `Replace +all with ~all (softfail) or -all (hardfail) in your ${domain} TXT record.`,
      });
    } else if (/~all|-all/i.test(spf)) {
      checks.push({
        check: "SPF policy",
        status: "pass",
        detail: spf,
      });
    } else {
      checks.push({
        check: "SPF policy",
        status: "warn",
        detail: `SPF exists but lacks ~all/-all terminator: ${spf}`,
        fix: `End your SPF TXT record with ~all or -all.`,
      });
    }
  } else if (spfRecords.length > 1) {
    checks.push({
      check: "SPF policy",
      status: "fail",
      detail: `Found ${spfRecords.length} SPF TXT records (RFC 7208 allows only 1).`,
      fix: `Merge all include: mechanisms into a single TXT record starting with v=spf1.`,
    });
  } else {
    checks.push({
      check: "SPF policy",
      status: "fail",
      detail: `No v=spf1 TXT record found on ${domain}.`,
      fix: `Add TXT on @ (${domain}): v=spf1 include:<your-mail-provider> ~all`,
    });
  }

  // 3. DMARC 记录检查
  const dmarcRecords = records.dmarc.filter((t) => /^v=dmarc1\b/i.test(t));
  if (dmarcRecords.length === 1) {
    const dmarc = dmarcRecords[0];
    const policyMatch = dmarc.match(/\bp=(none|quarantine|reject)\b/i);
    const policy = policyMatch ? policyMatch[1].toLowerCase() : "missing";
    if (policy === "quarantine" || policy === "reject") {
      checks.push({
        check: "DMARC policy",
        status: "pass",
        detail: `${dmarc} (enforcement: p=${policy})`,
      });
    } else if (policy === "none") {
      checks.push({
        check: "DMARC policy",
        status: "warn",
        detail: `Monitoring only (p=none): ${dmarc}`,
        fix: `After verifying clean reports for 14 days, step up to p=quarantine; pct=25 on _dmarc.${domain}.`,
      });
    } else {
      checks.push({
        check: "DMARC policy",
        status: "fail",
        detail: `DMARC TXT record is missing valid p= tag: ${dmarc}`,
        fix: `Add TXT on _dmarc.${domain}: v=DMARC1; p=none; rua=mailto:dmarc@${domain}`,
      });
    }
  } else if (dmarcRecords.length > 1) {
    checks.push({
      check: "DMARC policy",
      status: "fail",
      detail: `Found ${dmarcRecords.length} DMARC records on _dmarc.${domain}.`,
      fix: `Keep exactly one v=DMARC1 TXT record on _dmarc.${domain}.`,
    });
  } else {
    checks.push({
      check: "DMARC policy",
      status: "fail",
      detail: `No DMARC TXT record found on _dmarc.${domain}.`,
      fix: `Add TXT on _dmarc.${domain}: v=DMARC1; p=none; rua=mailto:dmarc@${domain}`,
    });
  }

  // 4. MTA-STS 检查（进阶安全项）
  const hasMtaSts = records.mtaSts.some((t) => /^v=STSv1\b/i.test(t));
  checks.push(
    hasMtaSts
      ? { check: "MTA-STS", status: "pass", detail: `Found v=STSv1 TXT on _mta-sts.${domain}.` }
      : {
          check: "MTA-STS",
          status: "warn",
          detail: `No _mta-sts.${domain} TXT record found (optional TLS enforcement).`,
          fix: `Publish https://mta-sts.${domain}/.well-known/mta-sts.txt and TXT _mta-sts.${domain}: v=STSv1; id=20261227T01`,
        },
  );

  const score = scoreChecks(checks);
  return {
    score,
    checks,
    text: formatChecks(`Email Deliverability Audit (${domain})`, score, checks, SEO_KIT_FOOTER),
  };
}

/** 工具 1：域名邮件送达率实时检查 */
export async function auditEmailDeliverability(
  rawDomain: string,
  fetchImpl: typeof fetch = fetch,
): Promise<{ isError?: boolean; text: string }> {
  const domain = normalizeDomain(rawDomain);
  if (!domain) {
    return { isError: true, text: "Invalid or restricted domain. Provide a public domain like example.com." };
  }
  const [txt, dmarc, mx, mtaSts] = await Promise.all([
    queryDoh(domain, "TXT", fetchImpl),
    queryDoh(`_dmarc.${domain}`, "TXT", fetchImpl),
    queryDoh(domain, "MX", fetchImpl),
    queryDoh(`_mta-sts.${domain}`, "TXT", fetchImpl),
  ]);
  return { text: evaluateEmailDnsRecords(domain, { txt, dmarc, mx, mtaSts }).text };
}

/** 提取 HTML 中的标签内容或属性（轻量正则，适配 Workers 无 DOM 环境） */
function extractTagText(html: string, re: RegExp): string | null {
  const m = html.match(re);
  if (!m) return null;
  return m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function getMetaContent(html: string, attrName: string, attrValue: string): string | null {
  const escaped = attrValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re1 = new RegExp(`<meta[^>]+${attrName}\\s*=\\s*["']${escaped}["'][^>]+content\\s*=\\s*["']([^"']*)["'][^>]*>`, "i");
  const re2 = new RegExp(`<meta[^>]+content\\s*=\\s*["']([^"']*)["'][^>]+${attrName}\\s*=\\s*["']${escaped}["'][^>]*>`, "i");
  return extractTagText(html, re1) ?? extractTagText(html, re2);
}

/** 解析页面技术 SEO 指标（供测试与线上调用复用） */
export function evaluateTechnicalSeoHtml(
  finalUrl: string,
  html: string,
  robotsStatus: number,
): { score: number; checks: CheckItem[]; text: string } {
  const checks: CheckItem[] = [];
  const isHttps = finalUrl.startsWith("https://");
  checks.push(
    isHttps
      ? { check: "HTTPS", status: "pass", detail: `Served over HTTPS (${finalUrl}).` }
      : { check: "HTTPS", status: "fail", detail: `Not served over HTTPS: ${finalUrl}.`, fix: "Enable TLS and 301 redirect http:// to https://." },
  );

  const title = extractTagText(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!title) {
    checks.push({ check: "Title tag", status: "fail", detail: "Missing <title> tag.", fix: "Add a descriptive 30-60 character <title>." });
  } else if (title.length >= 20 && title.length <= 65) {
    checks.push({ check: "Title tag", status: "pass", detail: `${title.length} chars — "${title.slice(0, 70)}"` });
  } else {
    checks.push({
      check: "Title tag",
      status: "warn",
      detail: `${title.length} chars (recommended 20-65) — "${title.slice(0, 70)}"`,
      fix: "Trim or expand <title> to 30-60 characters with primary intent keyword.",
    });
  }

  const desc = getMetaContent(html, "name", "description");
  if (!desc) {
    checks.push({ check: "Meta description", status: "fail", detail: "Missing <meta name=\"description\">.", fix: "Add a 110-160 character summary describing who it serves and its core outcome." });
  } else if (desc.length >= 70 && desc.length <= 165) {
    checks.push({ check: "Meta description", status: "pass", detail: `${desc.length} chars.` });
  } else {
    checks.push({ check: "Meta description", status: "warn", detail: `${desc.length} chars (recommended 70-165).`, fix: "Adjust meta description length to avoid SERP truncation." });
  }

  const canonical =
    extractTagText(html, /<link[^>]+rel\s*=\s*["']canonical["'][^>]+href\s*=\s*["']([^"']+)["'][^>]*>/i) ??
    extractTagText(html, /<link[^>]+href\s*=\s*["']([^"']+)["'][^>]+rel\s*=\s*["']canonical["'][^>]*>/i);
  checks.push(
    canonical
      ? { check: "Canonical URL", status: "pass", detail: canonical }
      : { check: "Canonical URL", status: "fail", detail: "Missing <link rel=\"canonical\">.", fix: `Add <link rel="canonical" href="${finalUrl}" /> inside <head>.` },
  );

  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) ?? [];
  if (h1Matches.length === 1) {
    checks.push({ check: "H1 heading", status: "pass", detail: "Exactly 1 <h1> found." });
  } else if (h1Matches.length === 0) {
    checks.push({ check: "H1 heading", status: "fail", detail: "No <h1> heading found.", fix: "Add one clear <h1> stating the primary topic or product promise." });
  } else {
    checks.push({ check: "H1 heading", status: "warn", detail: `Found ${h1Matches.length} <h1> tags.`, fix: "Keep a single primary <h1> and use <h2> for sub-sections." });
  }

  const viewport = getMetaContent(html, "name", "viewport");
  checks.push(
    viewport
      ? { check: "Mobile viewport", status: "pass", detail: viewport }
      : { check: "Mobile viewport", status: "fail", detail: "Missing viewport meta tag.", fix: "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">." },
  );

  const ogTitle = getMetaContent(html, "property", "og:title");
  const ogImage = getMetaContent(html, "property", "og:image");
  if (ogTitle && ogImage) {
    checks.push({ check: "Open Graph tags", status: "pass", detail: "Both og:title and og:image present." });
  } else {
    checks.push({
      check: "Open Graph tags",
      status: "warn",
      detail: `og:title=${Boolean(ogTitle)}, og:image=${Boolean(ogImage)}.`,
      fix: "Add og:title and a 1200x630 og:image for clean social and chat link previews.",
    });
  }

  const hasJsonLd = /<script[^>]+type\s*=\s*["']application\/ld\+json["'][^>]*>/i.test(html);
  checks.push(
    hasJsonLd
      ? { check: "Structured data (JSON-LD)", status: "pass", detail: "Found application/ld+json block." }
      : { check: "Structured data (JSON-LD)", status: "warn", detail: "No JSON-LD schema found.", fix: "Add SoftwareApplication, Product, or Article JSON-LD schema." },
  );

  const robotsMeta = getMetaContent(html, "name", "robots") ?? "";
  if (/noindex/i.test(robotsMeta)) {
    checks.push({ check: "Meta robots", status: "fail", detail: `Page blocks indexing: "${robotsMeta}".`, fix: "Remove noindex if this page should rank in Google." });
  } else {
    checks.push({ check: "Meta robots", status: "pass", detail: robotsMeta || "Indexable (no noindex directive)." });
  }

  if (robotsStatus === 200) {
    checks.push({ check: "robots.txt", status: "pass", detail: "HTTP 200 accessible." });
  } else {
    checks.push({ check: "robots.txt", status: "warn", detail: `HTTP ${robotsStatus || "unreachable"}.`, fix: "Publish a /robots.txt file referencing your XML sitemap." });
  }

  const score = scoreChecks(checks);
  return {
    score,
    checks,
    text: formatChecks(`Technical SEO Audit (${finalUrl})`, score, checks, SEO_KIT_FOOTER),
  };
}

/** 工具 2：网页技术 SEO 实时检查 */
export async function auditTechnicalSeo(
  rawUrl: string,
  fetchImpl: typeof fetch = fetch,
): Promise<{ isError?: boolean; text: string }> {
  const url = normalizePublicUrl(rawUrl);
  if (!url) {
    return { isError: true, text: "Invalid or restricted URL. Provide a public http(s) URL." };
  }
  const robotsUrl = new URL("/robots.txt", url.origin);
  const [page, robots] = await Promise.all([
    safeFetchText(url, { fetchImpl }),
    safeFetchText(robotsUrl, { maxBytes: 16384, accept: "text/plain,*/*", fetchImpl }),
  ]);
  if (!page.ok && page.status === 0) {
    return { isError: true, text: `Unable to fetch ${url.toString()}: ${page.error || "network error"}` };
  }
  return { text: evaluateTechnicalSeoHtml(page.finalUrl, page.text, robots.status).text };
}

/** 解析电商 / Shopify 转化率关键信号（供测试与线上调用复用） */
export function evaluateShopifyCroHtml(
  finalUrl: string,
  html: string,
): { score: number; checks: CheckItem[]; text: string } {
  const lower = html.toLowerCase();
  const checks: CheckItem[] = [];

  const hasViewport = Boolean(getMetaContent(html, "name", "viewport"));
  const isHttps = finalUrl.startsWith("https://");
  checks.push(
    isHttps && hasViewport
      ? { check: "HTTPS & mobile viewport", status: "pass", detail: "HTTPS active and mobile viewport configured." }
      : {
          check: "HTTPS & mobile viewport",
          status: "fail",
          detail: `https=${isHttps}, viewport=${hasViewport}.`,
          fix: "Serve over HTTPS and include a responsive mobile viewport tag.",
        },
  );

  const hasProductSchema = /application\/ld\+json/i.test(html) && /"@type"\s*:\s*"(product|offer|aggregateoffer)"/i.test(html);
  checks.push(
    hasProductSchema
      ? { check: "Product / Offer JSON-LD", status: "pass", detail: "Found Product or Offer structured data." }
      : {
          check: "Product / Offer JSON-LD",
          status: "warn",
          detail: "No Product/Offer JSON-LD detected.",
          fix: "Add Product + Offer schema (price, currency, availability) for rich search results.",
        },
  );

  const hasPrice = /(\$|€|£|¥)\s?\d+([.,]\d{2})?/.test(html) || /\b(usd|eur|gbp|cad|aud)\b/i.test(lower);
  checks.push(
    hasPrice
      ? { check: "Visible pricing & currency", status: "pass", detail: "Currency/price signals detected in HTML." }
      : {
          check: "Visible pricing & currency",
          status: "warn",
          detail: "No obvious price/currency cue detected in static HTML.",
          fix: "Ensure price and currency render visibly above the fold without waiting on slow JS.",
        },
  );

  const hasCta = /(add to cart|buy now|shop now|get started|start free trial|checkout|add to bag|order now)/i.test(html);
  checks.push(
    hasCta
      ? { check: "Primary purchase CTA", status: "pass", detail: "Action-oriented buy/cart/trial CTA detected." }
      : {
          check: "Primary purchase CTA",
          status: "fail",
          detail: "No clear buy/add-to-cart CTA wording detected.",
          fix: "Place a high-contrast primary CTA (e.g., Add to cart / Buy now) above the fold.",
        },
  );

  const hasTrust = /(free shipping|shipping policy|return policy|money[- ]back|refund|warranty|guarantee)/i.test(html);
  checks.push(
    hasTrust
      ? { check: "Shipping / refund reassurance", status: "pass", detail: "Trust, shipping, or refund cues found." }
      : {
          check: "Shipping / refund reassurance",
          status: "warn",
          detail: "No shipping, return, or refund guarantee cues detected.",
          fix: "Add a short line under the buy button stating shipping speed and return/refund policy.",
        },
  );

  const hasSocialProof = /(reviews?|rated\s+\d|★|testimonials?|stars?|verified buyer|trusted by)/i.test(html);
  checks.push(
    hasSocialProof
      ? { check: "Social proof / reviews", status: "pass", detail: "Review or rating cues detected." }
      : {
          check: "Social proof / reviews",
          status: "warn",
          detail: "No visible customer review or rating signals found.",
          fix: "Place verified review counts or real customer outcomes near the CTA.",
        },
  );

  const hasExpressPay = /(shop pay|apple pay|google pay|paypal|stripe|klarna|afterpay|dodo)/i.test(html);
  checks.push(
    hasExpressPay
      ? { check: "Express checkout cues", status: "pass", detail: "Recognized fast-payment method cues detected." }
      : {
          check: "Express checkout cues",
          status: "warn",
          detail: "No express checkout badges (Shop Pay, Apple Pay, PayPal, Stripe) detected.",
          fix: "Display supported express checkout options near cart/buy controls to reduce drop-off.",
        },
  );

  const hasOg = Boolean(getMetaContent(html, "property", "og:image")) && Boolean(getMetaContent(html, "property", "og:title"));
  checks.push(
    hasOg
      ? { check: "Share preview (OG tags)", status: "pass", detail: "Both og:title and og:image present." }
      : {
          check: "Share preview (OG tags)",
          status: "warn",
          detail: "Incomplete Open Graph sharing tags.",
          fix: "Add product title and 1200x630 image to og:title / og:image.",
        },
  );

  const score = scoreChecks(checks);
  return {
    score,
    checks,
    text: formatChecks(`Shopify / E-Commerce CRO Audit (${finalUrl})`, score, checks, CRO_KIT_FOOTER),
  };
}

/** 工具 3：电商 / Shopify 页面转化要素实时检查 */
export async function auditShopifyCro(
  rawUrl: string,
  fetchImpl: typeof fetch = fetch,
): Promise<{ isError?: boolean; text: string }> {
  const url = normalizePublicUrl(rawUrl);
  if (!url) {
    return { isError: true, text: "Invalid or restricted URL. Provide a public http(s) URL." };
  }
  const page = await safeFetchText(url, { fetchImpl });
  if (!page.ok && page.status === 0) {
    return { isError: true, text: `Unable to fetch ${url.toString()}: ${page.error || "network error"}` };
  }
  return { text: evaluateShopifyCroHtml(page.finalUrl, page.text).text };
}

/** 工具 4：查询 40 条已核验商业化数字商品与 SaaS 基准（免费返回前 5 条） */
export function searchPaidSaasNiches(args: {
  query?: string;
  category?: string;
  limit?: number;
}): { text: string; matches: NicheBenchmark[] } {
  const q = (args.query ?? "").trim().toLowerCase();
  const cat = (args.category ?? "").trim().toLowerCase();
  const limit = Math.min(Math.max(Number(args.limit) || 5, 1), 5);

  const filtered = VERIFIED_BENCHMARKS.filter((item) => {
    if (cat && cat !== "all" && item.category !== cat) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.platform.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const shown = filtered.slice(0, limit);
  if (shown.length === 0) {
    return {
      matches: [],
      text:
        `No benchmark matched query="${q}" category="${cat || "all"}". Try categories: seo-email, ecommerce, productivity, ai-dev, saas.` +
        NICHE_FOOTER,
    };
  }

  const lines = [
    `Verified Paid Digital Product & SaaS Benchmarks (showing ${shown.length} of ${filtered.length} matching curated rows):`,
    "",
  ];
  for (const r of shown) {
    const rev = `$${r.estRevenueUsd.toLocaleString("en-US")}`;
    const sales = r.salesCount !== null ? ` · sales=${r.salesCount}` : "";
    lines.push(`- [${r.platform}] ${r.title} (${r.category}) — $${r.priceUsd} · ratings=${r.ratingCount}${sales} · est_rev=${rev}`);
    lines.push(`  ${r.url}`);
  }
  lines.push(NICHE_FOOTER);
  return { matches: shown, text: lines.join("\n") };
}
