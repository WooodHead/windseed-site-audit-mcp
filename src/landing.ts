// 简洁文档首页（遵循克制的排版与配色规范：无嵌套卡片、无左侧彩色竖条、移动端自适应；已移除静态清单资料包售卖展示）

export function renderLandingHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>WindSeed Site Audit MCP Server — Free Remote SEO, DMARC &amp; CRO Tools</title>
  <meta name="description" content="Free remote MCP server (Streamable HTTP) for live SPF/DMARC email deliverability audits, technical SEO checks, Shopify CRO audits, and verified paid SaaS benchmarks." />
  <link rel="canonical" href="https://mcp.windtask.com/" />
  <style>
    :root {
      --bg: #FAF8F5;
      --surface: #FFFFFF;
      --ink: #1C1917;
      --muted: #57534E;
      --line: #E7E5E4;
      --accent: #0F4C3A;
      --accent-soft: #ECF5F1;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      line-height: 1.6;
      overflow-x: clip;
    }
    main {
      max-width: 860px;
      margin: 0 auto;
      padding: 56px 24px 80px;
    }
    .kicker {
      display: inline-block;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--accent);
      background: var(--accent-soft);
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 18px;
    }
    h1 {
      font-size: clamp(28px, 4vw, 40px);
      line-height: 1.15;
      letter-spacing: -0.025em;
      margin: 0 0 14px;
      font-style: normal;
    }
    .lead {
      font-size: 17px;
      color: var(--muted);
      margin: 0 0 32px;
      max-width: 680px;
    }
    h2 {
      font-size: 20px;
      letter-spacing: -0.015em;
      margin: 44px 0 14px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--line);
    }
    pre {
      background: #1C1917;
      color: #F5F5F4;
      padding: 18px 20px;
      border-radius: 10px;
      overflow-x: auto;
      font-size: 13px;
      line-height: 1.55;
      margin: 14px 0 24px;
    }
    code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.92em;
    }
    .tool-row {
      padding: 16px 0;
      border-bottom: 1px solid var(--line);
    }
    .tool-row:last-child { border-bottom: none; }
    .tool-name {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 14px;
      font-weight: 600;
      color: var(--accent);
    }
    .tool-desc {
      margin: 4px 0 0;
      color: var(--muted);
      font-size: 15px;
    }
    .cta-link {
      display: inline-block;
      margin-top: 8px;
      font-size: 14px;
      font-weight: 600;
      color: var(--accent);
      text-decoration: none;
    }
    .cta-link:hover { text-decoration: underline; }
    .badge-row {
      margin: 10px 0 14px;
    }
    .badge-row img {
      display: block;
      height: 20px;
    }
    footer {
      margin-top: 56px;
      padding-top: 20px;
      border-top: 1px solid var(--line);
      font-size: 13px;
      color: var(--muted);
    }
    footer a { color: var(--ink); }
  </style>
