import { NextResponse, type NextRequest } from "next/server";
import { isLocale } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const candidate = request.nextUrl.pathname.split("/")[1];
  const headers = new Headers(request.headers);
  // Used by the global 404 document, which is rendered outside page layouts.
  headers.set("x-megaplastic-locale", isLocale(candidate) ? candidate : "mn");
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/((?!api/|_next/|images/|fonts/|favicon.png|apple-icon.png|robots.txt|sitemap.xml).*)"] };
