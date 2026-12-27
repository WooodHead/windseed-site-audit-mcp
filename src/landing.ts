// 简洁文档首页（遵循克制的排版与配色规范：无嵌套卡片、无左侧彩色竖条、移动端自适应）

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
      --plum: #3B1F47;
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
    .packs {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 16px;
      margin-top: 18px;
    }
    .pack {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
    }
    .pack h3 {
      margin: 0;
      font-size: 16px;
      line-height: 1.3;
    }
    .pack p {
      margin: 6px 0 0;
      font-size: 14px;
      color: var(--muted);
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 9px 14px;
      border-radius: 8px;
      background: var(--accent);
      color: #FFFFFF;
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
      align-self: flex-start;
    }
    .btn-plum { background: var(--plum); }
    .btn-ink { background: #1C1917; }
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

    <h2>Full Offline Audit Packs &amp; Datasets</h2>
    <div class="packs">
      <div class="pack">
        <div>
          <h3>SEO &amp; Email Audit Pack</h3>
          <p>165 checks, 14-day warmup schedule, 2 Python CLIs &amp; offline CSV workbook. $21.75 once w/ WELCOME25.</p>
        </div>
        <a class="btn" href="https://windseed.app/seo-deliverability-kit">Open Pack →</a>
      </div>
      <div class="pack">
        <div>
          <h3>Shopify &amp; E-Commerce CRO Pack</h3>
          <p>150 funnel checks, 20 A/B tests, 8 templates &amp; lift calculator. $21.75 once w/ WELCOME25.</p>
        </div>
        <a class="btn btn-ink" href="https://windseed.app/shopify-cro-kit">Open Pack →</a>
      </div>
      <div class="pack">
        <div>
          <h3>Claude, Cursor &amp; MCP Kit</h3>
          <p>110 files: 24 CLAUDE.md blueprints, 55 .mdc rules &amp; OpenAPI-to-MCP CLIs. $21.75 once w/ WELCOME25.</p>
        </div>
        <a class="btn btn-ink" href="https://windseed.app/claude-mcp-kit">Open Pack →</a>
      </div>
      <div class="pack">
        <div>
          <h3>AI Workflow Vault &amp; CSV Data</h3>
          <p>180 workflows + Obsidian export CLI ($18.75 w/ WELCOME25) or 800+ Paid SaaS CSV ($9 once).</p>
        </div>
        <a class="btn btn-plum" href="https://windseed.app/ai-workflow-vault">Open Vault →</a>
      </div>
    </div>

    <footer>
      <p>MIT companion source &amp; registry metadata: <a href="https://github.com/WooodHead/windseed-site-audit-mcp">github.com/WooodHead/windseed-site-audit-mcp</a> · <a href="https://windseed.app/niche-database">800+ Paid SaaS CSV ($9)</a></p>
      <p>Audits are informational self-checks only and do not constitute legal, security, or professional consulting advice.</p>
    </footer>
  </main>
</body>
</html>`;
}
