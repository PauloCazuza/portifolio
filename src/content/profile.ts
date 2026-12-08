// Todo o conteúdo do portfólio fica aqui. Edite este arquivo para atualizar o site.
// Textos traduzíveis usam { pt, en }; `getContent(lang)` devolve tudo já no idioma certo.

import { type Lang, resolve, type Raw } from "@/i18n/config";

export type Store = { ios?: string; android?: string };

export type PublicApp = {
  kind: "public";
  id: string;
  name: string;
  /** Quem publica o app nas lojas. */
  publisher: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  category: string;
  features: string[];
  rating?: number;
  stores: Store;
};

export type PrivateProject = {
  kind: "private";
  id: string;
  name: string;
  tagline: string;
  description: string;
  accent: string;
  category: string;
  stack: string[];
};

export type Project = PublicApp | PrivateProject;

export type Profile = {
  name: string;
  shortName: string;
  role: string;
  location: string;
  headline: string;
  summary: string;
  links: { github: string; linkedin: string; email: string; lattes: string };
};

export type SkillGroup = { title: string; icon: string; items: string[] };
export type Job = { period: string; company: string; role: string; text: string };

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

const SOBRAL = "Prefeitura de Sobral";
const VEXIS = "Vexis Tecnologia e Saúde";

const profile: Raw<Profile> = {
  name: "Paulo Roberto Lopes",
  shortName: "Paulo Roberto",
  role: { pt: "Desenvolvedor Mobile · Full Stack", en: "Mobile Developer · Full Stack" },
  location: { pt: "Ceará, Brasil", en: "Ceará, Brazil" },
  headline: {
    pt: "Apps que vão do protótipo à loja — e a arquitetura que segura eles em produção.",
    en: "Apps that go from prototype to the stores — and the architecture that keeps them running in production.",
  },
  summary: {
    pt: "Desenvolvedor focado em mobile, com experiência de ponta a ponta: do app React Native publicado na App Store e no Google Play até as APIs em Node.js e .NET, bancos relacionais e NoSQL e a arquitetura (microsserviços ou monolito) por trás de tudo.",
    en: "Mobile-focused developer with end-to-end experience: from React Native apps published on the App Store and Google Play to the Node.js and .NET APIs, relational and NoSQL databases and the architecture (microservices or monolith) behind them.",
  },
  links: {
    github: "https://github.com/PauloCazuza",
    linkedin: "https://br.linkedin.com/in/paulo-roberto-lopes-402b181a2",
    email: "prlopes_@hotmail.com",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/8901576587433440",
  },
};

