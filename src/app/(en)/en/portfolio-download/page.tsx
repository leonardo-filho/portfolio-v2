import type { Metadata } from "next";
import PortfolioDocument from "@/components/PortfolioDocument";
import { printMetadata } from "@/lib/seo";

export const metadata: Metadata = printMetadata;

export default function EnglishPortfolioDownloadPage() {
  return <PortfolioDocument locale="en" />;
}
