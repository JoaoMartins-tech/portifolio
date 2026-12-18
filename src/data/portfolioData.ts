import {
  AboutTab,
  Language,
  ProjectDetail,
  QualificationItem,
  TestimonialItem,
} from "../types";

export const UI_TEXT: Record<
  Language,
  {
    nav: {
      about: string;
      projects: string;
      qualifications: string;
      testimonials: string;
      contact: string;
    };
    heroTag: string;
    heroNameFirst: string;
    heroNameLast: string;
    heroRole: string;
    heroTitle: string;
    heroSub: string;
    heroBtn: string;
    heroBtnSec: string;
    aboutTag: string;
    aboutTitle: string;
    aboutHint: string;
    projectsTag: string;
    projectsTitle: string;
    projectsHint: string;
    qualTag: string;
    qualTitle: string;
    qualHint: string;
    qualTabs: {
      participacoes: string;
      certificados: string;
      voluntariado: string;
      palestras: string;
    };
    testTag: string;
    testTitle: string;
    testHint: string;
    testTabs: { colleague: string; student: string };
    footerTitle: string;
  }
> = {
  pt: {
    nav: {
      about: "Sobre",
      projects: "Projetos",
      qualifications: "Qualificações",
      testimonials: "Recomendações",
      contact: "Contato",
    },
    heroTag: "OLÁ, SEJA BEM-VINDO(A)",
    heroNameFirst: "João",
    heroNameLast: "Martins",
    heroRole: "Desenvolvedor Full Stack e Engenheiro de Dados",
    heroTitle: "Software, IA e Robótica",
    heroSub:
      "Entrego soluções digitais completas, unindo back-end robusto, dados estruturados e automação eficiente para gerar resultados consistentes e escaláveis — do protótipo à produção.",
    heroBtn: "Ver projetos",
    heroBtnSec: "Currículo",
    aboutTag: "Sobre mim",
    aboutTitle: "Como eu trabalho",
    aboutHint: "Escolha uma frente abaixo para ver como ela aparece no meu dia a dia.",
    projectsTag: "Projetos em destaque",
    projectsTitle: "Carrossel e Detalhes",
    projectsHint: "Selecione um projeto abaixo para trocar as informações sem sair da seção.",
    qualTag: "Trajetória",
    qualTitle: "Qualificações",
    qualHint: "Reconhecimentos, formação contínua, oficinas e contribuição com a comunidade.",
    qualTabs: {
      participacoes: "Participações",
      certificados: "Certificados",
      voluntariado: "Voluntariado",
      palestras: "Palestras / Oficinas",
    },
    testTag: "Depoimentos",
    testTitle: "Quem trabalhou comigo",
    testHint: "Feedback de parceiros de projeto e alunos das oficinas.",
    testTabs: { colleague: "Parceiros", student: "Alunos das Oficinas" },
    footerTitle: "Vamos construir algo juntos?",
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      qualifications: "Qualifications",
      testimonials: "Recommendations",
      contact: "Contact",
    },
    heroTag: "HELLO, WELCOME",
    heroNameFirst: "João",
    heroNameLast: "Martins",
    heroRole: "Full Stack Developer eData Engineer",
    heroTitle: "Software, AI e Robotics",
    heroSub:
      "I deliver end-to-end digital solutions, combining robust back-end, structured data, and efficient automation to generate consistent, scalable results — from prototype to production.",
    heroBtn: "View projects",
    heroBtnSec: "Resume",
    aboutTag: "About me",
    aboutTitle: "How I work",
    aboutHint: "Choose an area below to see how it shows up in my day-to-day work.",
    projectsTag: "Featured projects",
    projectsTitle: "Carousel e Detalhes",
    projectsHint: "Select a project below to switch details without leaving the section.",
    qualTag: "Journey",
    qualTitle: "Qualifications",
    qualHint: "Awards, continuous learning, workshops, and community contributions.",
    qualTabs: {
      participacoes: "Events",
      certificados: "Certificates",
      voluntariado: "Volunteering",
      palestras: "Talks / Workshops",
    },
    testTag: "Testimonials",
    testTitle: "Who worked with me",
    testHint: "Feedback from teammates and workshop students.",
    testTabs: { colleague: "Peers", student: "Workshop Students" },
    footerTitle: "Let's build something together?",
  },
  es: {
    nav: {
      about: "Sobre mí",
      projects: "Proyectos",
      qualifications: "Cualificaciones",
      testimonials: "Recomendaciones",
      contact: "Contacto",
    },
    heroTag: "HOLA, BIENVENIDO(A)",
    heroNameFirst: "João",
    heroNameLast: "Martins",
    heroRole: "Desarrollador Full Stack e Ingeniero de Datos",
    heroTitle: "Software, IA e Robótica",
    heroSub:
      "Entrego soluciones digitales completas, uniendo back-end robusto, datos estructurados y automatización eficiente para generar resultados consistentes y escalables — del prototipo a producción.",
    heroBtn: "Ver proyectos",
    heroBtnSec: "Currículum",
    aboutTag: "Sobre mí",
    aboutTitle: "Cómo trabajo",
    aboutHint: "Elige un área abajo para ver cómo aparece en mi día a día.",
    projectsTag: "Proyectos destacados",
    projectsTitle: "Carrusel y Detalles",
    projectsHint: "Selecciona un proyecto para cambiar la información sin salir de la sección.",
    qualTag: "Trayectoria",
    qualTitle: "Cualificaciones",
    qualHint: "Reconocimientos, formación continua, talleres y contribución a la comunidad.",
    qualTabs: {
      participacoes: "Participaciones",
      certificados: "Certificados",
      voluntariado: "Voluntariado",
      palestras: "Charlas / Talleres",
    },
    testTag: "Testimonios",
    testTitle: "Quienes trabajaron conmigo",
    testHint: "Comentarios de compañeros y estudiantes de los talleres.",
    testTabs: { colleague: "Compañeros", student: "Alumnos de Talleres" },
    footerTitle: "¿Construimos algo juntos?",
  },
};

