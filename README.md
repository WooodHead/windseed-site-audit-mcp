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

## Self-Check Notice

All audits are automated informational checks only and do not constitute legal, security, or professional consulting advice. Remote URL fetchers strictly block private/local/metadata addresses and non-standard ports.

## Optional Full Offline Packs

- **Technical SEO & Email Deliverability Audit Pack** (165 checks, 14-day schedule, 2 Python CLIs, offline CSV app — `$21.75` once w/ `WELCOME25`): https://windseed.app/seo-deliverability-kit
- **E-Commerce & Shopify CRO Audit Pack** (150 checks, 20 A/B tests, 8 templates, lift calc — `$21.75` once w/ `WELCOME25`): https://windseed.app/shopify-cro-kit
- **Claude Code, Cursor & MCP Production Kit** (110 files: 24 `CLAUDE.md`, 55 `.mdc` rules, OpenAPI-to-MCP CLIs — `$21.75` once w/ `WELCOME25`): https://windseed.app/claude-mcp-kit
- **AI Chat & Research Workflow Vault** (180 workflows + Obsidian export CLI — `$18.75` once w/ `WELCOME25`): https://windseed.app/ai-workflow-vault
- **800+ Verified Paid Apps & Micro-SaaS CSV** (`$9` once): https://windseed.app/niche-database

## License

MIT
