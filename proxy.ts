import { NextResponse, type NextRequest } from "next/server";

/**
 * Password for /admin (the browser's own sign-in box), as on dmdgold.com.
 * Unlike the old site there is no fallback password: if ADMIN_USERNAME or ADMIN_PASSWORD is not
 * set, /admin stays locked.
 */
export function proxy(req: NextRequest) {
  const user = process.env.ADMIN_USERNAME;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) return new NextResponse("Admin is not set up.", { status: 503 });

  const sent = req.headers.get("authorization") ?? "";
  const expected = `Basic ${btoa(`${user}:${pass}`)}`;
  if (!equal(sent, expected)) {
    return new NextResponse("Sign-in required.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Metavoq admin", charset="UTF-8"', "Cache-Control": "no-store" },
    });
  }
  const res = NextResponse.next();
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

/** Compare without stopping at the first different character. */
function equal(a: string, b: string) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
