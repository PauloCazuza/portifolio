import { NextResponse, type NextRequest } from "next/server";
import { LANG_COOKIE, pickLang } from "@/i18n/config";

/**
 * Detecção automática de idioma na página inicial:
 * - quem já escolheu PT/EN no botão (cookie) fica na escolha;
 * - senão, o Accept-Language do navegador decide: português → "/", outros → "/en".
 * Links diretos para "/en" são sempre respeitados.
 */
export function middleware(req: NextRequest) {
  const chosen = req.cookies.get(LANG_COOKIE)?.value;
  const lang = chosen === "pt" || chosen === "en" ? chosen : pickLang(req.headers.get("accept-language"));

  if (lang === "en") {
    const url = req.nextUrl.clone();
    url.pathname = "/en";
    const res = NextResponse.redirect(url, 307);
    res.headers.set("Vary", "Accept-Language, Cookie");
    return res;
  }

  const res = NextResponse.next();
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = { matcher: ["/"] };
