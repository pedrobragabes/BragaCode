export type ProjectGalleryItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
  orientation?: "landscape" | "portrait";
};

export type ProjectTechnicalDetails = {
  overview: string;
  technologies: string[];
  architecture: string[];
  engineeringNotes: string[];
};

export type ProjectCase = {
  slug: string;
  featuredOnHome: boolean;
  kind: "cliente" | "produto-proprio";
  name: string;
  category: string;
  status: string;
  year: string;
  headline: string;
  summary: string;
  whatsappMessage: string;
  contactServiceOption: string;
  coverImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  mobilePreview?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  liveUrl?: string;
  repositoryUrl?: string;
  challenge: string[];
  solution: string[];
  deliverables: string[];
  outcomes: string[];
  gallery: ProjectGalleryItem[];
  technicalDetails: ProjectTechnicalDetails;
  transparencyNote: string;
};

export const projects: ProjectCase[] = [
  {
    slug: "aquaflora",
    featuredOnHome: true,
    kind: "cliente",
    name: "AquaFlora AgroShop",
    category: "Loja virtual e automação de estoque",
    status: "Em operação e evolução",
    year: "2025–2026",
    headline:
      "Loja virtual integrada ao sistema de gestão da empresa, com atualização automática de produtos, preços e estoque",
    summary:
      "Desenvolvimento de uma loja virtual com atualização automatizada de produtos, preços e estoque.",
    whatsappMessage:
      "Olá! Vi o projeto AquaFlora AgroShop no portfólio da BragaCode e gostaria de conversar sobre uma solução semelhante para minha empresa.",
    contactServiceOption: "Loja virtual ou catálogo",
    coverImage: {
      src: "/images/projects/aquaflora-live.webp",
      alt: "Página inicial da loja virtual AquaFlora AgroShop",
      width: 1265,
      height: 712,
    },
    liveUrl: "https://aquafloragroshop.com.br/",
    challenge: [
      "A empresa precisava manter atualizadas as informações de milhares de produtos na loja virtual. O sistema de gestão existente não oferecia uma integração direta com o site, dificultando a automação do processo.",
      "Qualquer alteração de preço ou saldo de estoque exigia conferência manual, aumentando o trabalho diário da equipe e o risco de divergência entre a loja física e a loja online.",
    ],
    solution: [
      "Desenvolvi um sistema de integração personalizado capaz de aproveitar os dados exportados pelo programa de gestão da empresa e atualizar automaticamente produtos, preços e estoque na loja virtual.",
      "Dessa forma, a empresa conseguiu continuar usando o sistema de gestão que a equipe já conhecia, sem precisar trocar de programa nem interromper a operação.",
    ],
    deliverables: [
      "Loja virtual com catálogo organizado por departamentos",
      "Integração personalizada com o sistema de gestão da empresa",
      "Sincronização automática de produtos, preços e estoque",
      "Ferramentas de apoio para gerenciamento do catálogo",
    ],
    outcomes: [
      "Continuidade no uso do ERP atual, sem migração nem interrupção da rotina",
      "Menos retrabalho manual na manutenção diária de produtos e preços",
      "Mais consistência entre o estoque interno e o catálogo exibido aos clientes",
      "Evolução contínua da loja sem interromper as vendas em andamento",
    ],
    gallery: [
      {
        src: "/images/projects/aquaflora-live.webp",
        alt: "Página inicial da loja online AquaFlora AgroShop",
        title: "Loja virtual em operação",
        caption:
          "Vitrine pública organizada por departamentos de pets, pesca e campo.",
        width: 1265,
        height: 712,
        orientation: "landscape",
      },
    ],
    technicalDetails: {
      overview:
        "Sistema de integração (middleware) em Python empacotado com Docker para processar dados exportados pelo ERP da empresa e sincronizar catálogo, preços e estoque com o WooCommerce via REST API.",
      technologies: [
        "Python",
        "Docker",
        "WooCommerce",
        "REST API",
        "Node.js",
        "Linux",
      ],
      architecture: [
        "Leitura e validação periódica dos dados exportados pelo sistema de gestão",
        "Tratamento de catálogo, preços, saldos e associação de mídia antes do envio",
        "Comunicação autenticada com o WooCommerce via REST API com registros de log",
        "Aplicações internas de apoio em Node.js e infraestrutura isolada em contêineres Docker",
      ],
      engineeringNotes: [
        "A estratégia de processar os dados exportados permitiu automatizar a operação sem dependência de API nativa do ERP legado.",
        "Credenciais, estrutura interna do ERP e dados financeiros permanecem isolados e privados.",
      ],
    },
    transparencyNote:
      "Captura da interface pública da loja. Informações internas do sistema de gestão e dados financeiros permanecem privados.",
  },
  {
    slug: "promogames",
    featuredOnHome: true,
    kind: "cliente",
    name: "PromoGames",
    category: "Portal de notícias e conteúdo",
    status: "Em operação",
    year: "2026",
    headline:
      "Nova experiência de navegação para o portal, mantendo o painel de publicação utilizado pela redação",
    summary:
      "Modernização de um portal de notícias sobre videogames, com página dedicada a grupos e canais de ofertas e uma nova experiência de navegação.",
    whatsappMessage:
      "Olá! Vi o projeto PromoGames no portfólio da BragaCode e gostaria de conversar sobre a modernização de um site ou portal para minha empresa.",
    contactServiceOption: "Site profissional",
    coverImage: {
      src: "/images/projects/promogames-grupos-desktop.png",
      alt: "Página inicial de grupos e canais do portal PromoGames",
      width: 1440,
      height: 810,
    },
    mobilePreview: {
      src: "/images/projects/promogames-noticias-mobile.png",
      alt: "Versão para celular da área de notícias do PromoGames",
      width: 390,
      height: 844,
    },
    liveUrl: "https://promogamesbr.com/",
    challenge: [
      "Modernizar o visual, a organização e o desempenho do portal para os leitores sem exigir que a equipe editorial abandonasse o painel de publicação que já conhecia.",
      "A atualização precisava preservar matérias antigas, endereços das páginas, imagens e o posicionamento do portal nas buscas.",
    ],
    solution: [
      "Desenvolvimento de uma nova interface para o portal conectada diretamente ao painel de publicação existente.",
      "Assim, os redatores continuam escrevendo e publicando notícias normalmente no mesmo painel de sempre, enquanto os visitantes navegam pela nova versão do site no celular e no computador.",
    ],
    deliverables: [
      "Nova interface para o portal",
      "Página inicial dedicada aos grupos e canais de ofertas",
      "Experiência adaptada para celulares e computadores",
      "Integração com o painel de publicação existente",
      "Organização de notícias, análises, categorias e destaques",
      "Estrutura para otimização de desempenho e visibilidade nas buscas",
    ],
    outcomes: [
      "Acervo preservado e rotina da redação mantida sem migração de ferramenta",
      "Leitura mais fluida e organizada no celular e no computador",
      "Atualização automática das páginas públicas conforme novas matérias são publicadas",
      "Acesso direto aos grupos de ofertas no WhatsApp e Telegram desde a página inicial",
    ],
    gallery: [
      {
        src: "/images/projects/promogames-grupos-desktop.png",
        alt: "Página inicial de grupos e canais do PromoGames no computador",
        title: "Home de grupos e canais (Computador)",
        caption:
          "Página principal destacando os grupos e canais de ofertas no WhatsApp e Telegram.",
        width: 1440,
        height: 810,
        orientation: "landscape",
      },
      {
        src: "/images/projects/promogames-grupos-mobile.png",
        alt: "Página inicial de grupos e canais do PromoGames no celular",
        title: "Home de grupos e canais (Celular)",
        caption:
          "Acesso rápido aos grupos de ofertas com botões diretos adaptados para telas menores.",
        width: 390,
        height: 844,
        orientation: "portrait",
      },
      {
        src: "/images/projects/promogames-noticias-desktop.png",
        alt: "Home de notícias do PromoGames no computador",
        title: "Home de notícias (Computador)",
        caption:
          "Área editorial com menu por plataformas, carrossel de destaques e últimas notícias.",
        width: 1440,
        height: 810,
        orientation: "landscape",
      },
      {
        src: "/images/projects/promogames-noticias-mobile.png",
        alt: "Home de notícias do PromoGames no celular",
        title: "Home de notícias (Celular)",
        caption:
          "Navegação editorial pensada para leitura rápida das novidades pelo celular.",
        width: 390,
        height: 844,
        orientation: "portrait",
      },
      {
        src: "/images/projects/promogames-gta6-desktop.png",
        alt: "Matéria Grand Theft Auto VI – Review no PromoGames no computador",
        title: "Matéria: Grand Theft Auto VI – Review (Computador)",
        caption:
          "Página de leitura de análise com tags por plataforma, autoria, tempo de leitura e imagem de destaque.",
        width: 1440,
        height: 900,
        orientation: "landscape",
      },
      {
        src: "/images/projects/promogames-gta6-mobile.png",
        alt: "Matéria Grand Theft Auto VI – Review no PromoGames no celular",
        title: "Matéria: Grand Theft Auto VI – Review (Celular)",
        caption:
          "Versão mobile da matéria com tipografia confortável e carregamento leve.",
        width: 390,
        height: 844,
        orientation: "portrait",
      },
    ],
    technicalDetails: {
      overview:
        "Frontend desacoplado construído com Next.js (App Router), React, TypeScript e Tailwind CSS consumindo o WordPress como CMS Headless via WordPress REST API.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "WordPress Headless",
        "REST API",
        "Webhooks",
      ],
      architecture: [
        "Separação completa entre a camada pública (Next.js) e o painel editorial (WordPress)",
        "Renderização no servidor com cache e revalidação automática disparada por webhooks assinados",
        "Preservação de permalinks legados, canonical, Open Graph, JSON-LD e sitemap",
        "Fluxo de preview editorial e suporte a tema claro/escuro",
      ],
      engineeringNotes: [
        "A arquitetura headless permite evoluir design e performance da camada pública com independência total do tema do WordPress.",
        "Capturas feitas diretamente da versão em produção em promogamesbr.com.",
      ],
    },
    transparencyNote:
      "Capturas reais do site público em operação em promogamesbr.com.",
  },
  {
    slug: "joysticknights",
    featuredOnHome: false,
    kind: "produto-proprio",
    name: "JoysticKnights",
    category: "Portal de notícias · Produto próprio",
    status: "Em operação",
    year: "2020–2026",
    headline:
      "Portal próprio de notícias e análises de videogames mantido em operação desde 2020",
    summary:
      "Produto próprio desenvolvido e mantido desde 2020, com nova interface pública conectada a um painel independente de publicação.",
    whatsappMessage:
      "Olá! Vi o projeto JoysticKnights no portfólio da BragaCode e gostaria de conversar sobre um portal ou site semelhante.",
    contactServiceOption: "Site profissional",
    coverImage: {
      src: "/images/projects/joysticknights-live.webp",
      alt: "Portal JoysticKnights com menu lateral e seleção de notícias sobre games",
      width: 1265,
      height: 712,
    },
    liveUrl: "https://joysticknights.com.br/",
    repositoryUrl: "https://github.com/pedrobragabes/JoysticKnights",
    challenge: [
      "Modernizar o visual e a velocidade de leitura de um portal próprio mantido desde 2020, preservando a praticidade na publicação de notícias e análises.",
    ],
    solution: [
      "Criação de uma nova interface pública conectada ao CMS independente, reorganizando o acervo por plataformas e categorias editoriais.",
    ],
    deliverables: [
      "Interface pública dedicada para notícias e análises",
      "Navegação organizada por plataformas e categorias",
      "Integração com painel independente de publicação",
      "Manutenção e evolução contínua do projeto",
    ],
    outcomes: [
      "Operação contínua no ar desde 2020",
      "Publicação ágil sem acoplar o layout ao painel editorial",
      "Base real para validar melhorias de leitura, estrutura e desempenho",
    ],
    gallery: [
      {
        src: "/images/projects/joysticknights-live.webp",
        alt: "Interface pública do portal JoysticKnights com menu lateral e destaques",
        title: "Página inicial em operação",
        caption:
          "Portal público com navegação lateral por plataformas e seleção de destaques.",
        width: 1265,
        height: 712,
        orientation: "landscape",
      },
    ],
    technicalDetails: {
      overview:
        "Projeto próprio de Pedro Braga construído com Next.js, React, TypeScript e Tailwind CSS, utilizando WordPress desacoplado como CMS.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "WordPress Headless",
      ],
      architecture: [
        "Camada pública em Next.js com separação clara de responsabilidades em relação ao CMS",
        "Organização de conteúdo por categorias editoriais e plataformas de jogos",
        "Código-fonte público disponível para consulta técnica no GitHub",
      ],
      engineeringNotes: [
        "Produto próprio desenvolvido e operado continuamente como laboratório real de publicação e engenharia editorial.",
      ],
    },
    transparencyNote:
      "Produto próprio desenvolvido e mantido por Pedro Braga (não é um contrato de cliente externo). Captura da interface pública em operação.",
  },
];

export const featuredProjects = projects.filter((p) => p.featuredOnHome);
export const clientProjects = projects.filter((p) => p.kind === "cliente");
export const ownProducts = projects.filter((p) => p.kind === "produto-proprio");

export function getProjectBySlug(slug: string): ProjectCase | undefined {
  return projects.find((project) => project.slug === slug);
}
