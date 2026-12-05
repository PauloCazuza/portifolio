import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://pauloroberto.cloud"),
  title: "Paulo Roberto — Desenvolvedor Mobile",
  description:
    "Portfólio de Paulo Roberto Lopes: apps publicados na App Store e no Google Play, React Native, Node.js, .NET, SQL Server, PostgreSQL, MongoDB, Firebase e arquitetura de microsserviços.",
  openGraph: {
    title: "Paulo Roberto — Desenvolvedor Mobile",
    description: "Apps em produção, back-end e arquitetura. Converse com meu assistente de IA.",
    url: "https://pauloroberto.cloud",
    images: [{ url: "/paulo-perfil.jpg", width: 800, height: 800, alt: "Paulo Roberto Lopes" }],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f5f1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
