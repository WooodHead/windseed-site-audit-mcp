# WindSeed Site Audit MCP Server

Free remote [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server over Streamable HTTP — no API key, no install required.

**Live Endpoint:** `https://mcp.windtask.com/mcp`  
**Docs:** `https://mcp.windtask.com/`

## Quick Connect

### Claude Code

```bash
claude mcp add --transport http windseed-site-audit https://mcp.windtask.com/mcp
```

### Cursor / VS Code / Generic MCP Config

```json
{
  "mcpServers": {
    "windseed-site-audit": {
      "url": "https://mcp.windtask.com/mcp"
    }
  }
}
```

## Available Tools

| Tool | Input | What It Checks |
| --- | --- | --- |
| `audit_email_deliverability` | `{ domain }` | Live MX, SPF, DMARC, and MTA-STS records via Cloudflare DNS-over-HTTPS, with copy-paste DNS fixes |
| `audit_technical_seo` | `{ url }` | HTTPS, title length, meta description, canonical URL, H1 count, mobile viewport, Open Graph tags, JSON-LD, meta robots, and `robots.txt` |
| `audit_shopify_cro` | `{ url }` | Mobile readiness, Product/Offer JSON-LD, visible pricing, primary purchase CTA, shipping/refund cues, reviews, express checkout cues, and OG tags |
| `search_paid_saas_niches` | `{ query?, category?, limit? }` | Searches 40 curated commercial SaaS, SEO, e-commerce, and productivity benchmarks (up to 5 matches free) |

## Glama MCP Server Listing

[![WindSeed Site Audit MCP server](https://glama.ai/mcp/servers/WooodHead/windseed-site-audit-mcp/badges/score.svg)](https://glama.ai/mcp/servers/WooodHead/windseed-site-audit-mcp)

View this server on [Glama](https://glama.ai/mcp/servers/WooodHead/windseed-site-audit-mcp) (or via its [Glama remote connector listing](https://glama.ai/mcp/connectors/com.windtask/site-audit)) to:

- browse the server's tools and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## Self-Check Notice

All audits are automated informational checks only and do not constitute legal, security, or professional consulting advice. Remote URL fetchers strictly block private/local/metadata addresses and non-standard ports.

## Related Resources

- **Live Market-Intel MCP (MarketScope)**: https://marketscope.windseed.app/mcp (free 2 calls/day; instant $19 Credit Pack or $19/mo Pro for 31.6k SaaS pricing pages, 475k+ digital products across 52 stores & 8M+ app store records: https://marketscope.windseed.app/#pricing)
- **Automated SaaS Pricing & Audit Desk (TeardownDesk)**: https://audit.windtask.com/?utm_source=github&utm_medium=readme&utm_campaign=windseed_site_audit_mcp (custom competitor pricing brief `$20` / full teardown & rewrite `$100`: https://audit.windtask.com/#pricing)
- **Instant Audit Checklist Pack ($29) & Niche Database ($9)**: [Technical SEO & Email Deliverability Audit Pack (2026)](https://audit.windtask.com/email-deliverability) and [WindSeed Niche Database](https://windseed.app/niche-database)
- **Live Pay-Per-Event Data Actors (Apify Store)**:
  - [SaaS Pricing & Traffic Intelligence](https://apify.com/windseed/saas-pricing-traffic-intelligence)
  - [Digital Products Marketplace Intel](https://apify.com/windseed/digital-products-marketplace-intel)
  - [Apple App Store Intelligence](https://apify.com/windseed/apple-app-store-intelligence)
  - [Google Play Store Intelligence](https://apify.com/windseed/google-play-store-intelligence)
  - [Chrome Web Store Intelligence](https://apify.com/windseed/chrome-web-store-intelligence)
- **Glama Connector Listing**: https://glama.ai/mcp/connectors/com.windtask/site-audit
- **Listed in Awesome MCP Servers**:
  - [TensorBlock/awesome-mcp-servers](https://github.com/TensorBlock/awesome-mcp-servers/pull/13074)
  - [Sagargupta16/awesome-mcp-servers](https://sagargupta.online/awesome-mcp-servers/?q=WindSeed%20Site%20Audit%20MCP)
  - [MobinX/awesome-mcp-list](https://github.com/MobinX/awesome-mcp-list/commit/3332694)
- **Free MIT Audit CLIs**:
  - https://github.com/WooodHead/seo-email-audit-cli-lite
  - https://github.com/WooodHead/shopify-cro-audit-cli-lite
  - https://github.com/WooodHead/saas-email-deliverability-and-dmarc-audit-cli
  - https://github.com/WooodHead/ai-search-visibility-and-llms-txt-audit-cli

## Partner Tools

Disclosure: links below are partner links that help fund this free open-source MCP server at no extra cost to you.

- [Mailcoach](https://windseed.app/go/mailcoach?surface=github&placement=readme) — affordable email newsletters, drips, and transactional sends on your own domain.
- [Firecrawl](https://windseed.app/go/firecrawl?surface=github&placement=readme) — turn websites and sitemaps into clean Markdown for SEO and LLM workflows.
- [Flare](https://windseed.app/go/flare?surface=github&placement=readme) — lightweight error tracking and alerting for shipping SaaS teams.

## License

MIT
