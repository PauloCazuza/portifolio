import "../../globals.css";
import { buildMetadata, RootHtml } from "@/i18n/root";

export { viewport } from "@/i18n/root";
export const metadata = buildMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="en">{children}</RootHtml>;
}
