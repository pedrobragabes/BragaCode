import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import { Analytics } from "@/components/analytics/Analytics";
import { ScrollProgressBar } from "@/components/motion/Reveal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { company } from "@/data/company";
import { DEFAULT_OG_IMAGE, getOrganizationJsonLd, getSiteUrl } from "@/lib/seo";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} — ${company.tagline}`,
    template: `%s · ${company.name}`,
  },
  description:
    "Sites profissionais, lojas virtuais, sistemas para empresas e automação pelo WhatsApp. Por Pedro Braga.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${siteUrl}/`,
    siteName: company.name,
    title: `${company.name} — ${company.tagline}`,
    description:
      "Sites profissionais, lojas virtuais, sistemas para empresas e automação pelo WhatsApp.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} — ${company.tagline}`,
    description:
      "Sites profissionais, lojas virtuais, sistemas para empresas e automação pelo WhatsApp.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="min-h-screen flex flex-col bg-[#07090d] text-[#f5f7fa] antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#07090d] focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          Pular para o conteúdo principal
        </a>
        <JsonLd data={getOrganizationJsonLd()} />
        <ScrollProgressBar />
        <Navbar />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
