import { NextResponse, type NextRequest } from "next/server";
import { hasServicePage, regioData, REMOVED_TOWNS } from "@/lib/regios";

// 1. Stad-pagina's bestaan alleen in kleine letters (bijv. /schoonmaakbedrijf/barneveld).
//    Varianten met hoofdletters sturen we permanent door, zodat Google één versie telt.
// 2. Plaatsen zonder eigen pagina voor die dienst (zie SERVICE_PAGES in lib/regios.ts):
//    /kantoorschoonmaak/{plaats} enz. gaan permanent naar /schoonmaakbedrijf/{plaats}.
// 3. Plaatsen waar we niet meer werken (REMOVED_TOWNS): alle pagina's naar /werkgebied.
// Alles in één stap, dus nooit een redirect-keten.
const FOLDED_SERVICES = /^\/(kantoorschoonmaak|medische-schoonmaak|opleveringsschoonmaak|short-stay)\/([a-z-]+)\/?$/;
const TOWN_PAGE = /^\/(schoonmaakbedrijf|kantoorschoonmaak|medische-schoonmaak|opleveringsschoonmaak|short-stay|horeca-schoonmaak)\/([a-z-]+)\/?$/;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let target = pathname.toLowerCase();

  const town = target.match(TOWN_PAGE)?.[2];
  const m = target.match(FOLDED_SERVICES);
  if (town && REMOVED_TOWNS.includes(town)) {
    target = "/werkgebied";
  } else if (m && regioData[m[2]] && !hasServicePage(m[1], m[2])) {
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
