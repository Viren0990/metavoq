import type { MetadataRoute } from "next";

/**
 * Search engines and AI assistants are all welcome: being quoted by ChatGPT, Claude, Perplexity,
 * Gemini and Copilot is how many jewellers will discover Metavoq.
 * Named AI crawlers get their own allow rule, because a crawler that matches a named group ignores the * group.
 * To keep the site out of AI *training* while still appearing in AI *answers*, move the training bots
 * (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Meta-ExternalAgent) to a `disallow: "/"` rule.
 */
const AI_CRAWLERS = [
  // OpenAI: search, user-triggered fetches, training
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google Gemini / Apple Intelligence (training opt-in tokens; normal search crawling is unaffected)
  "Google-Extended",
  "Applebot-Extended",
  // Others used by AI answer engines
  "DuckAssistBot",
  "Amazonbot",
  "Meta-ExternalAgent",
  "CCBot",
];

const PRIVATE = ["/thank-you", "/design/thank-you", "/ai/thank-you"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: "https://metavoq.com/sitemap.xml",
    host: "https://metavoq.com",
  };
}
