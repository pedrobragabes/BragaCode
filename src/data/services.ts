export type ServiceIconKey = "site" | "store" | "system" | "automation";

export type ServiceItem = {
  slug: string;
  number: string;
  icon: ServiceIconKey;
  title: string;
  contactOption: string;
  heroCaption: string;
  summary: string;
  deliverables: string[];
  whatsappMessage: string;
};

export const services: ServiceItem[] = [
  {
    slug: "sites-profissionais",
    number: "01",
    icon: "site",
    title: "Sites profissionais",
    contactOption: "Site profissional",
    heroCaption: "Sites institucionais e portais.",
    summary:
      "Sites para apresentar sua empresa, serviços e canais de contato com clareza no celular e no computador.",
    deliverables: [
      "Visual alinhado à identidade da sua marca",
      "Leitura confortável e carregamento rápido no celular e no computador",
      "Estrutura preparada para buscas no Google",
      "Acesso direto ao WhatsApp e ao formulário de orçamento",
    ],
    whatsappMessage:
      "Olá! Conheci a BragaCode pelo site e gostaria de conversar sobre a criação de um site profissional para minha empresa.",
  },
  {
    slug: "lojas-virtuais",
    number: "02",
    icon: "store",
    title: "Lojas virtuais e catálogos",
    contactOption: "Loja virtual ou catálogo",
    heroCaption: "Produtos, vendas e estoque.",
    summary:
      "Lojas virtuais e catálogos digitais com apresentação de produtos, pagamentos, pedidos e integração com estoque.",
    deliverables: [
      "Loja virtual completa ou catálogo digital com pedidos pelo WhatsApp",
      "Meios de pagamento, cálculo de frete e acompanhamento de pedidos",
      "Integração com o controle de estoque e preços da empresa",
      "Manutenção e evolução de lojas virtuais já em funcionamento",
    ],
    whatsappMessage:
      "Olá! Gostaria de desenvolver uma loja virtual ou catálogo digital para meu negócio.",
  },
  {
    slug: "sistemas-e-integracoes",
    number: "03",
    icon: "system",
    title: "Sistemas e integrações",
    contactOption: "Sistema ou integração",
    heroCaption: "Controle, gestão e relatórios.",
    summary:
      "Ferramentas personalizadas para controle, organização, gestão, relatórios e comunicação entre sistemas existentes.",
    deliverables: [
      "Painéis de controle, cadastros, consultas e relatórios sob medida",
      "Comunicação automática entre sistema de gestão, loja virtual e planilhas",
      "Atualização automática de dados sem exigir a troca do programa atual",
      "Acesso seguro pelo computador ou celular conforme a rotina da equipe",
    ],
    whatsappMessage:
      "Olá! Conheci a BragaCode pelo site e gostaria de conversar sobre o desenvolvimento de um sistema para minha empresa.",
  },
  {
    slug: "automacoes-e-whatsapp",
    number: "04",
    icon: "automation",
    title: "Automações e WhatsApp",
    contactOption: "Automação ou WhatsApp",
    heroCaption: "Atendimento e tarefas automáticas.",
    summary:
      "Atendimento automatizado, organização de pedidos, integração entre ferramentas e redução de tarefas repetitivas.",
    deliverables: [
      "Respostas rápidas para dúvidas frequentes e triagem inicial pelo WhatsApp",
      "Organização automática de pedidos, orçamentos e encaminhamento à equipe",
      "Integração entre atendimento, catálogo de produtos e sistemas internos",
      "Automação de rotinas operacionais repetitivas",
    ],
    whatsappMessage:
      "Olá! Conheci a BragaCode pelo site e gostaria de conversar sobre automações e atendimento pelo WhatsApp para minha empresa.",
  },
];
