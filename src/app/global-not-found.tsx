import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

// With one root layout per language, unmatched URLs need their own document.
export const metadata: Metadata = { title: "Página não encontrada | Leonardo Filho", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <SiteShell locale="pt-BR">
      <main id="main-content" className="not-found"><span>404</span><h1>Projeto não encontrado</h1><p>O endereço pode ter mudado.</p><Link href="/">Voltar ao início</Link></main>
    </SiteShell>
  );
}
