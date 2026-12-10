export const company = {
  name: "BragaCode",
  tagline: "Tecnologia para o seu negócio",
  subtitle: "Soluções digitais para empresas e comércios",
  founder: "Pedro Braga",
  role: "Fundador e desenvolvedor",
  domain: "bragacode.dev",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bragacode.dev",
  email: "contato@bragacode.dev",
  phoneDisplay: "(16) 99623-4322",
  whatsappNumber: "5516996234322",
  location: "Boa Esperança do Sul, SP",
  serviceArea: "Atendimento remoto para todo o Brasil",
  links: {
    github: "https://github.com/pedrobragabes",
    linkedin: "https://www.linkedin.com/in/pedrobragabes",
    personalSite: "https://pedrobragabes.com",
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Olá! Conheci a BragaCode pelo site e gostaria de conversar sobre um projeto.";
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${company.whatsappNumber}?text=${text}`;
}

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
] as const;
