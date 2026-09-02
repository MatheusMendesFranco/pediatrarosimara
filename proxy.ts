import { NextRequest, NextResponse } from "next/server";
import site from "./config/site.json";
import { canonicalRedirect } from "./lib/http-policy.mjs";

export function proxy(request: NextRequest) {
  const destination = canonicalRedirect(
    request.url,
    request.headers.get("host"),
    request.headers.get("x-forwarded-proto"),
    site.publication,
  );
  return destination ? NextResponse.redirect(destination, 301) : NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.svg|site.js).*)"] };
