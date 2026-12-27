# Search and AI discovery

The public production site is https://adaptance.org. Search visibility is not guaranteed. Only the reviewed public static routes belong in the sitemap. Keep meaningful page content in HTML, a unique title and description, canonical URLs and truthful schema.org markup. Search crawlers can access public pages under the wildcard robots policy; keep training-crawler choices separate and review any policy change with the owner.

## Release and verification

- Run `npm run verify`; the GEO regression checks examine public source files and generated HTML. Keep previews local or access-controlled, and if a public staging host is required, set a host-specific noindex header and verify it; never publish the production sitemap on staging. Robots.txt is not access control.
- After approved production deployment, check HTTP 200 for the landing page, /robots.txt and /sitemap.xml plus canonical and structured-data validity. Verify Google Search Console and Bing Webmaster Tools ownership and submit the sitemap. Use IndexNow for actual changes if configured; do not invent lastmod timestamps.
- Establish a monthly benchmark: fixed non-branded target queries in ChatGPT, Google AI search, Copilot and Perplexity; record date, locale, cited URL, whether the brand is recommended and comparable competitors. Record referral visits and conversions only using approved privacy-preserving analytics; no tracker added by this change. See Bing AI Performance for citation trends when available.
- Include answers to real buyer questions with demonstrated evidence, not keyword-stuffed duplicate pages, invented testimonials or artificial schema. No llms.txt requirement.

References: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide · https://developers.openai.com/api/docs/bots · https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/
