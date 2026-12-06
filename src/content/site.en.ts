// English version of the site content. Same shape as site.ts; facts and numbers come from there.
import { contato, type Cargo, type Caso, type Conteudo, type Projeto, type Textos } from "./site";

const casos: Caso[] = [
  {
    id: "hotelaria",
    onde: "TELUS Digital · global hotel chain",
    titulo: "Booking platform, from zero to production",
    resumo:
      "Backend from the initial architecture: a business rules layer and two BFFs, web and mobile. Twelve months to production.",
    pontos: [
      "End-to-end Stripe payments, including a fix for a validation flaw that let requests slip through",
      "Redis caching in the BFFs with single-flight, jittered TTLs and stale-on-error. Price and availability stayed out of the cache, a call made with the client",
      "Root-caused a DocumentDB mTLS failure that took down 5 of 16 endpoints, in about 30 minutes",
      "21 CVE patches across three repositories and a read-only filesystem in production",
    ],
    stack: ["Node.js", "TypeScript", "Redis", "Stripe", "AWS"],
    fluxo: ["Web and mobile apps", "BFFs", "Redis", "Rules layer", "Stripe"],
    minhaParte: ["BFFs", "Redis", "Rules layer", "Stripe"],
  },
  {
    id: "rag",
    onde: "TELUS Digital · applied AI",
    titulo: "RAG search assistant",
    resumo:
      "A chatbot that replaced a manual search process. Over a year-long project, I built the .NET API connecting the front end to the Python retrieval service.",
    pontos: [
      ".NET API orchestrating the front end and the AI service",
      "Answers grounded in company documents, with context retrieved for every question",
    ],
    stack: ["C#", ".NET", "Python", "RAG", "LLM"],
    fluxo: ["Front end", ".NET API", "Python service", "Search + LLM"],
    minhaParte: [".NET API"],
  },
  {
    id: "gestora",
    onde: "GFT · US investment management firm",
    titulo: "Financial systems for a US asset manager",
    resumo:
      "Three years on bank reconciliation, bonus calculation, document signing and fund management.",
    pontos: [
      "Rewrote the query behind a screen that took 2 minutes to load; it now opens in 3 to 4 seconds",
      "Single sign-on with MSAL on Azure, replacing separate user databases for each application",
      "Over 50% fewer support tickets",
    ],
    stack: ["C#", ".NET Core", "Angular", "Azure", "Datadog"],
    fluxo: ["Angular", ".NET API", "MSAL on Azure", "SQL database"],
    minhaParte: ["Angular", ".NET API", "MSAL on Azure", "SQL database"],
  },
];

// `estado` and `forma` are internal codes (not shown on the page), so they keep the values from site.ts.
const projetos: Projeto[] = [
  {
    nome: "Ideraldinho",
    estado: "em construção",
    texto:
      "Client-server voice assistant. The device listens, transcribes and speaks locally; the remote gateway hosts the LLM and the tools that need internet access. Timers and alarms always run on the device, even offline.",
    stack: ["Python", "faster-whisper", "Piper", "LLM"],
    forma: "robo",
    resultado: "Running on a PC, on its way to a Raspberry Pi.",
    notas: ["in progress", "listens and speaks on-device", "headed for a Raspberry Pi"],
  },
  {
    nome: "RuiFinance",
    estado: "no ar",
    texto:
      "Personal finance tracker I use every day, from logging expenses to reports. Next.js on the front end, Supabase on the back end.",
    stack: ["Next.js", "Supabase", "TypeScript"],
    link: "https://financas.ideraldo.com",
    img: "/shots/ruifinance.jpg",
    video: "/shots/ruifinance.mp4",
    forma: "barras",
    resultado: "In daily use, with an open demo mode for anyone who wants to try it.",
    notas: ["live", "daily use", "open demo mode"],
  },
  {
    nome: "Dragons",
    estado: "em construção",
    texto:
      "A Reigns-style card game set in a medieval kingdom. The rules engine is a pure Dart package, testable in isolation, and about 278 cards live as declarative data. An automated test fails the build if a card mentions something the current run never went through.",
    stack: ["Flutter", "Dart", "Flame"],
    link: "https://dragons.ideraldo.com",
    img: "/shots/dragons.jpg",
    video: "/shots/dragons.mp4",
    forma: "cartas",
    resultado: "Playtest build, playable in the browser.",
    notas: ["in progress", "278 cards", "playable in the browser"],
  },
  {
    nome: "Desde Quinta",
    estado: "no ar",
    texto:
      "App for the band I play in with my friends. It shows the repertoire with each member's mastery percentage, the rehearsal and gig schedule, attendance and a stage mode. Plain HTML on Firebase: band members get in through a secret link with no account, and tested Firestore rules decide who reads and writes. Visitors get a demo with made-up data.",
    stack: ["HTML", "JavaScript", "Firebase"],
    link: "https://banda.ideraldo.com/?demo",
    img: "/shots/desdequinta.jpg",
    video: "/shots/desdequinta.mp4",
    forma: "nota",
    resultado: "Used by the band at every rehearsal.",
    notas: ["live", "5 members", "21 songs in the repertoire"],
  },
  {
    nome: "Estuda10",
    estado: "no ar",
    texto:
      "SaaS that turns teachers' PDFs and notes into tests and practice exams, with RAG over the indexed documents. When a request is vague, it asks for what's missing. I built it for my mom, who is a teacher.",
    stack: ["React", "Supabase", "pgvector", "Gemini", "Stripe"],
    link: "https://estuda10.com.br",
    img: "/shots/estuda10.jpg",
    video: "/shots/estuda10.mp4",
    forma: "folha",
    resultado: "Live, with sign-up, paid plans and a free trial.",
    notas: ["live", "RAG over PDFs", "paid plans"],
  },
];