</head>
<body>
  <main>
    <span class="kicker">Free Remote MCP · No API Key</span>
    <h1>WindSeed Site Audit MCP Server</h1>
    <p class="lead">Connect Claude Code, Cursor, VS Code, or any MCP client to run live SPF/DMARC checks, technical SEO audits, Shopify CRO checks, and verified SaaS market benchmark lookups over Streamable HTTP.</p>

    <h2>Endpoint</h2>
    <pre><code>https://mcp.windtask.com/mcp</code></pre>

    <h2>Quick Connect</h2>
    <p><strong>Claude Code</strong></p>
    <pre><code>claude mcp add --transport http windseed-site-audit https://mcp.windtask.com/mcp</code></pre>
    <p><strong>Cursor / VS Code / Generic MCP JSON</strong></p>
    <pre><code>{
  "mcpServers": {
    "windseed-site-audit": {
      "url": "https://mcp.windtask.com/mcp"
    }
  }
}</code></pre>

    <h2>4 Live Tools</h2>
    <div class="tool-row">
      <div class="tool-name">audit_email_deliverability({ domain })</div>
      <p class="tool-desc">Queries live MX, SPF, DMARC, and MTA-STS records via Cloudflare DNS-over-HTTPS and returns copy-paste DNS fixes.</p>
    </div>
    <div class="tool-row">
      <div class="tool-name">audit_technical_seo({ url })</div>
      <p class="tool-desc">Audits HTTPS, title, meta description, canonical, H1, viewport, Open Graph tags, JSON-LD, meta robots, and robots.txt.</p>
    </div>
    <div class="tool-row">
      <div class="tool-name">audit_shopify_cro({ url })</div>
      <p class="tool-desc">Checks mobile readiness, Product/Offer schema, pricing cues, buy CTAs, shipping/refund reassurance, reviews, and express pay badges.</p>
    </div>
    <div class="tool-row">
      <div class="tool-name">search_paid_saas_niches({ query?, category?, limit? })</div>
      <p class="tool-desc">Searches 40 verified commercial SaaS, SEO, e-commerce, and productivity benchmarks (returns up to 5 free matches per query).</p>
    </div>

    <h2>Need a Custom Review?</h2>
    <p class="tool-desc">The 4 live MCP tools above stay free. If you want human-verified pricing research or a conversion rewrite for your own site, order directly on TeardownDesk:</p>
    <div class="tool-row">
      <div class="tool-name">Competitor Pricing &amp; Pain-Point Pack · $20 one-time (24h)</div>
      <p class="tool-desc">15–25 real paying competitors with exact tier pricing, recurring pain points from public reviews, and 20 matched launch directories.</p>
      <a class="cta-link" href="https://audit.windtask.com/#pricing">View pricing &amp; order →</a>
    </div>
    <div class="tool-row">
      <div class="tool-name">Full Teardown + Rewrite &amp; Launch Kit · $100 one-time (48h)</div>
      <p class="tool-desc">Desktop and mobile landing teardown, rewritten hero and pricing tiers, 5 tailored community launch drafts, and a 30-directory submission kit.</p>
      <a class="cta-link" href="https://audit.windtask.com/#pricing">View pricing &amp; order →</a>
    </div>

    <h2>Need Live Market Data?</h2>
    <p class="tool-desc">Need live search across millions of records right inside Claude, Cursor, or Codex beyond our 40 curated benchmarks? Use our companion MarketScope MCP server:</p>
    <div class="tool-row">
      <div class="tool-name">MarketScope Live Market-Intel MCP · $19 Credit Pack or $19/mo Pro</div>
      <p class="tool-desc">Free 10 calls/day with no key at <code>https://marketscope.windseed.app/mcp</code>. Instant self-serve API key checkout unlocks 50 rows/call across 31.6k commercial SaaS pricing pages, 259k digital products, 5.3M App Store apps, 2.57M Google Play apps, and 310k Chrome extensions.</p>
      <a class="cta-link" href="https://marketscope.windseed.app/#pricing">Get MarketScope API key ($19) →</a>
    </div>

    <h2>Live Pay-Per-Event Data APIs (Apify Store)</h2>
    <p class="tool-desc">Need bulk programmatic access beyond the 5-row free MCP lookup? Run any of our live Apify Store Actors directly with pay-per-event billing:</p>
    <div class="tool-row">
      <div class="tool-name">SaaS Pricing &amp; Traffic Database (31k+ Tools) · $4/1K</div>
      <p class="tool-desc">Structured SaaS entry prices, billing models, payment providers, and traffic signals.</p>
      <a class="cta-link" href="https://apify.com/windseed/saas-pricing-traffic-intelligence" rel="noopener noreferrer">Open on Apify Store →</a>
    </div>
    <div class="tool-row">
      <div class="tool-name">Digital Products Marketplace Intel · $2/1K</div>
      <p class="tool-desc">Gumroad, AppSumo, and Shopify product pricing, ratings, and sales-signal records.</p>
      <a class="cta-link" href="https://apify.com/windseed/digital-products-marketplace-intel" rel="noopener noreferrer">Open on Apify Store →</a>
    </div>
    <div class="tool-row">
      <div class="tool-name">App Store, Google Play &amp; Chrome Web Store APIs · $1.20–$1.50/1K</div>
      <p class="tool-desc">
        <a class="cta-link" style="margin-top:0;margin-right:16px" href="https://apify.com/windseed/apple-app-store-intelligence" rel="noopener noreferrer">Apple App Store ($1.50/1K) →</a>
        <a class="cta-link" style="margin-top:0;margin-right:16px" href="https://apify.com/windseed/google-play-store-intelligence" rel="noopener noreferrer">Google Play ($1.20/1K) →</a>
        <a class="cta-link" style="margin-top:0" href="https://apify.com/windseed/chrome-web-store-intelligence" rel="noopener noreferrer">Chrome Web Store ($1.50/1K) →</a>
      </p>
    </div>

    <footer>
      <div class="badge-row">
        <a href="https://glama.ai/mcp/connectors/com.windtask/site-audit" rel="noopener noreferrer">
          <img src="https://glama.ai/mcp/connectors/com.windtask/site-audit/badges/score.svg" alt="WindSeed Site Audit MCP connector score on Glama" />
        </a>
      </div>
      <p>Listed on <a href="https://glama.ai/mcp/connectors/com.windtask/site-audit" rel="noopener noreferrer">Glama MCP Connectors</a> · Free web scanner: <a href="https://audit.windtask.com/">audit.windtask.com</a></p>
      <p>MIT companion source &amp; registry metadata: <a href="https://github.com/WooodHead/windseed-site-audit-mcp">github.com/WooodHead/windseed-site-audit-mcp</a></p>
      <p>Audits are informational self-checks only and do not constitute legal, security, or professional consulting advice.</p>
    </footer>
  </main>
</body>
</html>`;
}
