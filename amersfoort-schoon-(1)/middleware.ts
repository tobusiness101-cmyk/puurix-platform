import { NextResponse, type NextRequest } from "next/server";

// Stad-pagina's bestaan alleen in kleine letters (bijv. /schoonmaakbedrijf/barneveld).
// Varianten met hoofdletters (/schoonmaakbedrijf/Barneveld) sturen we permanent door,
// zodat Google maar één versie van elke pagina telt.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();
  if (pathname === lower) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = lower;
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
