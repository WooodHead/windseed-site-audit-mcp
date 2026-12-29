// WindSeed 远程 MCP 服务端（Streamable HTTP，Cloudflare Worker）
// 支持 initialize、notifications/initialized、ping、tools/list 与 tools/call，供 Claude Code / Cursor / VS Code 直接接入。

import {
  auditEmailDeliverability,
  auditShopifyCro,
  auditTechnicalSeo,
  searchPaidSaasNiches,
} from "./auditors";
import { renderLandingHtml } from "./landing";

export interface Env {
  CORE_FEATURE_EVENTS?: AnalyticsEngineDataset;
}

type JsonRpcRequest = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
};

const SUPPORTED_PROTOCOL_VERSION = "2025-03-26";
const SERVER_INFO = {
  name: "windseed-site-audit-mcp",
  version: "1.0.0",
};

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, MCP-Protocol-Version",
};

export const TOOL_DEFINITIONS = [
  {
    name: "audit_email_deliverability",
    description:
      "Check live MX, SPF, DMARC, and MTA-STS DNS records for a public domain and return concrete copy-paste DNS fixes.",
    inputSchema: {
      type: "object",
      properties: {
        domain: {
          type: "string",
          description: "Public domain name to check (e.g. example.com).",
        },
      },
      required: ["domain"],
      additionalProperties: false,
    },
  },
  {
    name: "audit_technical_seo",
    description:
      "Audit a public webpage for HTTPS, title length, meta description, canonical URL, H1 count, mobile viewport, Open Graph tags, JSON-LD, meta robots, and robots.txt.",
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: "Public http(s) URL to audit (e.g. https://example.com/).",
        },
      },
      required: ["url"],
      additionalProperties: false,
    },
  },
  {
    name: "audit_shopify_cro",
    description:
      "Audit a public Shopify or e-commerce page for mobile readiness, Product/Offer JSON-LD, visible pricing, primary buy CTA, shipping/refund reassurance, reviews, express checkout cues, and OG sharing tags.",
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: "Public http(s) storefront or product URL.",
        },
      },
      required: ["url"],
      additionalProperties: false,
    },
  },
  {
    name: "search_paid_saas_niches",
    description:
      "Search 40 verified commercial SaaS, SEO, e-commerce, productivity, and AI-dev product benchmarks with real prices and estimated revenue (returns up to 5 free matches).",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Optional keyword filter (e.g. seo, shopify, notion, email, automation).",
        },
        category: {
          type: "string",
          enum: ["all", "seo-email", "ecommerce", "productivity", "ai-dev", "saas"],
          description: "Optional category filter.",
        },
        limit: {
          type: "number",
          description: "Number of results to return (1-5, default 5).",
        },
      },
      additionalProperties: false,
    },
  },
] as const;

/** 非阻塞记录 MCP 调用统计到 Analytics Engine（绝不影响响应速度或报错） */
function logAeEvent(env: Env, featureId: string, entryPoint: string, status: "succeeded" | "failed") {
  try {
    env.CORE_FEATURE_EVENTS?.writeDataPoint({
      indexes: ["windseed-mcp-server"],
      blobs: [
        crypto.randomUUID(),
        crypto.randomUUID(),
        "WindSeed Site Audit MCP",
        "mcp_server",
        "1.0.0",
        featureId,
        featureId,
        status,
        "mcp_remote",
        entryPoint,
        "",
        "",
        "en",
        "prod",
      ],
      doubles: [1],
    });
  } catch {
    // 忽略统计写入异常
  }
}

function jsonResponse(body: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...(extraHeaders ?? {}),
    },
  });
}

function rpcError(id: string | number | null, code: number, message: string, status = 200): Response {
  return jsonResponse({ jsonrpc: "2.0", id, error: { code, message } }, status);
}

