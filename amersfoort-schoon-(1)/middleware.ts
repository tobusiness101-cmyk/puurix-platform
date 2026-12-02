import { NextResponse, type NextRequest } from "next/server";
import { hasServicePages, regioData } from "@/lib/regios";

// 1. Stad-pagina's bestaan alleen in kleine letters (bijv. /schoonmaakbedrijf/barneveld).
//    Varianten met hoofdletters sturen we permanent door, zodat Google één versie telt.
// 2. Plaatsen zonder eigen dienstpagina's (zie SERVICE_PAGE_TOWNS in lib/regios.ts):
//    /kantoorschoonmaak/{plaats} enz. gaan permanent naar /schoonmaakbedrijf/{plaats}.
// Beide in één stap, dus nooit een redirect-keten.
const FOLDED_SERVICES = /^\/(kantoorschoonmaak|medische-schoonmaak|opleveringsschoonmaak|short-stay)\/([a-z-]+)\/?$/;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let target = pathname.toLowerCase();

  const m = target.match(FOLDED_SERVICES);
  if (m && regioData[m[2]] && !hasServicePages(m[2])) {
    target = `/schoonmaakbedrijf/${m[2]}`;
  }

  if (target === pathname) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = target;
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: [
    "/schoonmaakbedrijf/:path*",
    "/kantoorschoonmaak/:path*",
    "/medische-schoonmaak/:path*",
    "/opleveringsschoonmaak/:path*",
    "/short-stay/:path*",
    "/horeca-schoonmaak/:path*",
  ],
};