export const ABOUT_TABS: AboutTab[] = [
  {
    id: "fullstack",
    label: "Full Stack",
    title: "Desenvolvimento Full Stack",
    paragraphs: [
      "Sou estudante de Ciência da Computação focado em criar aplicações escaláveis, limpas e bem documentadas. Tenho prática em frontend moderno com React e TypeScript, além de base sólida em backend e arquitetura de sistemas.",
      "Do código ao deploy no GitHub Pages ou Render, busco sempre validar a ideia com um MVP enxuto antes de adicionar complexidade.",
    ],
    tags: ["React", "TypeScript", "Vite", "Java", "Spring", "JUnit 5", "Git/GitHub"],
  },
  {
    id: "ia",
    label: "IA e Agentes",
    title: "Inteligência Artificial Aplicada",
    paragraphs: [
      "Desenvolvo agentes pessoais e fluxos modulares integrando modelos em nuvem (Google Gemini API) com bots, memória estruturada e busca web.",
      "Meu foco atual é unir IA generativa com custo zero de infraestrutura para resolver problemas reais de produtividade e pesquisa científica.",
    ],
    tags: ["Python", "Gemini API", "Telegram Bot API", "RAG", "Render"],
  },
  {
    id: "hardware",
    label: "Automação e IoT",
    title: "Robótica e Hardware Embarcado",
    paragraphs: [
      "No Hope Agrobot, combino Arduino Uno, ESP32-CAM e sensores para criar soluções acessíveis de monitoramento agrícola e navegação autônoma.",
      "Trato hardware com a mesma disciplina de software: separação em módulos, validação prática de sensores e foco em baixo custo.",
    ],
    tags: ["Arduino Uno", "ESP32-CAM", "C++", "L298N", "Sensores Ultrassônicos"],
  },
];

