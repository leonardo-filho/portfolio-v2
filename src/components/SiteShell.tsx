import { Manrope, Newsreader } from "next/font/google";
import "@/app/globals.css";
import "@/app/home-refresh.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { copy, type Locale } from "@/lib/i18n";
import { siteGraph } from "@/lib/seo";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });

// Each locale has its own root layout so the server HTML already carries the right lang.
export default function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${sans.variable} ${serif.variable} scroll-smooth`}>
      <body>
        <JsonLd data={siteGraph(locale)} />
        <a href="#main-content" className="skip-link">{copy[locale].skip}</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
