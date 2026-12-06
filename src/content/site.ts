// Todo o texto do site num lugar só, para editar sem mexer nos componentes.

export const contato = {
  email: "ruibiecco@gmail.com",
  linkedin: "https://www.linkedin.com/in/ideraldorui",
  github: "https://github.com/Ideraldo",
};

export type Caso = {
  id: string;
  onde: string;
  titulo: string;
  resumo: string;
  pontos: string[];
  stack: string[];
  // Fluxo desenhado no cartão: cada item vira um nó, ligados em sequência.
  fluxo: string[];
  minhaParte: string[]; // nós em que o Ideraldo trabalhou diretamente
};

export const casos: Caso[] = [
  {
    id: "hotelaria",
    onde: "TELUS Digital · rede global de hotéis",
    titulo: "Plataforma de reservas do zero até produção",
    resumo:
      "Backend desde a arquitetura inicial: uma camada de regras e dois BFFs, web e mobile. Doze meses até produção.",
    pontos: [
      "Pagamentos com Stripe de ponta a ponta, incluindo a correção de uma falha de validação que deixava passar requisições",
      "Cache Redis nos BFFs com single-flight, TTL com jitter e stale-on-error. Preço e disponibilidade ficaram fora do cache por decisão com o cliente",
      "Causa raiz de uma falha de mTLS no DocumentDB que derrubava 5 de 16 endpoints, isolada em cerca de 30 minutos",
      "21 patches de CVE em três repositórios e filesystem somente leitura em produção",
    ],
    stack: ["Node.js", "TypeScript", "Redis", "Stripe", "AWS"],
    fluxo: ["App web e mobile", "BFFs", "Redis", "Camada de regras", "Stripe"],
    minhaParte: ["BFFs", "Redis", "Camada de regras", "Stripe"],
  },
  {
    id: "rag",
    onde: "TELUS Digital · IA aplicada",
    titulo: "Assistente de busca com RAG",
    resumo:
      "Um chatbot que substituiu uma busca feita à mão. Construí a API em .NET que liga o front ao serviço de recuperação em Python, durante um ano de projeto.",
    pontos: [
      "API .NET orquestrando o front e o serviço de IA",
      "Respostas baseadas nos documentos da empresa, com o contexto recuperado a cada pergunta",
    ],
    stack: ["C#", ".NET", "Python", "RAG", "LLM"],
    fluxo: ["Front", "API .NET", "Serviço Python", "Busca + LLM"],
    minhaParte: ["API .NET"],
  },
  {
    id: "gestora",
    onde: "GFT · gestora de investimentos dos EUA",
    titulo: "Sistemas financeiros de uma gestora americana",
    resumo:
      "Três anos em reconciliação bancária, cálculo de bônus, assinatura de documentos e gestão de fundos.",
    pontos: [
      "Uma tela que levava 2 minutos para abrir passou a abrir em 3 a 4 segundos, com a query reescrita",
      "Login unificado com MSAL na Azure no lugar de bancos de usuários separados por aplicação",
      "Mais de 50% menos chamados de suporte",
    ],
    stack: ["C#", ".NET Core", "Angular", "Azure", "Datadog"],
    fluxo: ["Angular", "API .NET", "MSAL na Azure", "Banco SQL"],
    minhaParte: ["Angular", "API .NET", "MSAL na Azure", "Banco SQL"],
  },
];

export type Projeto = {
  nome: string;
  estado: "no ar" | "em construção";
  texto: string;
  stack: string[];
  link?: string; // site no ar; o bloco só mostra o link quando ele existe
  img?: string; // captura de tela real, em public/shots
  video?: string; // vídeo curto de demonstração, em public/shots
  forma: "folha" | "robo" | "barras" | "cartas" | "nota"; // forma que a nuvem de pontos assume nesta seção
  resultado: string; // uma frase de resultado
  notas: string[]; // 3 anotações curtas presas em volta da forma (só fatos do próprio conteúdo)
};

