import Scene from "@/components/Scene";
import Shot from "@/components/Shot";
import { Seta } from "@/components/icons";
import { CopyEmail, ThemeToggle } from "@/components/ui";
import { carreira, casos, contato, projetos } from "@/content/site";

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

export default function Home() {
  return (
    <>
      <Scene />
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#topo" className="logo">ideraldo<span>.com</span></a>
          <nav aria-label="Seções">
            <a href="#carreira">Carreira</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato">Contato</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="conteudo">
        {/* Hero em formato de pôster: a forma no centro, o nome em cima à esquerda,
            o que eu faço embaixo à direita e a legenda embaixo à esquerda. */}
        <section id="topo" className="hero stage" data-forma="retrato" data-pos="centro">
          <Faixa />
          <Notas rotulo="Resumo" itens={["São Paulo", "5 anos de backend", "hoje no Itaú Unibanco"]} />
          <div className="wrap hero-grid">
            <h1 className="enter" style={d(0)}>Ideraldo<br />Rui</h1>
            <p className="role enter" style={d(2)}>Engenheiro de software com IA aplicada</p>
            <div className="hero-legenda enter" style={d(1)}>
              <p className="lede">
                Backend para uma gestora de investimentos dos EUA, uma rede global de hotéis e, hoje,
                o maior banco da América Latina. Fora do trabalho, construo produtos próprios com IA,
                do protótipo ao site no ar.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#projetos">Ver projetos</a>
                <a className="btn" href="#contato">Falar comigo</a>
              </div>
            </div>
          </div>
        </section>

        <section id="carreira" className="stage career" data-forma="codigo">
          <Faixa />
          <div className="wrap">
            <div className="col">
              <h2>Cinco anos de backend em produção</h2>
              <p className="body">
                Bacharel em Sistemas de Informação e pós-graduado em Inteligência Artificial pela FIAP.
                Na graduação, fiz iniciação científica no Garage Lab, no backend da primeira ferramenta
                brasileira de Breach and Attack Simulation. Inglês avançado.
              </p>

              <ol className="timeline">
                {carreira.map((c) => (
                  <li key={c.onde + c.quando} className={c.atual ? "is-now" : ""}>
                    <p className="when">{c.quando}</p>
                    <h3>{c.cargo} <span>· {c.onde}</span></h3>
                    <p>{c.texto}</p>
                  </li>
                ))}
              </ol>

              <h3 className="sub-head">O que entreguei nas empresas</h3>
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
                <div><dt>Linguagens</dt><dd>C# e .NET, TypeScript e Node.js, Python, SQL</dd></div>
                <div><dt>Backend</dt><dd>REST, GraphQL, NestJS, Redis, Service Bus, RabbitMQ</dd></div>
                <div><dt>Cloud</dt><dd>AWS (ECS, EKS), Azure, CI/CD, Datadog</dd></div>
                <div><dt>Front</dt><dd>Angular, React, Next.js</dd></div>
                <div><dt>IA</dt><dd>RAG, LLMs, agentes, Claude Code, Spec-Driven Development</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <div id="projetos">
          {projetos.map((p) => (
            <section key={p.nome} className="stage project" data-forma={p.forma} aria-labelledby={`p-${p.forma}`}>
              <Faixa />
              <Notas rotulo={`Sobre o ${p.nome}`} itens={p.notas} />
              <div className="wrap">
                <div className="col">
                  <h2 id={`p-${p.forma}`}>{p.nome}</h2>
                  <p className="result">{p.resultado}</p>
                  <p className="body">{p.texto}</p>
                  <p className="stack">{p.stack.join(" · ")}</p>
                  <Shot nome={p.nome} link={p.link} img={p.img} video={p.video} />
                  {p.link && (
                    <a className="btn btn-primary" href={p.link} target="_blank" rel="noopener">
                      Abrir {p.link.replace("https://", "")} <Seta />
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
              <h2>Tem um sistema para construir? Vamos conversar.</h2>
              <div className="contact">
                <CopyEmail email={contato.email} />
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
        <span>Feito do zero em São Paulo</span>
      </footer>
    </>
  );
}
