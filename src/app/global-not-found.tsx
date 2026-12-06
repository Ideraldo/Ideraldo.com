import type { Metadata } from "next";
import Link from "next/link";
import Documento from "@/components/Documento";
import "./globals.css";

// Com dois root layouts (pt e en) não existe um layout no topo, então o 404 precisa do próprio <html>.
export const metadata: Metadata = { title: "Página não encontrada · Ideraldo Rui" };

export default function GlobalNotFound() {
  return (
    <Documento lang="pt-BR" pularConteudo="Pular para o conteúdo">
      <main id="conteudo" className="stage">
        <div className="wrap">
          <h1>404</h1>
          <p className="body">Esta página não existe. This page could not be found.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/">Ir para o início</Link>
            <Link className="btn" href="/en/" hrefLang="en" lang="en">English version</Link>
          </div>
        </div>
      </main>
    </Documento>
  );
}
