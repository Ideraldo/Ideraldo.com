import type { Metadata } from "next";
import Documento from "@/components/Documento";
import { imagemOg, imagemTwitter } from "@/content/meta";
import { pt } from "@/content/site";
import "../globals.css";

export const metadata: Metadata = {
  title: "Ideraldo Rui · Engenheiro de software",
  description:
    "Engenheiro de software com IA aplicada, em São Paulo. Backend, APIs e produtos próprios no ar.",
  metadataBase: new URL("https://ideraldo.com"),
  alternates: {
    canonical: "/",
    languages: { "pt-BR": "/", en: "/en/" },
  },
  openGraph: {
    title: "Ideraldo Rui · Engenheiro de software",
    description: "Engenheiro de software com IA aplicada. Backend, APIs e produtos próprios no ar.",
    url: "https://ideraldo.com",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    type: "website",
    images: [imagemOg],
  },
  twitter: { card: "summary_large_image", images: [imagemTwitter] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Documento lang="pt-BR" pularConteudo={pt.textos.pularConteudo}>{children}</Documento>;
}