/** 处理单条 JSON-RPC 2.0 MCP 请求（支持传入 fetchImpl 方便单元测试） */
export async function handleMcpRpc(
  req: JsonRpcRequest,
  env: Env = {},
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  const id = req.id === undefined ? null : req.id;
  const method = req.method;

  if (req.jsonrpc !== "2.0" || typeof method !== "string") {
    return rpcError(id, -32600, "Invalid JSON-RPC 2.0 request");
  }

  // 通知类消息无需响应内容
  if (method === "notifications/initialized" || method.startsWith("notifications/")) {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  if (method === "ping") {
    return jsonResponse({ jsonrpc: "2.0", id, result: {} });
  }

  if (method === "initialize") {
    const clientVersion =
      typeof req.params?.protocolVersion === "string" ? req.params.protocolVersion : SUPPORTED_PROTOCOL_VERSION;
    const protocolVersion =
      clientVersion === "2024-11-05" || clientVersion === "2025-03-26" || clientVersion === "2025-06-18" || clientVersion === "2025-11-25"
        ? clientVersion
        : SUPPORTED_PROTOCOL_VERSION;
    logAeEvent(env, "mcp_initialize", "initialize", "succeeded");
    return jsonResponse(
      {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion,
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER_INFO,
        },
      },
      200,
      { "MCP-Protocol-Version": protocolVersion },
    );
  }

  if (method === "tools/list") {
    logAeEvent(env, "mcp_tools_list", "tools_list", "succeeded");
    return jsonResponse({ jsonrpc: "2.0", id, result: { tools: TOOL_DEFINITIONS } });
  }

  if (method === "tools/call") {
    const params = req.params ?? {};
    const toolName = typeof params.name === "string" ? params.name : "";
    const args = (params.arguments && typeof params.arguments === "object"
      ? params.arguments
      : {}) as Record<string, unknown>;

    if (toolName === "audit_email_deliverability") {
      const domain = typeof args.domain === "string" ? args.domain : "";
      const out = await auditEmailDeliverability(domain, fetchImpl);
      logAeEvent(env, "mcp_tool_call", "audit_email_deliverability", out.isError ? "failed" : "succeeded");
      return jsonResponse({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: out.text }],
          isError: Boolean(out.isError),
        },
      });
    }

    if (toolName === "audit_technical_seo") {
      const url = typeof args.url === "string" ? args.url : "";
      const out = await auditTechnicalSeo(url, fetchImpl);
      logAeEvent(env, "mcp_tool_call", "audit_technical_seo", out.isError ? "failed" : "succeeded");
      return jsonResponse({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: out.text }],
          isError: Boolean(out.isError),
        },
      });
    }

    if (toolName === "audit_shopify_cro") {
      const url = typeof args.url === "string" ? args.url : "";
      const out = await auditShopifyCro(url, fetchImpl);
      logAeEvent(env, "mcp_tool_call", "audit_shopify_cro", out.isError ? "failed" : "succeeded");
      return jsonResponse({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: out.text }],
          isError: Boolean(out.isError),
        },
      });
    }

    if (toolName === "search_paid_saas_niches") {
      const out = searchPaidSaasNiches({
        query: typeof args.query === "string" ? args.query : undefined,
        category: typeof args.category === "string" ? args.category : undefined,
        limit: typeof args.limit === "number" ? args.limit : undefined,
      });
      logAeEvent(env, "mcp_tool_call", "search_paid_saas_niches", "succeeded");
      return jsonResponse({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: out.text }] },
      });
    }

    return rpcError(id, -32602, `Unknown tool: ${toolName}`);
  }

  return rpcError(id, -32601, `Method not found: ${method}`);
}

// IndexNow 公开校验密钥（供 Bing / ChatGPT Search / Yandex 等验证站点并加速抓取）
const INDEXNOW_KEY = "9d4b2a7e6f1c40b8a3d5e7f9123456ab";