const projects: Raw<Project>[] = [
  {
    kind: "public",
    id: "mobsol",
    name: "MobSol Sobral",
    publisher: SOBRAL,
    tagline: { pt: "Mobilidade urbana em tempo quase real", en: "Urban mobility in near real time" },
    description: {
      pt: "App de mobilidade urbana de Sobral-CE: mapa com paradas próximas, posição dos ônibus em tempo quase real, planejamento de trajeto e horários das linhas.",
      en: "Urban mobility app for Sobral, Brazil: map with nearby stops, near real-time bus positions, trip planning and line schedules.",
    },
    icon: "/apps/mobsol.jpg",
    accent: "#3DDC97",
    category: { pt: "Mobilidade", en: "Mobility" },
    features: [
      { pt: "Mapa interativo", en: "Interactive map" },
      { pt: "Veículos ao vivo", en: "Live vehicles" },
      { pt: "Planejador de rotas", en: "Trip planner" },
      "Push",
    ],
    rating: 4,
    stores: {
      ios: "https://apps.apple.com/br/app/mobsol-sobral/id6758208453",
      android: play("com.cotec.MobSol"),
    },
  },
  {
    kind: "private",
    id: "priv-industrial",
    name: { pt: "Plataforma industrial", en: "Industrial platform" },
    tagline: { pt: "Sistemas internos de grande porte", en: "Large-scale internal systems" },
    description: {
      pt: "Soluções corporativas para operação industrial: integrações entre ERP, apps de chão de fábrica e APIs de alto volume. Código e telas protegidos por contrato.",
      en: "Enterprise solutions for industrial operations: ERP integrations, shop-floor apps and high-volume APIs. Code and screens are protected by contract.",
    },
    accent: "#8B7CFF",
    category: "Enterprise",
    stack: [".NET", "ASP.NET", "SQL Server", "Progress 4GL"],
  },
  {
    kind: "public",
    id: "adopet",
    name: "Adopet Sobral",
    publisher: SOBRAL,
    tagline: { pt: "Adoção responsável de pets", en: "Responsible pet adoption" },
    description: {
      pt: "App oficial para adoção de pets do abrigo municipal: catálogo com fotos, favoritos, fila de espera em tempo real, acompanhamento do pedido e avisos de campanhas.",
      en: "Official pet adoption app for the city shelter: photo catalog, favorites, real-time waiting list, request tracking and campaign alerts.",
    },
    icon: "/apps/sobralpet.jpg",
    accent: "#FFB547",
    category: "Social",
    features: [
      { pt: "Fila em tempo real", en: "Real-time queue" },
      { pt: "Favoritos", en: "Favorites" },
      { pt: "Agendamento", en: "Scheduling" },
      { pt: "Campanhas", en: "Campaigns" },
    ],
    rating: 5,
    stores: {
      ios: "https://apps.apple.com/br/app/adopet-sobral/id6807987180",
      android: play("com.cotec.sobralpet"),
    },
  },
  {
    kind: "private",
    id: "priv-microservices",
    name: { pt: "Backend em microsserviços", en: "Microservices backend" },
    tagline: { pt: "Serviços independentes e escaláveis", en: "Independent, scalable services" },
    description: {
      pt: "Arquitetura distribuída com serviços desacoplados, mensageria e bancos por contexto. Detalhes de negócio sob NDA — posso explicar as decisões técnicas em conversa.",
      en: "Distributed architecture with decoupled services, messaging and a database per context. Business details are under NDA — happy to walk through the technical decisions in a conversation.",
    },
    accent: "#4FC3FF",
    category: { pt: "Arquitetura", en: "Architecture" },
    stack: ["Node.js", "PostgreSQL", "MongoDB", "Docker"],
  },
  {
    kind: "public",
    id: "ciptea",
    name: "CIP-TEA Digital",
    publisher: SOBRAL,
    tagline: { pt: "Carteirinha digital com login gov.br", en: "Digital ID card with gov.br login" },
    description: {
      pt: "Carteirinha digital para pessoas com TEA: login gov.br, dependentes, notificações, exportação em PDF e contatos dos CRAS de Sobral.",
      en: "Digital ID card for autistic people (ASD): gov.br login, dependents, notifications, PDF export and contacts for Sobral's social assistance centers.",
    },
    icon: "/apps/ciptea.jpg",
    accent: "#5AA9FF",
    category: { pt: "Cidadania", en: "Civic" },
    features: [
      "Login gov.br",
      "PDF",
      { pt: "Dependentes", en: "Dependents" },
      { pt: "Notificações", en: "Notifications" },
    ],
    rating: 5,
    stores: {
      ios: "https://apps.apple.com/br/app/cip-tea-digital-sobral/id6758206278",
      android: play("com.cotec.ciptea"),
    },
  },
  {
    kind: "public",
    id: "cipfibro",
    name: "CIP-FIBRO Digital",
    publisher: SOBRAL,
    tagline: { pt: "Benefícios no bolso, mesmo offline", en: "Benefits in your pocket, even offline" },
    description: {
      pt: "Versão digital da carteirinha CIP-FIBRO: acesso via gov.br, dependentes, notificações, FAQ dos CRAS, exportação em PDF e uso offline.",
      en: "Digital version of the CIP-FIBRO card for people with fibromyalgia: gov.br sign-in, dependents, notifications, FAQ, PDF export and offline use.",
    },
    icon: "/apps/cipfibro.jpg",
    accent: "#B77CFF",
    category: { pt: "Cidadania", en: "Civic" },
    features: ["Offline-first", "Login gov.br", "PDF", { pt: "Sincronização", en: "Sync" }],
    rating: 5,
    stores: {
      ios: "https://apps.apple.com/br/app/cip-fibro-digital-sobral/id6780520242",
      android: play("com.cotec.cipfibro"),
    },
  },
  {
    kind: "private",
    id: "priv-monolith",
    name: { pt: "Monolito modular", en: "Modular monolith" },
    tagline: { pt: "Quando simples é a escolha certa", en: "When simple is the right call" },
    description: {
      pt: "Sistemas monolíticos bem organizados em módulos, com deploy simples e evolução segura. Projetos privados de clientes, sem possibilidade de exibição.",
      en: "Monolithic systems with well-defined modules, simple deploys and safe evolution. Private client projects that can't be shown.",
    },
    accent: "#FF6B9A",
    category: { pt: "Arquitetura", en: "Architecture" },
    stack: ["ASP.NET Core", "SQL Server", "React"],
  },
  {
    kind: "public",
    id: "iptu",
    name: "IPTU Sobral",
    publisher: SOBRAL,
    tagline: { pt: "Imposto resolvido pelo celular", en: "Property tax sorted on your phone" },
    description: {
      pt: "Consulta de imóveis, emissão de DAMs e acompanhamento de pagamentos do IPTU de Sobral, direto no celular.",
      en: "Look up properties, issue payment slips and track Sobral's property tax (IPTU) payments right from your phone.",
    },
    icon: "/apps/iptusobral.jpg",
    accent: "#2FD4C4",
    category: { pt: "Finanças", en: "Finance" },
    features: [
      { pt: "Consulta de imóveis", en: "Property lookup" },
      { pt: "Emissão de DAM", en: "Payment slips" },
      { pt: "Pagamentos", en: "Payments" },
    ],
    rating: 5,
    stores: {
      ios: "https://apps.apple.com/br/app/iptu-sobral/id6761263497",
      android: play("com.cotec.IPTUSobral"),
    },
  },
  {
    kind: "public",
    id: "vexis",
    name: "Vexis",
    publisher: VEXIS,
    tagline: { pt: "Consulta médica por vídeo, sem fila", en: "Video doctor visits, no waiting room" },
    description: {
      pt: "App de telemedicina para pacientes: consultas por vídeo agendadas ou imediatas, chat de triagem, busca por especialidade, receitas e atestados em PDF e pagamento por cartão ou PIX.",
      en: "Telehealth app for patients: scheduled or on-demand video visits, triage chat, search by specialty, prescriptions and medical notes as PDF, and payment by card or PIX.",
    },
    icon: "/apps/vexis.jpg",
    accent: "#7B4DFF",
    category: { pt: "Saúde", en: "Health" },
    features: [
      { pt: "Videochamada", en: "Video calls" },
      { pt: "Consulta imediata", en: "On-demand visits" },
      { pt: "Documentos em PDF", en: "PDF documents" },
      { pt: "PIX e cartão", en: "PIX & card" },
    ],
    stores: {
      ios: "https://apps.apple.com/br/app/vexis/id6756923378",
      android: play("com.vexis.patient"),
    },
  },
  {
    kind: "private",
    id: "priv-realtime",
    name: { pt: "Apps em tempo real", en: "Real-time apps" },
    tagline: { pt: "Chat, fórum e sincronização ao vivo", en: "Chat, forums and live sync" },
    description: {
      pt: "Apps com dados em tempo real, autenticação e notificações usando Firebase. Parte deles foi feita para clientes e não pode ser mostrada.",
      en: "Apps with real-time data, authentication and notifications on Firebase. Some were built for clients and can't be shown.",
    },
    accent: "#FFD84D",
    category: "Mobile",
    stack: ["React Native", "Firebase", "Expo"],
  },
  {
    kind: "public",
    id: "vexis-pro",
    name: { pt: "Vexis Profissional", en: "Vexis Professional" },
    publisher: VEXIS,
    tagline: { pt: "O consultório inteiro no celular", en: "The whole practice in your pocket" },
    description: {
      pt: "App para profissionais de saúde atenderem por vídeo: agenda, consultas imediatas em tempo real, emissão de receitas, atestados e pedidos de exame, histórico e controle de recebimentos.",
      en: "App for healthcare professionals to see patients over video: schedule, real-time on-demand visits, prescriptions, medical notes and exam requests, history and payouts.",
    },
    icon: "/apps/vexis-profissional.jpg",
    accent: "#7B4DFF",
    category: { pt: "Saúde", en: "Health" },
    features: [
      { pt: "Videochamada", en: "Video calls" },
      { pt: "Agenda", en: "Scheduling" },
      { pt: "Receitas e atestados", en: "Prescriptions" },
      { pt: "Recebimentos", en: "Payouts" },
    ],
    stores: {
      ios: "https://apps.apple.com/br/app/vexis-profissional/id6756923357",
      android: play("com.vexis.professional"),
    },
  },
  {
    kind: "public",
    id: "nrnow",
    name: "NrNow",
    publisher: VEXIS,
    tagline: {
      pt: "Riscos psicossociais em conformidade com a NR-1",
      en: "Psychosocial risk management for NR-1 compliance",
    },
    description: {
      pt: "App complementar da plataforma de diagnóstico, análise e gestão de riscos psicossociais nas empresas, em conformidade com a NR-1.",
      en: "Companion app for a platform that diagnoses, analyzes and manages psychosocial risks in companies, in line with Brazil's NR-1 regulation.",
    },
    icon: "/apps/nrnow.jpg",
    accent: "#B8BD3A",
    category: { pt: "Saúde ocupacional", en: "Workplace health" },
    features: ["NR-1", { pt: "Diagnóstico", en: "Assessment" }, { pt: "Gestão de riscos", en: "Risk management" }],
    stores: {
      ios: "https://apps.apple.com/br/app/nrnow/id6786725364",
      android: play("com.guardachuva.NrNow"),
    },
  },
  {
    kind: "public",
    id: "nrnow-pro",
    name: { pt: "NrNow Profissional", en: "NrNow Professional" },
    publisher: VEXIS,
    tagline: { pt: "O app dos profissionais da NrNow", en: "The NrNow app for professionals" },
    description: {
      pt: "App exclusivo para os profissionais que atuam na plataforma NrNow de gestão de riscos psicossociais.",
      en: "Exclusive app for professionals working on the NrNow psychosocial risk platform.",
    },
    icon: "/apps/nrnow-profissional.jpg",
    accent: "#B8BD3A",
    category: { pt: "Saúde ocupacional", en: "Workplace health" },
    features: [{ pt: "Área do profissional", en: "Professional area" }, "NR-1"],
    stores: {
      ios: "https://apps.apple.com/br/app/nrnow-profissional/id6786732938",
      android: play("com.guardachuva.NrNowProfessional"),
    },
  },
];

