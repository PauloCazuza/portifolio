export const LANGS = ["pt", "en"] as const;
export type Lang = (typeof LANGS)[number];

/** Cookie com a escolha manual de idioma (o botão PT/EN). */
export const LANG_COOKIE = "lang";

export const homePath = (lang: Lang) => (lang === "pt" ? "/" : "/en");
export const htmlLang = (lang: Lang) => (lang === "pt" ? "pt-BR" : "en");
export const dateLocale = htmlLang;

/** Texto traduzível. */
export type Tr = { pt: string; en: string };

/** Versão "crua" de um tipo: qualquer string pode ser um texto traduzível. */
export type Raw<T> = T extends string
  ? string | Tr
  : T extends (infer U)[]
    ? Raw<U>[]
    : T extends object
      ? { [K in keyof T]: Raw<T[K]> }
      : T;

const isTr = (v: unknown): v is Tr =>
  typeof v === "object" &&
  v !== null &&
  !Array.isArray(v) &&
  Object.keys(v).length === 2 &&
  typeof (v as Tr).pt === "string" &&
  typeof (v as Tr).en === "string";

/** Troca cada { pt, en } pelo texto do idioma pedido. */
export function resolve<T>(value: Raw<T>, lang: Lang): T {
  const walk = (v: unknown): unknown => {
    if (isTr(v)) return v[lang];
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    }
    return v;
  };
  return walk(value) as T;
}

/**
 * Escolhe o idioma a partir do Accept-Language. Português → pt; qualquer outro
 * idioma conhecido ou desconhecido → en (versão internacional).
 * Sem cabeçalho (ex.: robôs), fica em pt.
 */
export function pickLang(acceptLanguage: string | null): Lang {
  if (!acceptLanguage?.trim()) return "pt";
  const prefs = acceptLanguage
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { tag, q: q ? Number(q.slice(2)) || 0 : 1, i };
    })
    .filter((p) => p.tag && p.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  for (const { tag } of prefs) {
    if (tag.startsWith("pt")) return "pt";
    if (tag.startsWith("en")) return "en";
  }
  return prefs.length ? "en" : "pt";
}
