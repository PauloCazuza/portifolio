// Todo o conteúdo do portfólio fica aqui. Edite este arquivo para atualizar o site.

export const profile = {
  name: "Paulo Roberto Lopes",
  shortName: "Paulo Roberto",
  role: "Desenvolvedor Mobile · Full Stack",
  location: "Ceará, Brasil",
  headline: "Apps que vão do protótipo à loja — e a arquitetura que segura eles em produção.",
  summary:
    "Desenvolvedor focado em mobile, com experiência de ponta a ponta: do app React Native publicado na App Store e no Google Play até as APIs em Node.js e .NET, bancos relacionais e NoSQL e a arquitetura (microsserviços ou monolito) por trás de tudo.",
  links: {
    github: "https://github.com/PauloCazuza",
    linkedin: "https://br.linkedin.com/in/paulo-roberto-lopes-402b181a2",
    email: "prlopes_@hotmail.com",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/8901576587433440",
  },
};

export type Store = { ios?: string; android?: string };

export type PublicApp = {
  kind: "public";
  id: string;
  name: string;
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

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const projects: Project[] = [
  {
    kind: "public",
    id: "mobsol",
    name: "MobSol Sobral",
    tagline: "Mobilidade urbana em tempo quase real",
    description:
      "App de mobilidade urbana de Sobral-CE: mapa com paradas próximas, posição dos ônibus em tempo quase real, planejamento de trajeto e horários das linhas.",
    icon: "/apps/mobsol.jpg",
    accent: "#3DDC97",
    category: "Mobilidade",
    features: ["Mapa interativo", "Veículos ao vivo", "Planejador de rotas", "Push"],
    rating: 4,
    stores: {
      ios: "https://apps.apple.com/br/app/mobsol-sobral/id6758208453",
      android: play("com.cotec.MobSol"),
    },
  },
  {
    kind: "private",
    id: "priv-industrial",
    name: "Plataforma industrial",
    tagline: "Sistemas internos de grande porte",
    description:
      "Soluções corporativas para operação industrial: integrações entre ERP, apps de chão de fábrica e APIs de alto volume. Código e telas protegidos por contrato.",
    accent: "#8B7CFF",
    category: "Enterprise",
    stack: [".NET", "ASP.NET", "SQL Server", "Progress 4GL"],
  },
  {
    kind: "public",
    id: "adopet",
    name: "Adopet Sobral",
    tagline: "Adoção responsável de pets",
    description:
      "App oficial para adoção de pets do abrigo municipal: catálogo com fotos, favoritos, fila de espera em tempo real, acompanhamento do pedido e avisos de campanhas.",
    icon: "/apps/sobralpet.jpg",
    accent: "#FFB547",
    category: "Social",
    features: ["Fila em tempo real", "Favoritos", "Agendamento", "Campanhas"],
    rating: 5,
    stores: {
      ios: "https://apps.apple.com/br/app/adopet-sobral/id6807987180",
      android: play("com.cotec.sobralpet"),
    },
  },
  {
    kind: "private",
    id: "priv-microservices",
    name: "Backend em microsserviços",
    tagline: "Serviços independentes e escaláveis",
    description:
      "Arquitetura distribuída com serviços desacoplados, mensageria e bancos por contexto. Detalhes de negócio sob NDA — posso explicar as decisões técnicas em conversa.",
    accent: "#4FC3FF",
    category: "Arquitetura",
    stack: ["Node.js", "PostgreSQL", "MongoDB", "Docker"],
  },
  {
    kind: "public",
    id: "ciptea",
    name: "CIP-TEA Digital",
    tagline: "Carteirinha digital com login gov.br",
    description:
      "Carteirinha digital para pessoas com TEA: login gov.br, dependentes, notificações, exportação em PDF e contatos dos CRAS de Sobral.",
    icon: "/apps/ciptea.jpg",
    accent: "#5AA9FF",
    category: "Cidadania",
    features: ["Login gov.br", "PDF", "Dependentes", "Notificações"],
    rating: 5,
    stores: {
      ios: "https://apps.apple.com/br/app/cip-tea-digital-sobral/id6758206278",
      android: play("com.cotec.ciptea"),
    },
  },
  {
    kind: "private",
    id: "priv-monolith",
    name: "Monolito modular",
    tagline: "Quando simples é a escolha certa",
    description:
      "Sistemas monolíticos bem organizados em módulos, com deploy simples e evolução segura. Projetos privados de clientes, sem possibilidade de exibição.",
    accent: "#FF6B9A",
    category: "Arquitetura",
    stack: ["ASP.NET Core", "SQL Server", "React"],
  },
  {
    kind: "public",
    id: "cipfibro",
    name: "CIP-FIBRO Digital",
    tagline: "Benefícios no bolso, mesmo offline",
    description:
      "Versão digital da carteirinha CIP-FIBRO: acesso via gov.br, dependentes, notificações, FAQ dos CRAS, exportação em PDF e uso offline.",
    icon: "/apps/cipfibro.jpg",
    accent: "#B77CFF",
    category: "Cidadania",
    features: ["Offline-first", "Login gov.br", "PDF", "Sincronização"],
    rating: 5,
    stores: {
      ios: "https://apps.apple.com/br/app/cip-fibro-digital-sobral/id6780520242",
      android: play("com.cotec.cipfibro"),
    },
  },
  {
    kind: "private",
    id: "priv-realtime",
    name: "Apps em tempo real",
    tagline: "Chat, fórum e sincronização ao vivo",
    description:
      "Apps com dados em tempo real, autenticação e notificações usando Firebase. Parte deles foi feita para clientes e não pode ser mostrada.",
    accent: "#FFD84D",
    category: "Mobile",
    stack: ["React Native", "Firebase", "Expo"],
  },
  {
    kind: "public",
    id: "iptu",
    name: "IPTU Sobral",
    tagline: "Imposto resolvido pelo celular",
    description:
      "Consulta de imóveis, emissão de DAMs e acompanhamento de pagamentos do IPTU de Sobral, direto no celular.",
    icon: "/apps/iptusobral.jpg",
    accent: "#2FD4C4",
    category: "Finanças",
    features: ["Consulta de imóveis", "Emissão de DAM", "Pagamentos"],
    rating: 5,
    stores: {
      ios: "https://apps.apple.com/br/app/iptu-sobral/id6761263497",
      android: play("com.cotec.IPTUSobral"),
    },
  },
];

export const skillGroups = [
  {
    title: "Mobile",
    icon: "📱",
    items: ["React Native", "Expo", "iOS & Android", "Publicação nas lojas", "Push notifications", "Offline-first"],
  },
  {
    title: "Back-end",
    icon: "⚙️",
    items: ["Node.js", "NestJS", ".NET", "ASP.NET Core", "APIs REST", "Progress 4GL"],
  },
  {
    title: "Dados",
    icon: "🗄️",
    items: ["SQL Server", "PostgreSQL", "MongoDB", "Firebase / Firestore"],
  },
  {
    title: "Arquitetura",
    icon: "🧩",
    items: ["Microsserviços", "Monolito modular", "Mensageria", "Clean Architecture", "Design Patterns"],
  },
  {
    title: "Front-end",
    icon: "🖥️",
    items: ["React", "Next.js", "TypeScript"],
  },
  {
    title: "Liderança",
    icon: "🧭",
    items: ["Tech Lead", "Code review", "Mentoria", "Definição de arquitetura"],
  },
];

export const experience = [
  {
    period: "Atual",
    company: "Prefeitura de Sobral",
    role: "Desenvolvedor Mobile",
    text: "Desenvolvimento e publicação dos apps oficiais do município na App Store e no Google Play: MobSol, Adopet, CIP-TEA, CIP-FIBRO e IPTU Sobral.",
  },
  {
    period: "06/2024 — 03/2025",
    company: "Certsys",
    role: "Desenvolvedor Pleno",
    text: "Desenvolvimento de software para clientes da consultoria. Projetos confidenciais.",
  },
  {
    period: "08/2020 — 06/2024",
    company: "Grendene S/A",
    role: "Programador → Tech Lead de Soluções",
    text: "Quase 4 anos crescendo de Programador de Sistemas a Analista de Desenvolvimento I e II, Tech Lead de Soluções (2023) e Analista de Desenvolvimento Frontend. Sistemas internos com .NET, React, React Native, SQL e Progress 4GL.",
  },
  {
    period: "2018 — 2020",
    company: "Iniciação científica · FUNCAP",
    role: "Bolsista · Desenvolvedor do HelpTeen",
    text: "Criou o HelpTeen, app educativo em React Native + Firebase para prevenção da violência contra adolescentes, com chatbot e fórum em tempo real. 1º lugar em Ciências Exatas e da Terra no Encontro de Iniciação Científica da UVA (2019) e dois artigos publicados na Enfermagem em Foco (2020).",
  },
  {
    period: "2016 — 2022",
    company: "Universidade Estadual Vale do Acaraú",
    role: "Bacharelado em Ciência da Computação",
    text: "Certificado de Mérito Acadêmico pelo maior IRA do curso em 2022.2. Monitor de Lógica de Programação, Estrutura de Dados e Algoritmos. Coautor de artigo no SBIE 2023 sobre pensamento computacional nas escolas.",
  },
];
