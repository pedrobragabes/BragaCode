import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import net from "node:net";
import path from "node:path";
import { after, before, describe, it } from "node:test";

const ROOT = process.cwd();
const NEXT_BIN = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");

let serverProcess;
let baseUrl = "";

function findFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const address = srv.address();
      if (!address || typeof address === "string") {
        reject(new Error("Could not allocate port"));
        return;
      }
      const { port } = address;
      srv.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, timeoutMs = 20_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${url}/robots.txt`);
      if (res.ok) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for production server at ${url}`);
}

describe("BragaCode production smoke and API tests", () => {
  before(async () => {
    const port = await findFreePort();
    baseUrl = `http://127.0.0.1:${port}`;

    const env = {
      ...process.env,
      NODE_ENV: "production",
      NEXT_PUBLIC_SITE_URL: "https://bragacode.dev",
      RESEND_API_KEY: "",
      TURNSTILE_SECRET_KEY: "",
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: "",
    };

    serverProcess = spawn(
      process.execPath,
      [NEXT_BIN, "start", "-H", "127.0.0.1", "-p", String(port)],
      { cwd: ROOT, env, stdio: "pipe" },
    );

    let stderr = "";
    serverProcess.stderr?.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    try {
      await waitForServer(baseUrl);
    } catch (error) {
      throw new Error(`${error.message}\nServer stderr:\n${stderr}`);
    }
  });

  after(() => {
    if (serverProcess && !serverProcess.killed) {
      serverProcess.kill();
    }
  });

  const expectedRoutes = [
    ["/", "Tecnologia para o seu negócio"],
    ["/servicos", "Serviços"],
    ["/projetos", "Projetos"],
    ["/projetos/aquaflora", "AquaFlora AgroShop"],
    ["/projetos/promogames", "PromoGames"],
    ["/projetos/joysticknights", "JoysticKnights"],
    ["/sobre", "Pedro Braga"],
    ["/contato", "Contato"],
    ["/politica-de-privacidade", "Política de Privacidade"],
    ["/termos-de-uso", "Termos de Uso"],
  ];

  for (const [route, expectedText] of expectedRoutes) {
    it(`renders ${route} with HTTP 200 and expected content`, async () => {
      const res = await fetch(`${baseUrl}${route}`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.match(html, /<html[^>]*lang="pt-BR"/i);
      assert.ok(
        html.includes(expectedText),
        `Expected "${expectedText}" in ${route}`,
      );
      assert.equal(res.headers.get("x-content-type-options"), "nosniff");
      assert.equal(res.headers.get("x-frame-options"), "SAMEORIGIN");
    });
  }

  it("includes Open Graph, Twitter Card, canonical, and JSON-LD on Home", async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const html = await res.text();

    assert.match(html, /property="og:image"[^>]*content="https:\/\/bragacode\.dev\/og\.png"/);
    assert.match(html, /name="twitter:card"[^>]*content="summary_large_image"/);
    assert.match(html, /rel="canonical"[^>]*href="https:\/\/bragacode\.dev"/);
    assert.ok(html.includes('"@type":"Organization"'));
    assert.ok(html.includes('"@type":"ProfessionalService"'));
    assert.ok(html.includes('"@type":"Person"'));
  });

  it("includes CreativeWork and BreadcrumbList JSON-LD on project pages", async () => {
    const res = await fetch(`${baseUrl}/projetos/promogames`);
    assert.equal(res.status, 200);
    const html = await res.text();

    assert.ok(html.includes('"@type":"CreativeWork"'));
    assert.ok(html.includes('"@type":"BreadcrumbList"'));
    assert.match(html, /property="og:image"[^>]*promogames-grupos-desktop\.png/);
  });

  it("returns 404 with clear recovery link for unknown routes", async () => {
    const res = await fetch(`${baseUrl}/rota-inexistente-validacao`);
    assert.equal(res.status, 404);
    const html = await res.text();
    assert.ok(html.includes("Página não encontrada"));
    assert.ok(html.includes("Voltar ao início"));
  });

  it("serves robots.txt, sitemap.xml, manifest.webmanifest, OG image, and icons", async () => {
    const robots = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(robots.status, 200);
    const robotsText = await robots.text();
    assert.match(robotsText, /Disallow: \/api\//);
    assert.match(robotsText, /sitemap\.xml/);

    const sitemap = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemap.status, 200);
    const sitemapText = await sitemap.text();
    for (const pathSegment of [
      "/servicos",
      "/projetos",
      "/projetos/aquaflora",
      "/projetos/promogames",
      "/projetos/joysticknights",
      "/sobre",
      "/contato",
      "/politica-de-privacidade",
      "/termos-de-uso",
    ]) {
      assert.ok(
        sitemapText.includes(pathSegment),
        `Expected ${pathSegment} in sitemap.xml`,
      );
    }

    const manifest = await fetch(`${baseUrl}/manifest.webmanifest`);
    assert.equal(manifest.status, 200);
    const manifestJson = await manifest.json();
    assert.equal(manifestJson.short_name, "BragaCode");
    assert.ok(Array.isArray(manifestJson.icons) && manifestJson.icons.length >= 2);

    for (const asset of [
      "/og.png",
      "/icon.png",
      "/apple-icon.png",
      "/icon-192.png",
      "/icon-512.png",
    ]) {
      const res = await fetch(`${baseUrl}${asset}`);
      assert.equal(res.status, 200, `Expected 200 for ${asset}`);
      assert.match(res.headers.get("content-type") || "", /image\/png/);
      const buf = await res.arrayBuffer();
      assert.ok(buf.byteLength > 1000, `Expected non-empty PNG for ${asset}`);
    }
  });

  it("blocks cross-site POST /api/contact with 403", async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "sec-fetch-site": "cross-site",
        "x-forwarded-for": "198.51.100.1",
      },
      body: JSON.stringify({}),
    });
    assert.equal(res.status, 403);
  });

  it("validates required fields and LGPD consent on POST /api/contact", async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.2",
      },
      body: JSON.stringify({
        name: "A",
        email: "invalido",
        service: "Site profissional",
        message: "curta",
        consent: false,
        startedAt: Date.now() - 5_000,
      }),
    });
    assert.equal(res.status, 400);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.ok(data.fieldErrors.name);
    assert.ok(data.fieldErrors.email);
    assert.ok(data.fieldErrors.message);
    assert.ok(data.fieldErrors.consent);
  });

  it("rejects oversized payload with 413", async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.3",
      },
      body: JSON.stringify({ padding: "x".repeat(20_000) }),
    });
    assert.equal(res.status, 413);
  });

  it("silently discards honeypot submissions without sending email", async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.4",
      },
      body: JSON.stringify({
        name: "Bot",
        email: "bot@example.com",
        service: "Site profissional",
        message: "Mensagem automatizada de teste.",
        consent: true,
        website: "https://spam.example",
        startedAt: Date.now() - 5_000,
      }),
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);
  });

  it("rejects too-fast submissions with 400", async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.5",
      },
      body: JSON.stringify({
        name: "Maria Silva",
        email: "maria@empresa.com.br",
        service: "Site profissional",
        message: "Preciso de um site institucional para minha empresa.",
        consent: true,
        startedAt: Date.now(),
      }),
    });
    assert.equal(res.status, 400);
  });

  it("returns honest 503 unconfigured when RESEND_API_KEY is absent", async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.6",
      },
      body: JSON.stringify({
        name: "Maria Silva",
        email: "maria@empresa.com.br",
        whatsapp: "(16) 99999-9999",
        service: "Site profissional",
        message: "Preciso de um site institucional moderno para nossa empresa.",
        consent: true,
        startedAt: Date.now() - 5_000,
      }),
    });
    assert.equal(res.status, 503);
    assert.equal(res.headers.get("cache-control"), "no-store");
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.equal(data.mode, "unconfigured");
  });

  it("enforces rate limiting per IP with 429 after 5 attempts", async () => {
    const ip = "198.51.100.99";
    for (let attempt = 1; attempt <= 5; attempt += 1) {
      const res = await fetch(`${baseUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": ip,
        },
        body: "{invalid",
      });
      assert.equal(res.status, 400);
    }

    const limited = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": ip,
      },
      body: "{invalid",
    });
    assert.equal(limited.status, 429);
  });
});
