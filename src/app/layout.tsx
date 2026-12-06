import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ideraldo Rui · Engenheiro de software",
  description:
    "Engenheiro de software com IA aplicada, em São Paulo. Backend, APIs e produtos próprios no ar.",
  metadataBase: new URL("https://ideraldo.com"),
  openGraph: {
    title: "Ideraldo Rui · Engenheiro de software",
    description: "Engenheiro de software com IA aplicada. Backend, APIs e produtos próprios no ar.",
    url: "https://ideraldo.com",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// Aplica o tema salvo antes da primeira pintura, para não piscar.
const themeScript = `try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=(t==='light')?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..600&display=swap"
        />
                <meta name="theme-color" content="#07080A" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#conteudo">Pular para o conteúdo</a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
