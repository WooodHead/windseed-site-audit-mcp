import { describe, expect, it } from "vitest";
import {
  evaluateEmailDnsRecords,
  evaluateShopifyCroHtml,
  evaluateTechnicalSeoHtml,
  searchPaidSaasNiches,
} from "./auditors";
import { handleMcpRpc } from "./index";
import { renderLandingHtml } from "./landing";
import { normalizeDomain, normalizePublicUrl } from "./security";

describe("security guards", () => {
  it("blocks internal, localhost, metadata, and IP literals", () => {
    expect(normalizeDomain("localhost")).toBeNull();
    expect(normalizeDomain("127.0.0.1")).toBeNull();
    expect(normalizeDomain("169.254.169.254")).toBeNull();
    expect(normalizeDomain("metadata.google.internal")).toBeNull();
    expect(normalizeDomain("foo.local")).toBeNull();
    expect(normalizeDomain("windseed.app")).toBe("windseed.app");
    expect(normalizeDomain("https://EXAMPLE.com/path")).toBe("example.com");

    expect(normalizePublicUrl("http://127.0.0.1/admin")).toBeNull();
    expect(normalizePublicUrl("http://169.254.169.254/latest/meta-data")).toBeNull();
    expect(normalizePublicUrl("http://[::1]/")).toBeNull();
    expect(normalizePublicUrl("file:///etc/passwd")).toBeNull();
    expect(normalizePublicUrl("https://user:pass@example.com/")).toBeNull();
    expect(normalizePublicUrl("https://example.com:8080/")).toBeNull();
    expect(normalizePublicUrl("https://example.com/pricing")?.toString()).toBe("https://example.com/pricing");
  });
});

describe("auditors", () => {
  it("scores SPF/DMARC/MX/MTA-STS records accurately", () => {
    const good = evaluateEmailDnsRecords("example.com", {
      mx: ["10 mx.example.com"],
      txt: ["v=spf1 include:_spf.google.com ~all"],
      dmarc: ["v=DMARC1; p=reject; rua=mailto:dmarc@example.com"],
      mtaSts: ["v=STSv1; id=20260101"],
    });
    expect(good.score).toBe(100);
    expect(good.text).not.toContain("seo-deliverability-kit");
    expect(good.text).toContain("seo-email-audit-cli-lite");
    expect(good.text).toContain("https://audit.windtask.com/#pricing");

    const bad = evaluateEmailDnsRecords("broken.example", {
      mx: ["10 mail.broken.example"],
      txt: [],
      dmarc: [],
      mtaSts: [],
    });
    expect(bad.score).toBeLessThan(50);
    expect(bad.text).toContain("No v=spf1 TXT record found");
    expect(bad.text).toContain("_dmarc.broken.example");
  });

  it("evaluates technical SEO HTML checks", () => {
    const html = `<!doctype html><html><head>
      <title>Acme SEO Audit Tool for Small Teams</title>
      <meta name="description" content="Audit technical SEO, canonical links, and Core Web Vitals signals quickly for growing SaaS marketing teams." />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href="https://acme.example/" />
      <meta property="og:title" content="Acme" />
      <meta property="og:image" content="https://acme.example/og.png" />
      <script type="application/ld+json">{"@type":"SoftwareApplication"}</script>
    </head><body><h1>Acme</h1></body></html>`;
    const res = evaluateTechnicalSeoHtml("https://acme.example/", html, 200);
    expect(res.score).toBe(100);
  });

  it("evaluates Shopify CRO HTML checks", () => {
    const html = `<!doctype html><html><head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content="Mug" />
      <meta property="og:image" content="https://shop.example/mug.png" />
      <script type="application/ld+json">{"@type":"Product"}</script>
    </head><body><p>$29.00</p><button>Add to cart</button><p>Free shipping & 30-day money-back guarantee. 4.8 stars (120 reviews). Pay with Shop Pay.</p></body></html>`;
    const res = evaluateShopifyCroHtml("https://shop.example/products/mug", html);
    expect(res.score).toBe(100);
    expect(res.text).not.toContain("shopify-cro-kit");
    expect(res.text).toContain("shopify-cro-audit-cli-lite");
  });

  it("caps search_paid_saas_niches at 5 real verified benchmarks", () => {
    const res = searchPaidSaasNiches({ query: "seo", limit: 20 });
    expect(res.matches.length).toBeGreaterThan(0);
    expect(res.matches.length).toBeLessThanOrEqual(5);
    expect(res.text).not.toContain("niche-database");
    expect(res.text).not.toContain("ai-workflow-vault");
    expect(res.text).toContain("apify.com/windseed/saas-pricing-traffic-intelligence");
    expect(res.text).toContain("audit.windtask.com/#pricing");
  });

  it("excludes checklist pack and dataset promotions from the landing page", () => {
    const html = renderLandingHtml();
    expect(html).not.toContain("claude-mcp-kit");
    expect(html).not.toContain("ai-workflow-vault");
    expect(html).not.toContain("seo-deliverability-kit");
    expect(html).not.toContain("shopify-cro-kit");
    expect(html).not.toContain("niche-database");
    expect(html).toContain("https://glama.ai/mcp/connectors/com.windtask/site-audit");
    expect(html).toContain("https://audit.windtask.com/#pricing");
  });
});

describe("MCP JSON-RPC handler", () => {
  it("handles initialize, tools/list, notifications, and tools/call", async () => {
    const initResp = await handleMcpRpc({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-03-26" },
    });
    expect(initResp.status).toBe(200);
    const initJson = (await initResp.json()) as { result: { protocolVersion: string; serverInfo: { name: string } } };
    expect(initJson.result.protocolVersion).toBe("2025-03-26");
    expect(initJson.result.serverInfo.name).toBe("windseed-site-audit-mcp");

    const notifResp = await handleMcpRpc({ jsonrpc: "2.0", method: "notifications/initialized" });
    expect(notifResp.status).toBe(202);

    const listResp = await handleMcpRpc({ jsonrpc: "2.0", id: 2, method: "tools/list" });
    const listJson = (await listResp.json()) as { result: { tools: Array<{ name: string }> } };
    expect(listJson.result.tools.map((t) => t.name)).toEqual([
      "audit_email_deliverability",
      "audit_technical_seo",
      "audit_shopify_cro",
      "search_paid_saas_niches",
    ]);

    const callResp = await handleMcpRpc({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "search_paid_saas_niches", arguments: { query: "shopify", limit: 3 } },
    });
    const callJson = (await callResp.json()) as { result: { content: Array<{ text: string }> } };
    expect(callJson.result.content[0].text).toContain("shopify");
    expect(callJson.result.content[0].text).toContain("https://marketscope.windseed.app/#pricing");

    const badResp = await handleMcpRpc({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "audit_technical_seo", arguments: { url: "http://127.0.0.1/secret" } },
    });
    const badJson = (await badResp.json()) as { result: { isError: boolean } };
    expect(badJson.result.isError).toBe(true);
  });
});