const skillGroups: Raw<SkillGroup>[] = [
  {
    title: "Mobile",
    icon: "📱",
    items: [
      "React Native",
      "Expo",
      "iOS & Android",
      { pt: "Publicação nas lojas", en: "App Store & Play releases" },
      "Push notifications",
      "Offline-first",
    ],
  },
  {
    title: "Back-end",
    icon: "⚙️",
    items: ["Node.js", "NestJS", ".NET", "ASP.NET Core", { pt: "APIs REST", en: "REST APIs" }, "Progress 4GL"],
  },
  {
    title: { pt: "Dados", en: "Data" },
    icon: "🗄️",
    items: ["SQL Server", "PostgreSQL", "MongoDB", "Firebase / Firestore"],
  },
  {
    title: { pt: "Arquitetura", en: "Architecture" },
    icon: "🧩",
    items: [
      { pt: "Microsserviços", en: "Microservices" },
      { pt: "Monolito modular", en: "Modular monolith" },
      { pt: "Mensageria", en: "Messaging" },
      "Clean Architecture",
      "Design Patterns",
    ],
  },
  {
    title: "Front-end",
    icon: "🖥️",
    items: ["React", "Next.js", "TypeScript"],
  },
  {
    title: { pt: "Liderança", en: "Leadership" },
    icon: "🧭",
    items: [
      "Tech Lead",
      "Code review",
      { pt: "Mentoria", en: "Mentoring" },
      { pt: "Definição de arquitetura", en: "Architecture decisions" },
    ],
  },
];