export const projetos: Projeto[] = [
  {
    nome: "Ideraldinho",
    estado: "em construção",
    texto:
      "Assistente de voz cliente-servidor. O aparelho capta, transcreve e fala localmente; o gateway remoto guarda o LLM e as ferramentas que precisam de internet. Timers e alarmes rodam sempre no aparelho, mesmo offline.",
    stack: ["Python", "faster-whisper", "Piper", "LLM"],
    forma: "robo",
    resultado: "Rodando no PC, a caminho do Raspberry Pi.",
    notas: ["em construção", "ouve e fala no aparelho", "a caminho do Raspberry Pi"],
  },
  {
    nome: "RuiFinance",
    estado: "no ar",
    texto:
      "Controle financeiro pessoal que eu uso no dia a dia, do lançamento de gastos aos relatórios. Next.js no front, Supabase no back.",
    stack: ["Next.js", "Supabase", "TypeScript"],
    link: "https://financas.ideraldo.com",
    img: "/shots/ruifinance.jpg",
    video: "/shots/ruifinance.mp4",
    forma: "barras",
    resultado: "Em uso diário, com modo demo aberto para quem quiser testar.",
    notas: ["no ar", "uso diário", "modo demo aberto"],
  },
  {
    nome: "Dragons",
    estado: "em construção",
    texto:
      "Jogo de cartas estilo Reigns num reino medieval. O motor de regras é um pacote Dart puro, testável isolado, e cerca de 278 cartas vivem como dados declarativos. Um teste automático quebra o build se uma carta cita algo que a partida não viveu.",
    stack: ["Flutter", "Dart", "Flame"],
    link: "https://dragons.ideraldo.com",
    img: "/shots/dragons.jpg",
    video: "/shots/dragons.mp4",
    forma: "cartas",
    resultado: "Playtest jogável no navegador.",
    notas: ["em construção", "278 cartas", "jogável no navegador"],
  },
  {
    nome: "Desde Quinta",
    estado: "no ar",
    texto:
      "App da banda que eu e meus amigos tocamos. Mostra o repertório com a porcentagem de domínio de cada integrante, a agenda de ensaios e shows, presença e um modo palco. HTML puro com Firebase: a banda entra por um link secreto, sem conta, e regras do Firestore testadas decidem quem lê e escreve. Quem visita vê uma demonstração com dados fictícios.",
    stack: ["HTML", "JavaScript", "Firebase"],
    link: "https://banda.ideraldo.com/?demo",
    img: "/shots/desdequinta.jpg",
    video: "/shots/desdequinta.mp4",
    forma: "nota",
    resultado: "Em uso pela banda a cada ensaio.",
    notas: ["no ar", "5 integrantes", "21 músicas no repertório"],
  },
  {
    nome: "Estuda10",
    estado: "no ar",
    texto:
      "SaaS que transforma PDFs e anotações de professores em provas e simulados, com RAG sobre os documentos indexados. Pergunta o que falta quando o pedido é vago. Criei para minha mãe, que é professora.",
    stack: ["React", "Supabase", "pgvector", "Gemini", "Stripe"],
    link: "https://estuda10.com.br",
    img: "/shots/estuda10.jpg",
    video: "/shots/estuda10.mp4",
    forma: "folha",
    resultado: "No ar, com cadastro, planos pagos e teste grátis.",
    notas: ["no ar", "RAG sobre PDFs", "planos pagos"],
  },
];

export type Cargo = { quando: string; cargo: string; onde: string; texto: string; atual?: boolean };

export const carreira: Cargo[] = [
  {
    quando: "out 2026 · hoje",
    cargo: "Analista de Engenharia de TI",
    onde: "Itaú Unibanco",
    texto: "Plataforma de renda fixa com microsserviços .NET e front em Angular, entre AWS e on-premise.",
    atual: true,
  },
  {
    quando: "mai 2024 · out 2026",
    cargo: "Software Engineer",
    onde: "TELUS Digital",
    texto:
      "Plataforma de uma rede global de hotéis, assistente com RAG e serviços .NET na AWS. Criei agentes de revisão de PR e ajudei o time a adotar Spec-Driven Development.",
  },
  {
    quando: "jun 2021 · mai 2024",
    cargo: "Software Developer",
    onde: "GFT Technologies",
    texto: "Alocado numa gestora de investimentos dos EUA. Entrei como estagiário e fui efetivado em dez meses.",
  },
];

