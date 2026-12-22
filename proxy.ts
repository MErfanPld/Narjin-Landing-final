import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("cms_preview_global");
  if (!token) return NextResponse.next();
  const headers = new Headers(request.headers);
  headers.set("x-narjin-global-preview", token);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/", "/features", "/pricing", "/blog/:path*", "/about"] };
