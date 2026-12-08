import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { homePath, htmlLang, type Lang } from "./config";
import { getDict } from "./ui";

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export function buildMetadata(lang: Lang): Metadata {
  const t = getDict(lang).meta;
  return {
    metadataBase: new URL("https://pauloroberto.cloud"),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: homePath(lang),
      languages: { "pt-BR": "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title: t.title,
      description: t.ogDescription,
      url: homePath(lang),
      images: [{ url: "/paulo-perfil.jpg", width: 800, height: 800, alt: "Paulo Roberto Lopes" }],
      locale: t.ogLocale,
      alternateLocale: lang === "pt" ? ["en_US"] : ["pt_BR"],
      type: "website",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f6f5f1",
  width: "device-width",
  initialScale: 1,
};

export function RootHtml({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={htmlLang(lang)} className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
