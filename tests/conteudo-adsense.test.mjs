// Conteúdo para o AdSense (auditoria de 01/12/2026, "conteúdo de baixo valor").
//
// Garante o que o lote acrescentou: FAQ em toda página de jogo (texto e
// FAQPage), o catálogo /jogos e as perguntas frequentes /faq no sitemap, no
// menu do topo e no rodapé, o Kung Fu Castle no menu (ainda noindex), og:*
// completos nas páginas de jogo e frases que o código desmentia corrigidas.
import assert from "node:assert/strict";
import fs from "node:fs";
import { check, source, repoPath, loadModule } from "./helpers.mjs";

const { GAME_FAQ, gameFaq } = await loadModule("src/data/game-faq.js");
const seo = await loadModule("src/lib/seo.js");

const semComentarios = (s) =>
  s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
const palavras = (s) => s.split(/\s+/).filter(Boolean).length;
const JOGOS = [...seo.GAME_SLUGS, "kungfucastle"];

check("every game (published and Kung Fu Castle) has at least 4 FAQ items in PT and EN", () => {
  for (const slug of JOGOS) {
    const e = GAME_FAQ[slug];
    assert.ok(e, `${slug} sem FAQ`);
    assert.ok(e.pt.length >= 4, `${slug}: só ${e.pt.length} perguntas em PT`);
    assert.equal(e.en.length, e.pt.length, `${slug}: PT e EN com números diferentes de perguntas`);
    for (const { q, a } of [...e.pt, ...e.en]) {
      assert.ok(q.trim().endsWith("?"), `${slug}: pergunta sem "?": ${q}`);
      assert.ok(palavras(a) >= 20, `${slug}: resposta curta demais: ${a}`);
    }
  }
  assert.deepEqual(gameFaq("nao-existe", "pt"), []);
  assert.equal(gameFaq("pong", "en"), GAME_FAQ.pong.en);
});

check("no FAQ question or answer is copied between games", () => {
  const vistos = new Map();
  for (const [slug, e] of Object.entries(GAME_FAQ)) {
    for (const { q, a } of [...e.pt, ...e.en]) {
      for (const t of [q, a]) {
        assert.ok(!vistos.has(t), `texto repetido em ${slug} e ${vistos.get(t)}: ${t}`);
        vistos.set(t, slug);
      }
    }
  }
});