export const PROJECTS: ProjectDetail[] = [
  {
    id: "enna-core",
    status: "Live no Render",
    title: "Enna Core / Farol",
    image: "/enna-core.jpg",
    shortDesc: "Agente pessoal de IA no Telegram com custo zero.",
    fullDesc:
      "Assistente e agente pessoal de IA acessível via Telegram, integrando Google Gemini com memória de curto prazo em JSON, trava de usuário único e arquitetura modular rodando em nuvem no Render.",
    highlights: [
      "Deploy contínuo (Auto-Deploy) vinculado ao GitHub",
      "Servidor de saúde paralelo para verificações HTTP",
      "Evolução em andamento para busca web e RAG dinâmico",
    ],
    tags: ["Python", "Telegram Bot API", "Gemini API", "Render"],
  },
  {
    id: "hope-agrobot",
    status: "Hardware Montado",
    title: "Hope Agrobot",
    image: "/hope-agrobot.jpg",
    shortDesc: "Robô móvel autônomo para monitoramento agrícola.",
    fullDesc:
      "Protótipo físico de baixo custo baseado em Arduino Uno e ESP32-CAM capaz de desviar de obstáculos de forma autônoma e evoluir para coleta de dados ambientais no campo.",
    highlights: [
      "Chassi acrílico montado com 4 motores DC e driver L298N",
      "Modo manual (IR) e autônomo com velocidade proporcional à distância",
      "Próxima etapa: integração de sensores ambientais e câmera Wi-Fi",
    ],
    tags: ["Arduino Uno", "ESP32-CAM", "C++", "IoT"],
  },
  {
    id: "eipc",
    status: "Private Beta / TCC",
    title: "EIPC",
    image: "/eipc.jpg",
    shortDesc: "Ecossistema inteligente de pesquisa científica.",
    fullDesc:
      "Projeto nascido no NASA Space Apps Challenge 2023 e foco do meu TCC/artigo científico. Propõe uma navegação não linear (arbórea) para conectar conhecimento científico, especialistas e projetos.",
    highlights: [
      "Documentação mestre estruturada em 5 pilares",
      "Modelo conceitual de navegação arbórea (MNA)",
      "Escopo protegido como produto em validação",
    ],
    tags: ["Pesquisa", "IA / RAG", "Produto"],
  },
  {
    id: "etrade-tokens",
    status: "Concluído",
    title: "E-Trade Tokens",
    image: "/etrade-tokens.jpg",
    shortDesc: "Sistema Java/Maven com MVC, GoF e TDD.",
    fullDesc:
      "Sistema desenvolvido em Java para gestão e troca de tokens de fidelidade, refatorado com foco em arquitetura limpa, padrões de projeto clássicos e testes unitários automatizados.",
    highlights: [
      "Padrões GoF: Facade, Strategy e Factory Method",
      "100% de cobertura no JaCoCo em model e controller",
      "Zero dependências cíclicas auditadas no JDepend",
    ],
    tags: ["Java", "Maven", "JUnit 5", "MVC", "GoF"],
  },
];

export const QUALIFICATIONS: Record<
  "participacoes" | "certificados" | "voluntariado" | "palestras",
  QualificationItem[]
> = {
  participacoes: [
    {
      title: "NASA Space Apps Challenge — Galactic Problem Solver",
      description:
        "Ferramenta web para estudantes filtrando conteúdos confiáveis e reduzindo risco de desinformação.",
      year: "2023",
    },
    {
      title: "Ideathon — Pitch 2026",
      description:
        "Apresentação de pitch sobre educação digital de qualidade e soluções para ampliar acesso.",
      year: "2026",
    },
  ],
  certificados: [
    {
      title: "NASA — Galactic Problem Solver (2023)",
      description:
        "Certificação focada em arquitetura de sistemas escaláveis na nuvem AWS.",
      year: "2023",
    },
    {
      title: "Senac — Programador Web (240h)",
      description:
        "Formação técnica em desenvolvimento web, cobrindo front-end, back-end e banco de dados.",
      year: "2020",
    },
    {
      title: "Java COMPLETO — POO + Projetos",
      description:
        "Curso avançado de Java com foco em POO e projetos práticos.",
      year: "2022",
    },
    {
      title: "IoT — Dispositivo à nuvem",
      description:
        "Formação prática em IoT, cobrindo sensores, protocolos e integração com nuvem.",
      year: "2024",
    },
  ],
  voluntariado: [
    {
      title: "SBPC — Sociedade Brasileira para o Progresso da Ciência",
      description:
        "Responsável pela área de TI durante evento científico nacional.",
      year: "Desde 2022",
    },
    {
      title: "HackCidadão",
      description:
        "Voluntário em hackathon de impacto social, com organização e suporte técnico.",
      year: "2022",
    },
  ],
  palestras: [
    {
      title: "Workshop FASUP — Ideathon GTI e ADS",
      description:
        "Oficina prática de 3 horas integrando 1º período de GTI e 3º de ADS: lógica, GitHub Pages e LinkedIn.",
      year: "2026",
    },
    {
      title: "Workshop UNINASSAU — Landing Page do Zero ao LinkedIn",
      description:
        "Oficina prática guiando estudantes na criação, publicação e apresentação de portfólio técnico.",
      year: "2026",
    },
  ],
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Trabalhar com João foi inspirador. Ele sempre trouxe soluções criativas e eficientes em projetos de dados e automação, mostrando domínio técnico e visão inovadora. Além disso, tem uma forma clara e envolvente de se comunicar.",
    author: "Franklin Dantas",
    role: "Recomendação Pessoal",
    initials: "FD",
    category: "colleague",
  },
  {
    quote:
      "Espaço reservado para o comentário de um aluno das oficinas da FASUP ou UNINASSAU — você pode colar aqui o feedback real recebido após o workshop.",
    author: "Aluno(a) da Oficina",
    role: "Workshop FASUP / UNINASSAU",
    initials: "AO",
    category: "student",
  },
];