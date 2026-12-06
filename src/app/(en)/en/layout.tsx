import type { Metadata } from "next";
import Documento from "@/components/Documento";
import { imagemOg, imagemTwitter } from "@/content/meta";
import { en } from "@/content/site.en";
import "../../globals.css";


export const metadata: Metadata = {
  title: "Ideraldo Rui · Software engineer",
  description:
    "Software engineer with applied AI, based in São Paulo. Backend, APIs and my own products, live.",
  metadataBase: new URL("https://ideraldo.com"),
  alternates: {
    canonical: "/en/",
    languages: { "pt-BR": "/", en: "/en/" },
  },
  openGraph: {
    title: "Ideraldo Rui · Software engineer",
    description: "Software engineer with applied AI. Backend, APIs and my own products, live.",
    url: "https://ideraldo.com/en/",
    locale: "en_US",
    alternateLocale: ["pt_BR"],
    type: "website",
    images: [imagemOg],
  },
  twitter: { card: "summary_large_image", images: [imagemTwitter] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Documento lang="en" pularConteudo={en.textos.pularConteudo}>{children}</Documento>;
}
