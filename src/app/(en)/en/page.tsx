import PortfolioPage from "@/components/PortfolioPage";
import JsonLd from "@/components/JsonLd";
import { profilePageGraph } from "@/lib/seo";

export default function EnglishHome() {
  return <><JsonLd data={profilePageGraph("en")} /><PortfolioPage locale="en" /></>;
}