// Textos fixos da página (hero, seções, rótulos e textos de acessibilidade), por idioma.
export type Textos = {
  lang: "pt-BR" | "en";
  pularConteudo: string;
  navRotulo: string;
  nav: { carreira: string; projetos: string; contato: string };
  // Link para a outra versão do site, no nav.
  outroIdioma: { href: string; hreflang: string; lang: string; sigla: string; rotulo: string };
  tema: { usarClaro: string; usarEscuro: string; claro: string; escuro: string };
  hero: {
    notasRotulo: string;
    notas: string[];
    papel: string;
    lede: string;
    verProjetos: string;
    falarComigo: string;
    movimento: string;
  };
  carreira: {
    titulo: string;
    texto: string;
    entregas: string;
    stack: { rotulo: string; itens: string }[];
  };
  projetos: {
    notasRotulo: (nome: string) => string;
    abrir: string;
    shot: { demonstracao: (nome: string) => string; tela: (nome: string) => string; abrir: (nome: string) => string; pausar: string; tocar: string };
  };
  contato: { titulo: string; email: string; copiar: string; copiado: string };
  rodape: string;
};

export type Conteudo = {
  textos: Textos;
  casos: Caso[];
  projetos: Projeto[];
  carreira: Cargo[];
  contato: typeof contato;
};

const textos: Textos = {
  lang: "pt-BR",
  pularConteudo: "Pular para o conteúdo",
  navRotulo: "Seções",
  nav: { carreira: "Carreira", projetos: "Projetos", contato: "Contato" },
  outroIdioma: { href: "/en/", hreflang: "en", lang: "en", sigla: "EN", rotulo: "English version" },
  tema: { usarClaro: "Usar tema claro", usarEscuro: "Usar tema escuro", claro: "Tema claro", escuro: "Tema escuro" },
  hero: {
    notasRotulo: "Resumo",
    notas: ["São Paulo", "5 anos de backend", "hoje no Itaú Unibanco"],
    papel: "Engenheiro de software com IA aplicada",
    lede:
      "Backend para uma gestora de investimentos dos EUA, uma rede global de hotéis e, hoje, o maior banco da América Latina. Fora do trabalho, construo produtos próprios com IA, do protótipo ao site no ar.",
    verProjetos: "Ver projetos",
    falarComigo: "Falar comigo",
    movimento: "girar com o celular",
  },
  carreira: {
    titulo: "Cinco anos de backend em produção",
    texto:
      "Bacharel em Sistemas de Informação e pós-graduado em Inteligência Artificial pela FIAP. Na graduação, fiz iniciação científica no Garage Lab, no backend da primeira ferramenta brasileira de Breach and Attack Simulation. Inglês avançado.",
    entregas: "O que entreguei nas empresas",
    stack: [
      { rotulo: "Linguagens", itens: "C# e .NET, TypeScript e Node.js, Python, SQL" },
      { rotulo: "Backend", itens: "REST, GraphQL, NestJS, Redis, Service Bus, RabbitMQ" },
      { rotulo: "Cloud", itens: "AWS (ECS, EKS), Azure, CI/CD, Datadog" },
      { rotulo: "Front", itens: "Angular, React, Next.js" },
      { rotulo: "IA", itens: "RAG, LLMs, agentes, Claude Code, Spec-Driven Development" },
    ],
  },
  projetos: {
    notasRotulo: (nome) => `Sobre o ${nome}`,
    abrir: "Abrir",
    shot: {
      demonstracao: (nome) => `Demonstração do ${nome}`,
      tela: (nome) => `Tela do ${nome}`,
      abrir: (nome) => `Abrir ${nome}`,
      pausar: "Pausar demonstração",
      tocar: "Tocar demonstração",
    },
  },
  contato: { titulo: "Tem um sistema para construir? Vamos conversar.", email: "E-mail", copiar: "Copiar", copiado: "Copiado" },
  rodape: "Feito do zero em São Paulo",
};

export const pt: Conteudo = { textos, casos, projetos, carreira, contato };
