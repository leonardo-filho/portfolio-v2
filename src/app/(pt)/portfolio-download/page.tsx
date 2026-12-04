import type { Metadata } from "next";
import PortfolioDocument from "@/components/PortfolioDocument";
import { printMetadata } from "@/lib/seo";

export const metadata: Metadata = printMetadata;

export default function PortfolioDownloadPage() {
  return <PortfolioDocument locale="pt-BR" />;
}