const LLMS_TXT = `# WindSeed Site Audit MCP Server

> Free remote Model Context Protocol (MCP) server over Streamable HTTP (no API key required) for live SPF/DMARC checks, technical SEO audits, Shopify CRO checks, and verified SaaS pricing benchmarks.

- Endpoint: https://mcp.windtask.com/mcp
- Docs: https://mcp.windtask.com/
- Glama Connector: https://glama.ai/mcp/connectors/com.windtask/site-audit
- Companion MIT Source: https://github.com/WooodHead/windseed-site-audit-mcp

## 4 Free Read-Only Tools
- audit_email_deliverability({ domain }): live MX, SPF, DMARC, and MTA-STS records via Cloudflare DoH.
- audit_technical_seo({ url }): HTTPS, title, meta description, canonical, H1, viewport, Open Graph, JSON-LD, meta robots, and robots.txt.
- audit_shopify_cro({ url }): mobile readiness, Product/Offer schema, pricing cues, buy CTAs, shipping/refund reassurance, reviews, and express pay badges.
- search_paid_saas_niches({ query?, category?, limit? }): searches 40 verified commercial SaaS benchmarks (up to 5 free matches).

## Custom Research & Rewrites (TeardownDesk)
- Competitor Pricing & Pain-Point Pack ($20 one-time, 24h) & Full Teardown + Rewrite ($100 one-time, 48h): https://audit.windtask.com/#pricing

## Live Market-Intel MCP (MarketScope)
- Remote endpoint (free 10 calls/day without key): https://marketscope.windseed.app/mcp
- Self-serve $19 Credit Pack or $19/mo Pro (31.6k SaaS pricing pages, 259k digital products & 8M+ app store records): https://marketscope.windseed.app/#pricing

## Live Pay-Per-Event Data APIs (Apify Store)
- SaaS Pricing & Traffic Database (31k+ Tools, $4/1K): https://apify.com/windseed/saas-pricing-traffic-intelligence
- Digital Products Marketplace Intel ($2/1K): https://apify.com/windseed/digital-products-marketplace-intel
- Apple App Store Scraper (5.3M Apps, $1.50/1K): https://apify.com/windseed/apple-app-store-intelligence
- Google Play Scraper (2.5M+ Apps, $1.20/1K): https://apify.com/windseed/google-play-store-intelligence
- Chrome Web Store Scraper (310k+ Extensions, $1.50/1K): https://apify.com/windseed/chrome-web-store-intelligence
`;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (url.pathname === "/robots.txt") {
      return new Response("User-agent: *\nAllow: /\nSitemap: https://mcp.windtask.com/sitemap.xml\n", {
        status: 200,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
      });
    }

    if (url.pathname === "/sitemap.xml") {
      return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://mcp.windtask.com/</loc></url></urlset>\n`,
        {
          status: 200,
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        },
      );
    }

    if (url.pathname === "/llms.txt") {
      return new Response(LLMS_TXT, {
        status: 200,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
      });
    }

    if (url.pathname === `/${INDEXNOW_KEY}.txt`) {
      return new Response(INDEXNOW_KEY, {
        status: 200,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    if (url.pathname === "/health") {
      return jsonResponse({ ok: true, server: SERVER_INFO.name, version: SERVER_INFO.version, tools: TOOL_DEFINITIONS.length });
    }

    if (url.pathname === "/mcp") {
      if (request.method === "GET") {
        return jsonResponse(
          { error: "Streamable HTTP MCP endpoint accepts POST JSON-RPC 2.0 requests.", endpoint: "https://mcp.windtask.com/mcp" },
          405,
          { Allow: "POST, OPTIONS" },
        );
      }
      if (request.method !== "POST") {
        return jsonResponse({ error: "Method not allowed" }, 405, { Allow: "POST, OPTIONS" });
      }
      let body: unknown;
      try {
        body = await request.json();
      } catch {
        return rpcError(null, -32700, "Invalid JSON payload", 400);
      }
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        return rpcError(null, -32600, "Expected single JSON-RPC request object", 400);
      }
      return handleMcpRpc(body as JsonRpcRequest, env);
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(renderLandingHtml(), {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=300",
        },
      });
    }

    return jsonResponse({ error: "Not found" }, 404);
  },
};