const experience: Raw<Job>[] = [
  {
    period: { pt: "Atual", en: "Current" },
    company: { pt: "Prefeitura de Sobral", en: "City of Sobral" },
    role: { pt: "Desenvolvedor Mobile", en: "Mobile Developer" },
    text: {
      pt: "Desenvolvimento e publicação dos apps oficiais do município na App Store e no Google Play: MobSol, Adopet, CIP-TEA, CIP-FIBRO e IPTU Sobral.",
      en: "Building and shipping the city's official apps on the App Store and Google Play: MobSol, Adopet, CIP-TEA, CIP-FIBRO and IPTU Sobral.",
    },
  },
  {
    period: "06/2024 — 03/2025",
    company: "Certsys",
    role: { pt: "Desenvolvedor Pleno", en: "Mid-level Developer" },
    text: {
      pt: "Desenvolvimento de software para clientes da consultoria. Projetos confidenciais.",
      en: "Software development for the consultancy's clients. Confidential projects.",
    },
  },
  {
    period: "08/2020 — 06/2024",
    company: "Grendene S/A",
    role: { pt: "Programador → Tech Lead de Soluções", en: "Programmer → Solutions Tech Lead" },
    text: {
      pt: "Quase 4 anos crescendo de Programador de Sistemas a Analista de Desenvolvimento I e II, Tech Lead de Soluções (2023) e Analista de Desenvolvimento Frontend. Sistemas internos com .NET, React, React Native, SQL e Progress 4GL.",
      en: "Almost 4 years growing from Systems Programmer to Developer I and II, Solutions Tech Lead (2023) and Frontend Developer. Internal systems with .NET, React, React Native, SQL and Progress 4GL.",
    },
  },
  {
    period: "2018 — 2020",
    company: { pt: "Iniciação científica · FUNCAP", en: "Undergraduate research · FUNCAP" },
    role: { pt: "Bolsista · Desenvolvedor do HelpTeen", en: "Research fellow · HelpTeen developer" },
    text: {
      pt: "Criou o HelpTeen, app educativo em React Native + Firebase para prevenção da violência contra adolescentes, com chatbot e fórum em tempo real. 1º lugar em Ciências Exatas e da Terra no Encontro de Iniciação Científica da UVA (2019) e dois artigos publicados na Enfermagem em Foco (2020).",
      en: "Built HelpTeen, an educational React Native + Firebase app to prevent violence against teenagers, with a chatbot and a real-time forum. 1st place in Exact and Earth Sciences at UVA's research meeting (2019) and two papers published in Enfermagem em Foco (2020).",
    },
  },
  {
    period: "2016 — 2022",
    company: { pt: "Universidade Estadual Vale do Acaraú", en: "Vale do Acaraú State University (UVA)" },
    role: { pt: "Bacharelado em Ciência da Computação", en: "B.Sc. in Computer Science" },
    text: {
      pt: "Certificado de Mérito Acadêmico pelo maior IRA do curso em 2022.2. Monitor de Lógica de Programação, Estrutura de Dados e Algoritmos. Coautor de artigo no SBIE 2023 sobre pensamento computacional nas escolas.",
      en: "Academic Merit Certificate for the highest GPA in the program in 2022.2. Teaching assistant for Programming Logic, Data Structures and Algorithms. Co-author of a SBIE 2023 paper on computational thinking in schools.",
    },
  },
];

export type Content = {
  profile: Profile;
  projects: Project[];
  skillGroups: SkillGroup[];
  experience: Job[];
};

const raw = { profile, projects, skillGroups, experience } as Raw<Content>;

export function getContent(lang: Lang): Content {
  return resolve<Content>(raw, lang);
}
