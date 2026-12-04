import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { homeMetadata } from "@/lib/seo";

export const metadata: Metadata = homeMetadata("pt-BR");

export default function PortugueseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="pt-BR">{children}</SiteShell>;
}
