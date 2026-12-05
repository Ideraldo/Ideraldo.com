import Scene from "@/components/Scene";
import { CopyEmail, ThemeToggle } from "@/components/ui";
import { carreira, casos, contato, projetos } from "@/content/site";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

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
        <section id="topo" className="hero stage" data-forma="esfera">
          <div className="wrap">
            <div className="col">
              <p className="eyebrow enter" style={d(0)}>
                <span className="live-dot" aria-hidden="true" />
                São Paulo · hoje no Itaú Unibanco
              </p>
              <h1 className="enter" style={d(1)}>Ideraldo Rui</h1>
              <p className="role enter" style={d(2)}>Engenheiro de software com IA aplicada</p>
              <p className="lede enter" style={d(3)}>
                Cinco anos de backend para uma gestora de investimentos dos EUA, uma rede global de
                hotéis e, hoje, o maior banco da América Latina. Fora do trabalho, construo produtos
                próprios com IA, do protótipo ao site no ar.
              </p>
              <div className="hero-actions enter" style={d(4)}>
                <a className="btn btn-primary" href="#projetos">Ver projetos</a>
                <a className="btn" href="#contato">Falar comigo</a>
              </div>
              <p className="hint enter" style={d(5)} aria-hidden="true">Mova o mouse. Role para desmontar.</p>
            </div>
          </div>
        </section>

        <section id="carreira" className="stage career" data-forma="codigo">
          <div className="wrap">
            <div className="col">
              <p className="kicker"><span>Carreira</span></p>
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
          {projetos.map((p, i) => (
            <section key={p.nome} className="stage project" data-forma={p.forma}>
              <div className="wrap">
                <div className="col">
                  <p className="kicker">
                    <span>Projeto {String(i + 1).padStart(2, "0")}</span>
                    <span className={`state ${p.estado === "no ar" ? "is-live" : ""}`}>{p.estado}</span>
                  </p>
                  <h2>{p.nome}</h2>
                  <p className="result">{p.resultado}</p>
                  <p className="body">{p.texto}</p>
                  <p className="stack">{p.stack.join(" · ")}</p>
                  {p.link && (
                    <a className="btn btn-primary" href={p.link} target="_blank" rel="noopener">
                      Abrir {p.link.replace("https://", "")} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {p.video && (
                    <video className="shot" src={p.video} poster={p.img} autoPlay muted loop playsInline preload="metadata" aria-label={`Demonstração do ${p.nome}`} />
                  )}
                  {!p.video && p.img && p.link && (
                    <a className="shot" href={p.link} target="_blank" rel="noopener" aria-label={`Abrir ${p.nome}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.img} alt={`Tela do ${p.nome}`} loading="lazy" />
                    </a>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>

        <section id="contato" className="stage contact-stage" data-forma="envelope">
          <div className="wrap">
            <div className="col">
              <p className="kicker"><span>Contato</span></p>
              <h2>Tem um sistema para construir? Vamos conversar.</h2>
              <div className="contact">
                <CopyEmail email={contato.email} />
                <a className="contact-row" href={contato.linkedin} target="_blank" rel="noopener">
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">in/ideraldorui</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a className="contact-row" href={contato.github} target="_blank" rel="noopener">
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">Ideraldo</span>
                  <span aria-hidden="true">↗</span>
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