const carreira: Cargo[] = [
  {
    quando: "Oct 2026 · present",
    cargo: "IT Engineering Analyst",
    onde: "Itaú Unibanco",
    texto: "Fixed-income platform with .NET microservices and an Angular front end, across AWS and on-premise.",
    atual: true,
  },
  {
    quando: "May 2024 · Oct 2026",
    cargo: "Software Engineer",
    onde: "TELUS Digital",
    texto:
      "Platform for a global hotel chain, a RAG assistant and .NET services on AWS. Built PR review agents and helped the team adopt Spec-Driven Development.",
  },
  {
    quando: "Jun 2021 · May 2024",
    cargo: "Software Developer",
    onde: "GFT Technologies",
    texto: "Placed with a US investment management firm. Joined as an intern and was hired full-time within ten months.",
  },
];

const textos: Textos = {
  lang: "en",
  pularConteudo: "Skip to content",
  navRotulo: "Sections",
  nav: { carreira: "Career", projetos: "Projects", contato: "Contact" },
  outroIdioma: { href: "/", hreflang: "pt-BR", lang: "pt-BR", sigla: "PT", rotulo: "Versão em português" },
  tema: { usarClaro: "Switch to light theme", usarEscuro: "Switch to dark theme", claro: "Light theme", escuro: "Dark theme" },
  hero: {
    notasRotulo: "Summary",
    notas: ["São Paulo", "5 years of backend", "now at Itaú Unibanco"],
    papel: "Software engineer with applied AI",
    lede:
      "Backend for a US investment firm, a global hotel chain and, today, the largest bank in Latin America. Outside work, I build my own AI products, from prototype to live site.",
    verProjetos: "See projects",
    falarComigo: "Get in touch",
    movimento: "tilt your phone to turn",
  },
  carreira: {
    titulo: "Five years of backend in production",
    texto:
      "B.S. in Information Systems and a postgraduate degree in Artificial Intelligence from FIAP. As an undergrad, I did research at Garage Lab, working on the backend of Brazil's first Breach and Attack Simulation tool. Advanced English.",
    entregas: "What I shipped at work",
    stack: [
      { rotulo: "Languages", itens: "C# and .NET, TypeScript and Node.js, Python, SQL" },
      { rotulo: "Backend", itens: "REST, GraphQL, NestJS, Redis, Service Bus, RabbitMQ" },
      { rotulo: "Cloud", itens: "AWS (ECS, EKS), Azure, CI/CD, Datadog" },
      { rotulo: "Front end", itens: "Angular, React, Next.js" },
      { rotulo: "AI", itens: "RAG, LLMs, agents, Claude Code, Spec-Driven Development" },
    ],
  },
  projetos: {
    notasRotulo: (nome) => `About ${nome}`,
    abrir: "Open",
    shot: {
      demonstracao: (nome) => `${nome} demo`,
      tela: (nome) => `${nome} screenshot`,
      abrir: (nome) => `Open ${nome}`,
      pausar: "Pause demo",
      tocar: "Play demo",
    },
  },
  contato: { titulo: "Have a system to build? Let's talk.", email: "Email", copiar: "Copy", copiado: "Copied" },
  rodape: "Built from scratch in São Paulo",
};

export const en: Conteudo = { textos, casos, projetos, carreira, contato };
