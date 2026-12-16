import { llmsTxt } from "@/lib/llms";

// Plain-text site summary for AI assistants (llmstxt.org format). Built once at build time.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