check("GameInfo renders the FAQ in the server HTML and publishes it as FAQPage via jsonLdHtml", () => {
  const src = semComentarios(source("src/components/GameInfo.jsx"));
  assert.ok(!/^\s*["']use client["']/m.test(src));
  assert.match(src, /gameFaq\(slug, locale\)/);
  assert.match(src, /"@type": "FAQPage"/);
  assert.match(src, /__html: jsonLdHtml\(faqLd\)/);
  assert.match(src, /\{f\.q\}/);
  assert.match(src, /\{f\.a\}/);
});

check("/jogos and /faq are indexable, in the sitemap list and declare their own canonical", () => {
  for (const p of ["/jogos", "/faq"]) {
    assert.ok(seo.INDEXABLE_PATHS.includes(p), `${p} fora do sitemap`);
    const src = semComentarios(source(`src/app/[locale]${p}/page.js`));
    assert.ok(!/^\s*["']use client["']/m.test(src), `${p} é client`);
    assert.match(src, new RegExp(`alternates: pageAlternates\\(locale, "${p}"\\)`));
    assert.match(src, /robots: \{ index: true, follow: true \}/);
    assert.match(src, /siteName: siteName\(locale\)/);
    assert.match(src, /images: \[\{ url: "\/opengraph-image"/);
    assert.match(src, /__html: jsonLdHtml\(/);
  }
  assert.match(source("src/app/[locale]/faq/page.js"), /"@type": "FAQPage"/);
  assert.match(source("src/app/[locale]/jogos/page.js"), /"@type": "CollectionPage"/);
});

check("the /jogos catalogue links every published game and Kung Fu Castle, in PT and EN", () => {
  const src = source("src/app/[locale]/jogos/page.js");
  for (const slug of JOGOS) {
    const n = src.split(`slug: "${slug}"`).length - 1;
    assert.equal(n, 2, `${slug} aparece ${n} vez(es) no catálogo (esperado 1 em PT e 1 em EN)`);
  }
});

check("the top menu links the catalogue and Kung Fu Castle; the footer links /jogos and /faq", () => {
  const nav = semComentarios(source("src/components/Navbar.jsx"));
  assert.match(nav, /href="\/jogos"/);
  assert.match(nav, /href="\/jogos\/kungfucastle"/);
  assert.match(nav, /t\("kungfu"\)/);
  const footer = semComentarios(source("src/components/Footer.jsx"));
  assert.match(footer, /href="\/jogos"/);
  assert.match(footer, /href="\/faq"/);
  for (const loc of ["pt", "en"]) {
    const m = JSON.parse(source(`src/messages/${loc}.json`));
    assert.ok(m.navbar.kungfu && m.navbar.kungfuShort, `navbar.kungfu ausente em ${loc}`);
    assert.ok(m.footer.games && m.footer.faq, `footer.games/faq ausente em ${loc}`);
  }
  const css = source("src/app/globals.css");
  assert.match(css, /\.nav-label-short \{ display: none; \}/);
});

check("Kung Fu Castle is in the menu but still noindex and out of the sitemap", () => {
  const kfc = semComentarios(source("src/app/[locale]/jogos/kungfucastle/page.js"));
  assert.match(kfc, /robots: \{ index: false, follow: false \}/);
  assert.ok(!seo.INDEXABLE_PATHS.includes("/jogos/kungfucastle"));
});

check("every game page has complete og:* (type, siteName, locale) and an og:image route", () => {
  for (const slug of JOGOS) {
    const src = semComentarios(source(`src/app/[locale]/jogos/${slug}/page.js`));
    // Cada chave conferida dentro do bloco openGraph, em qualquer ordem.
    const og = src.match(/openGraph: \{([\s\S]*?)\n    \},/);
    assert.ok(og, `${slug}: sem bloco openGraph`);
    assert.match(og[1], /type: "website"/, slug);
    assert.match(og[1], /siteName: siteName\(locale\)/, slug);
    assert.match(og[1], /locale: isPt \? "pt_BR" : "en_US"/, slug);
    assert.ok(
      fs.existsSync(repoPath(`src/app/[locale]/jogos/${slug}/opengraph-image.js`)),
      `${slug} sem opengraph-image (WhatsApp sem prévia)`
    );
  }
});

check("game texts no longer contradict the code", () => {
  // Tiro ao Alvo atira com setas ou A/D (TiroAoAlvo.jsx), não com Z/X.
  const tiro = source("src/app/[locale]/jogos/tiroaoalvo/page.js");
  assert.ok(!/tecla Z\)|\(or Z\)/.test(tiro));
  assert.ok(!/["']z["']|KeyZ/.test(source("src/components/games/TiroAoAlvo.jsx")));
  // O Wordle sorteia a palavra a cada partida (Math.random), não há palavra do dia.
  const wordle = source("src/app/[locale]/jogos/wordle/page.js");
  assert.ok(!/palavra do dia|every day at midnight|Cada dia traz/.test(wordle));
  assert.match(source("src/components/games/WordleBR.jsx"), /Math\.random\(\) \* answers\.length/);
  // O Kung Fu Castle não tem itens de comida: a vida regenera sozinha.
  const kfc = source("src/app/[locale]/jogos/kungfucastle/page.js");
  assert.ok(!/comida|Food items|food items/.test(kfc));
  assert.match(source("src/components/games/KungFuCastle.jsx"), /PLAYER_REGEN_PCT_PER_SEC/);
});

check("llms.txt lists the new pages and no longer says registration is not required", () => {
  const llms = source("public/llms.txt");
  assert.ok(!/No download or registration required/.test(llms));
  assert.match(llms, /acerteamosca\.com\.br\/jogos\)/);
  assert.match(llms, /acerteamosca\.com\.br\/faq\)/);
});
