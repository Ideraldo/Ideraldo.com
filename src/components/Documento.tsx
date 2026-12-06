import { Analytics } from "@vercel/analytics/next";

// Aplica o tema salvo antes da primeira pintura, para não piscar.
const themeScript = `try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=(t==='light')?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

// Esqueleto do HTML, usado pelos dois root layouts (português em / e inglês em /en).
export default function Documento({
  lang,
  pularConteudo,
  children,
}: {
  lang: "pt-BR" | "en";
  pularConteudo: string;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning>
      {/* Este componente é o <html> dos root layouts, então o <head> aqui é o do App Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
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
        <a className="skip" href="#conteudo">{pularConteudo}</a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
