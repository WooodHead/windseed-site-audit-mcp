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

## Related Resources

- **Free MIT Audit CLIs**:
  - https://github.com/WooodHead/seo-email-audit-cli-lite
  - https://github.com/WooodHead/shopify-cro-audit-cli-lite
- **Verified Paid Micro-SaaS Dataset** (`$9` once): https://windseed.app/niche-database?utm_source=mcp_server&utm_medium=referral

## License

MIT
