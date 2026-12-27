// 来自数字商品监测库的 40 条已核验低风险商业化产品基准数据（只读提取，不虚构数字）

export interface NicheBenchmark {
  platform: string;
  title: string;
  category: 'seo-email' | 'ecommerce' | 'productivity' | 'ai-dev' | 'saas';
  priceUsd: number;
  ratingCount: number;
  salesCount: number | null;
  estRevenueUsd: number;
  url: string;
}

export const VERIFIED_BENCHMARKS: readonly NicheBenchmark[] = [
  {
    "platform": "shopify",
    "title": "Judge.me Product Reviews App",
    "category": "ecommerce",
    "priceUsd": 15.0,
    "ratingCount": 51924,
    "salesCount": null,
    "estRevenueUsd": 9346320,
    "url": "https://apps.shopify.com/judgeme"
  },
  {
    "platform": "gumroad",
    "title": "Acadashboard 2026: Notion Student OS",
    "category": "productivity",
    "priceUsd": 24.99,
    "ratingCount": 4509,
    "salesCount": null,
    "estRevenueUsd": 1352159,
    "url": "https://sealinemedia.gumroad.com/l/studentacadashboardos"
  },
  {
    "platform": "shopify",
    "title": "Orderly Emails - Templates App",
    "category": "seo-email",
    "priceUsd": 99.0,
    "ratingCount": 789,
    "salesCount": null,
    "estRevenueUsd": 937332,
    "url": "https://apps.shopify.com/email-templates"
  },
  {
    "platform": "appsumo",
    "title": "Reoon Email Verifier",
    "category": "seo-email",
    "priceUsd": 79.0,
    "ratingCount": 777,
    "salesCount": null,
    "estRevenueUsd": 736596,
    "url": "https://appsumo.com/products/reoon-email-verifier"
  },
  {
    "platform": "gumroad",
    "title": "YT Automation Blueprint",
    "category": "ai-dev",
    "priceUsd": 19.99,
    "ratingCount": 6692,
    "salesCount": 30067,
    "estRevenueUsd": 601039,
    "url": "https://hustlewithkunal.gumroad.com/l/YTAutomationBlueprint"
  },
  {
    "platform": "appsumo",
    "title": "Squirrly SEO",
    "category": "seo-email",
    "priceUsd": 99.0,
    "ratingCount": 495,
    "salesCount": null,
    "estRevenueUsd": 588060,
    "url": "https://appsumo.com/products/squirrly-seo"
  },
  {
    "platform": "appsumo",
    "title": "LeadOcean",
    "category": "saas",
    "priceUsd": 49.0,
    "ratingCount": 723,
    "salesCount": null,
    "estRevenueUsd": 425124,
    "url": "https://appsumo.com/products/leadocean"
  },
  {
    "platform": "appsumo",
    "title": "LeadRocks - Plus exclusive",
    "category": "saas",
    "priceUsd": 89.0,
    "ratingCount": 375,
    "salesCount": null,
    "estRevenueUsd": 400500,
    "url": "https://appsumo.com/products/leadrocks-plus-exclusive"
  },
  {
    "platform": "appsumo",
    "title": "LeadRocks",
    "category": "saas",
    "priceUsd": 79.0,
    "ratingCount": 375,
    "salesCount": null,
    "estRevenueUsd": 355500,
    "url": "https://appsumo.com/products/leadrocks"
  },
  {
    "platform": "appsumo",
    "title": "Texta.ai - The #1 WordPress Blog Automation / Article Writer / Autoblogging",
    "category": "ai-dev",
    "priceUsd": 69.0,
    "ratingCount": 414,
    "salesCount": null,
    "estRevenueUsd": 342792,
    "url": "https://appsumo.com/products/textaai"
  },
  {
    "platform": "appsumo",
    "title": "The Link Chest by SEO Buddy",
    "category": "seo-email",
    "priceUsd": 89.0,
    "ratingCount": 257,
    "salesCount": null,
    "estRevenueUsd": 274476,
    "url": "https://appsumo.com/products/marketplace-the-link-chest-by-seo-buddy"
  },
  {
    "platform": "gumroad",
    "title": "Creator Brain: The Ultimate Second Brain for Notion + One-Person Business PDF",
    "category": "productivity",
    "priceUsd": 37.0,
    "ratingCount": 546,
    "salesCount": null,
    "estRevenueUsd": 242424,
    "url": "https://creatorkarro.gumroad.com/l/creator-brain"
  },
  {
    "platform": "gumroad",
    "title": "0 to $10,000 Building Simple Shopify Stores",
    "category": "ecommerce",
    "priceUsd": 100.0,
    "ratingCount": 180,
    "salesCount": null,
    "estRevenueUsd": 216000,
    "url": "https://taijaun.gumroad.com/l/dAzGJ"
  },
  {
    "platform": "appsumo",
    "title": "Nuwtonic SEO",
    "category": "seo-email",
    "priceUsd": 69.0,
    "ratingCount": 238,
    "salesCount": null,
    "estRevenueUsd": 197064,
    "url": "https://appsumo.com/products/nuwtonic"
  },
  {
    "platform": "appsumo",
    "title": "Lead Scrape",
    "category": "saas",
    "priceUsd": 59.0,
    "ratingCount": 263,
    "salesCount": null,
    "estRevenueUsd": 186204,
    "url": "https://appsumo.com/products/lead-scrape"
  },
  {
    "platform": "appsumo",
    "title": "Email List Validation",
    "category": "seo-email",
    "priceUsd": 59.0,
    "ratingCount": 254,
    "salesCount": null,
    "estRevenueUsd": 179832,
    "url": "https://appsumo.com/products/email-list-validation"
  },
  {
    "platform": "appsumo",
    "title": "Emailit",
    "category": "seo-email",
    "priceUsd": 64.0,
    "ratingCount": 226,
    "salesCount": null,
    "estRevenueUsd": 173568,
    "url": "https://appsumo.com/products/emailit"
  },
  {
    "platform": "appsumo",
    "title": "Paced Email",
    "category": "seo-email",
    "priceUsd": 59.0,
    "ratingCount": 245,
    "salesCount": null,
    "estRevenueUsd": 173460,
    "url": "https://appsumo.com/products/paced-email-sl"
  },
  {
    "platform": "gumroad",
    "title": "Notion Money Academy",
    "category": "productivity",
    "priceUsd": 150.0,
    "ratingCount": 84,
    "salesCount": 1152,
    "estRevenueUsd": 172800,
    "url": "https://pascio.gumroad.com/l/nma"
  },
  {
    "platform": "gumroad",
    "title": "Business Hub for Notion",
    "category": "productivity",
    "priceUsd": 99.0,
    "ratingCount": 145,
    "salesCount": null,
    "estRevenueUsd": 172260,
    "url": "https://mrpugo.gumroad.com/l/busihub"
  },
  {
    "platform": "shopify",
    "title": "Weglot: AI Translation & SEO",
    "category": "seo-email",
    "priceUsd": 17.0,
    "ratingCount": 816,
    "salesCount": null,
    "estRevenueUsd": 166464,
    "url": "https://apps.shopify.com/weglot"
  },
  {
    "platform": "appsumo",
    "title": "Google Maps Scraper",
    "category": "ai-dev",
    "priceUsd": 129.0,
    "ratingCount": 105,
    "salesCount": null,
    "estRevenueUsd": 162540,
    "url": "https://appsumo.com/products/google-maps-scraper-by-outscraper"
  },
  {
    "platform": "appsumo",
    "title": "Ready Reviews (previously Word of Mouth BOT)",
    "category": "ecommerce",
    "priceUsd": 99.0,
    "ratingCount": 132,
    "salesCount": null,
    "estRevenueUsd": 156816,
    "url": "https://appsumo.com/products/word-mouth-bot"
  },
  {
    "platform": "appsumo",
    "title": "SMS-iT CRM - Plus Exclusive",
    "category": "saas",
    "priceUsd": 79.0,
    "ratingCount": 161,
    "salesCount": null,
    "estRevenueUsd": 152628,
    "url": "https://appsumo.com/products/sms-it-crm"
  },
  {
    "platform": "appsumo",
    "title": "A-Leads",
    "category": "saas",
    "priceUsd": 79.0,
    "ratingCount": 157,
    "salesCount": null,
    "estRevenueUsd": 148836,
    "url": "https://appsumo.com/products/a-leads"
  },
  {
    "platform": "gumroad",
    "title": "The Ultimate Guide to Web Design (Landing Page UI Kit + Free Bonuses)",
    "category": "saas",
    "priceUsd": 49.0,
    "ratingCount": 167,
    "salesCount": 2909,
    "estRevenueUsd": 142541,
    "url": "https://uiadrian.gumroad.com/l/web-design-guide"
  },
  {
    "platform": "appsumo",
    "title": "Invoice Crowd",
    "category": "ecommerce",
    "priceUsd": 89.0,
    "ratingCount": 130,
    "salesCount": null,
    "estRevenueUsd": 138840,
    "url": "https://appsumo.com/products/marketplace-invoice-crowd"
  },
  {
    "platform": "appsumo",
    "title": "RTILA: Web Automation - Plus exclusive",
    "category": "ai-dev",
    "priceUsd": 99.0,
    "ratingCount": 116,
    "salesCount": null,
    "estRevenueUsd": 137808,
    "url": "https://appsumo.com/products/rtila-web-automation-plus-exclusive"
  },
  {
    "platform": "gumroad",
    "title": "Technical SEO checklist: Find what's blocking crawling, rendering, indexing and ranking on",
    "category": "seo-email",
    "priceUsd": 50.0,
    "ratingCount": 73,
    "salesCount": 2755,
    "estRevenueUsd": 137750,
    "url": "https://danielkcheung.gumroad.com/l/technical-seo-audit-checklist"
  },
  {
    "platform": "gumroad",
    "title": "OpenAI Template Starter Kit for ChatGPT / GPT3",
    "category": "productivity",
    "priceUsd": 99.0,
    "ratingCount": 115,
    "salesCount": null,
    "estRevenueUsd": 136620,
    "url": "https://enhanceui.gumroad.com/l/chatgpt-starter-template"
  },
  {
    "platform": "gumroad",
    "title": "The Dream Life Planner ♡ Simple & Aesthetic Notion Template",
    "category": "productivity",
    "priceUsd": 18.0,
    "ratingCount": 629,
    "salesCount": null,
    "estRevenueUsd": 135864,
    "url": "https://slowcozykelly.gumroad.com/l/2025notionplanner"
  },
  {
    "platform": "appsumo",
    "title": "LeadScripts",
    "category": "saas",
    "priceUsd": 99.0,
    "ratingCount": 113,
    "salesCount": null,
    "estRevenueUsd": 134244,
    "url": "https://appsumo.com/products/leadscripts"
  },
  {
    "platform": "appsumo",
    "title": "LeadScripts+ - Plus Exclusive",
    "category": "saas",
    "priceUsd": 97.0,
    "ratingCount": 113,
    "salesCount": null,
    "estRevenueUsd": 131532,
    "url": "https://appsumo.com/products/leadscripts-plus-exclusive"
  },
  {
    "platform": "appsumo",
    "title": "ContentPresso - AI Image + Social Media Canva Templates",
    "category": "productivity",
    "priceUsd": 39.0,
    "ratingCount": 278,
    "salesCount": null,
    "estRevenueUsd": 130104,
    "url": "https://appsumo.com/products/contentpresso-social-media-canva-templates"
  },
  {
    "platform": "appsumo",
    "title": "tinyEmail - Plus exclusive",
    "category": "seo-email",
    "priceUsd": 49.0,
    "ratingCount": 220,
    "salesCount": null,
    "estRevenueUsd": 129360,
    "url": "https://appsumo.com/products/tinyemail"
  },
  {
    "platform": "shopify",
    "title": "LeadDyno Affiliate Marketing",
    "category": "saas",
    "priceUsd": 49.0,
    "ratingCount": 217,
    "salesCount": null,
    "estRevenueUsd": 127596,
    "url": "https://apps.shopify.com/leaddyno"
  },
  {
    "platform": "gumroad",
    "title": "Headquarters Notion Productivity Template",
    "category": "productivity",
    "priceUsd": 51.35,
    "ratingCount": 203,
    "salesCount": null,
    "estRevenueUsd": 125089,
    "url": "https://productivesetups.gumroad.com/l/headquarters"
  },
  {
    "platform": "appsumo",
    "title": "WebSite Auditor",
    "category": "saas",
    "priceUsd": 49.0,
    "ratingCount": 209,
    "salesCount": null,
    "estRevenueUsd": 122892,
    "url": "https://appsumo.com/products/website-auditor"
  },
  {
    "platform": "appsumo",
    "title": "SmatLeads",
    "category": "saas",
    "priceUsd": 69.0,
    "ratingCount": 143,
    "salesCount": null,
    "estRevenueUsd": 118404,
    "url": "https://appsumo.com/products/smatleads"
  },
  {
    "platform": "gumroad",
    "title": "Super Life for Notion",
    "category": "productivity",
    "priceUsd": 49.0,
    "ratingCount": 201,
    "salesCount": null,
    "estRevenueUsd": 118188,
    "url": "https://mrpugo.gumroad.com/l/ulp"
  }
] as const;
