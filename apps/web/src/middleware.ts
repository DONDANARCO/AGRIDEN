import { NextResponse, type NextRequest } from "next/server";

/** Dev placeholder: propagate tenant scope for farm routes (§4 multi-tenant). */
export function middleware(request: NextRequest) {
  const isFarm = request.nextUrl.pathname.startsWith("/farm");

  const requestHeaders = new Headers(request.headers);
  // In production: derive from subdomain, signed session JWT, or mTLS gateway.
  if (isFarm && !requestHeaders.has("x-agriden-tenant-id")) {
    requestHeaders.set("x-agriden-tenant-id", "dev-farm-demo");
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/farm/:path*"],
};
