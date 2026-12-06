import Scene from "@/components/Scene";
import Shot from "@/components/Shot";
import { Seta } from "@/components/icons";
import { CopyEmail, LiberarMovimento, ThemeToggle } from "@/components/ui";
import type { Conteudo } from "@/content/site";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

// Faixa vazia no topo de cada seção. No celular a forma de pontos é desenhada dentro dela,
// em vez de ficar atrás do texto. No desktop não aparece.
const Faixa = () => <div className="band" aria-hidden="true" />;

// Anotações curtas presas em volta da forma, como legendas de uma peça.
const Notas = ({ itens, rotulo }: { itens: string[]; rotulo: string }) => (
  <ul className="notas" aria-label={rotulo}>
    {itens.map((t) => <li key={t}>{t}</li>)}
  </ul>
);

// A página inteira, igual nos dois idiomas; só o conteúdo muda.
export default function Home({ conteudo }: { conteudo: Conteudo }) {
  const { textos: t, carreira, casos, contato, projetos } = conteudo;
  return (
    <>
      <Scene />
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#topo" className="logo">ideraldo<span>.com</span></a>
          <nav aria-label={t.navRotulo}>
            <a href="#carreira">{t.nav.carreira}</a>
            <a href="#projetos">{t.nav.projetos}</a>
            <a href="#contato">{t.nav.contato}</a>
          </nav>
          <a
            className="lang-link"
            href={t.outroIdioma.href}
            hrefLang={t.outroIdioma.hreflang}
            lang={t.outroIdioma.lang}
            aria-label={t.outroIdioma.rotulo}
            title={t.outroIdioma.rotulo}
          >
            {t.outroIdioma.sigla}
          </a>
          <ThemeToggle rotulos={t.tema} />
        </div>
      </header>

      <main id="conteudo">
        {/* Hero em formato de pôster: a forma no centro, o nome em cima à esquerda,
            o que eu faço embaixo à direita e a legenda embaixo à esquerda. */}
        <section id="topo" className="hero stage" data-forma="retrato" data-pos="centro">
          <Faixa />
          <Notas rotulo={t.hero.notasRotulo} itens={t.hero.notas} />
          <div className="wrap hero-grid">
            <h1 className="enter" style={d(0)}>Ideraldo<br />Rui</h1>
            <p className="role enter" style={d(2)}>{t.hero.papel}</p>
            <div className="hero-legenda enter" style={d(1)}>
              <p className="lede">{t.hero.lede}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#projetos">{t.hero.verProjetos}</a>
                <a className="btn" href="#contato">{t.hero.falarComigo}</a>
              </div>
              <LiberarMovimento rotulo={t.hero.movimento} />
            </div>
          </div>
        </section>

        <section id="carreira" className="stage career" data-forma="codigo">
          <Faixa />
          <div className="wrap">
            <div className="col">
              <h2>{t.carreira.titulo}</h2>
              <p className="body">{t.carreira.texto}</p>

              <ol className="timeline">
                {carreira.map((c) => (
                  <li key={c.onde + c.quando} className={c.atual ? "is-now" : ""}>
                    <p className="when">{c.quando}</p>
                    <h3>{c.cargo} <span>· {c.onde}</span></h3>
                    <p>{c.texto}</p>
                  </li>
                ))}
              </ol>

              <h3 className="sub-head">{t.carreira.entregas}</h3>
              <div className="cases">
                {casos.map((c) => (
                  <article key={c.id} className="case">
                    <p className="when">{c.onde}</p>
                    <h4>{c.titulo}</h4>
                    <ul>
                      {c.pontos.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    <p className="stack">{c.stack.join(" · ")}</p>
                  </article>
                ))}
              </div>

              <dl className="stack-list">
                {t.carreira.stack.map((s) => (
                  <div key={s.rotulo}><dt>{s.rotulo}</dt><dd>{s.itens}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <div id="projetos">
          {projetos.map((p) => (
            <section key={p.nome} className="stage project" data-forma={p.forma} aria-labelledby={`p-${p.forma}`}>
              <Faixa />
              <Notas rotulo={t.projetos.notasRotulo(p.nome)} itens={p.notas} />
              <div className="wrap">
                <div className="col">
                  <h2 id={`p-${p.forma}`}>{p.nome}</h2>
                  <p className="result">{p.resultado}</p>
                  <p className="body">{p.texto}</p>
                  <p className="stack">{p.stack.join(" · ")}</p>
                  <Shot
                    link={p.link}
                    img={p.img}
                    video={p.video}
                    rotulos={{
                      demonstracao: t.projetos.shot.demonstracao(p.nome),
                      tela: t.projetos.shot.tela(p.nome),
                      abrir: t.projetos.shot.abrir(p.nome),
                      pausar: t.projetos.shot.pausar,
                      tocar: t.projetos.shot.tocar,
                    }}
                  />
                  {p.link && (
                    <a className="btn btn-primary" href={p.link} target="_blank" rel="noopener">
                      {t.projetos.abrir} {p.link.replace("https://", "").replace(/[/?].*$/, "")} <Seta />
                    </a>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>

        <section id="contato" className="stage contact-stage" data-forma="envelope">
          <Faixa />
          <div className="wrap">
            <div className="col">
              <h2>{t.contato.titulo}</h2>
              <div className="contact">
                <CopyEmail email={contato.email} rotulos={t.contato} />
                <a className="contact-row" href={contato.linkedin} target="_blank" rel="noopener">
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">in/ideraldorui</span>
                  <Seta />
                </a>
                <a className="contact-row" href={contato.github} target="_blank" rel="noopener">
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">Ideraldo</span>
                  <Seta />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© 2026 Ideraldo Rui</span>
        <span>{t.rodape}</span>
      </footer>
    </>
  );
}
