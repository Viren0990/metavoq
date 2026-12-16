import { llmsFullTxt } from "@/lib/llms";

// Full text of the feature pages, guides and FAQs for AI assistants. Built once at build time.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
