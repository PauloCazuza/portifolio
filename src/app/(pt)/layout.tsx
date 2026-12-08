import "../globals.css";
import { buildMetadata, RootHtml } from "@/i18n/root";

export { viewport } from "@/i18n/root";
export const metadata = buildMetadata("pt");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="pt">{children}</RootHtml>;
}
