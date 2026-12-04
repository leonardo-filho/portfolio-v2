import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/i18n";

// Search engines and AI assistants (search, answer and training crawlers) are all welcome:
// the goal is for the site to be found and cited. The print routes stay crawlable and carry
// a noindex tag of their own, which a Disallow here would hide.
const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: aiCrawlers, allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
