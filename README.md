# BragaCode

[![CI](https://github.com/pedrobragabes/BragaCode/actions/workflows/ci.yml/badge.svg)](https://github.com/pedrobragabes/BragaCode/actions/workflows/ci.yml)

Site comercial oficial da **BragaCode** (`bragacode.dev`), empresa de desenvolvimento de software fundada por Pedro Braga em Boa Esperança do Sul, SP.

## Stack

- **Next.js 16** (App Router + Route Handler)
- **React 19** + **TypeScript** estrito
- **Tailwind CSS v4** com fontes locais (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)
- **Motion** para transições e animações reversíveis respeitando `prefers-reduced-motion`
- **Zod 4** + **Resend** (+ **Cloudflare Turnstile** opcional) para validação e entrega do formulário de contato
- **SEO completo**: Open Graph (`public/og.png`), Twitter Card, canonical por rota, `sitemap.xml`, `robots.txt`, `manifest.webmanifest` e JSON-LD (`Organization`, `ProfessionalService`, `Person`, `CreativeWork`, `BreadcrumbList`)
- **Analytics opcional** (Plausible ou Google Analytics) — nenhum script externo é carregado sem configuração explícita

## Requisitos

- Node.js 22 ou superior
- npm 10 ou superior

## Rodando localmente

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Acesse `http://localhost:3000`.

## Scripts

```bash
npm run dev        # servidor de desenvolvimento
npm run build      # build de produção
npm run start      # servidor de produção
npm run typecheck  # validação TypeScript estrita
npm run lint       # ESLint (flat config Next.js 16)
npm test           # smoke tests de rotas, SEO e API de contato
```

## Configurando o formulário de contato (Resend)

O endpoint `POST /api/contact` valida os dados com Zod, exige consentimento LGPD, aplica limite de payload, bloqueio `cross-site`, honeypot, tempo mínimo de preenchimento, rate limit em memória com limite de entradas e verificação opcional do Cloudflare Turnstile.

1. Crie uma conta em [resend.com](https://resend.com) e verifique o domínio `bragacode.dev` no DNS da Hostinger.
2. Gere uma API Key e configure as variáveis de ambiente na hospedagem:
   ```env
   NEXT_PUBLIC_SITE_URL=https://bragacode.dev
   RESEND_API_KEY=re_...
   CONTACT_FROM_EMAIL="BragaCode <contato@bragacode.dev>"
   CONTACT_TO_EMAILS="contato@bragacode.dev,pedrobraga855@gmail.com"
   ```
3. Opcionalmente, adicione `NEXT_PUBLIC_TURNSTILE_SITE_KEY` e `TURNSTILE_SECRET_KEY` (sempre em par) para ativar o desafio antispam do Cloudflare Turnstile.
4. Enquanto `RESEND_API_KEY` não estiver preenchida, o endpoint responde `503` sem simular sucesso e libera um botão para enviar a mesma mensagem pronta pelo WhatsApp.

## Publicação

### Hostinger (Node.js / Next.js)

1. Conecte o repositório `pedrobragabes/BragaCode` (branch `main`) no painel **Websites → Add Website → Node.js Web App** (ou na aplicação Node.js já criada para `bragacode.dev`).
2. Defina Node.js 22+, comando de build `npm run build` e comando de início `npm run start`.
3. Cadastre as variáveis de ambiente acima (`.env.example`) no painel da Hostinger — nunca versione `.env.local`.
4. Conclua o deploy e valide `https://bragacode.dev`, `/sitemap.xml`, `/robots.txt`, `/og.png` e um envio real em `/contato`.

### Vercel (alternativa)

Importe `pedrobragabes/BragaCode`, preencha as mesmas variáveis de ambiente e aponte o DNS de `bragacode.dev` para a Vercel.

## Decisões de escopo

- Site focado em **português (PT-BR)** e **tema escuro** consistente com a identidade visual oficial da BragaCode 2.0.
- Páginas institucionais e legais incluídas: `/`, `/servicos`, `/projetos`, `/projetos/[slug]`, `/sobre`, `/contato`, `/politica-de-privacidade` e `/termos-de-uso`.
- Métricas quantitativas e autorizações pendentes permanecem registradas apenas para controle interno em [docs/metricas-pendentes.md](docs/metricas-pendentes.md) e não são publicadas sem fonte verificada.
