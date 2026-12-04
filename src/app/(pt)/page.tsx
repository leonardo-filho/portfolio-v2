import PortfolioPage from "@/components/PortfolioPage";
import JsonLd from "@/components/JsonLd";
import { profilePageGraph } from "@/lib/seo";

export default function Home() {
  return <><JsonLd data={profilePageGraph("pt-BR")} /><PortfolioPage locale="pt-BR" /></>;
}
