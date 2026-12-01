// Checagem do HTML renderizado das páginas de conteúdo (R2 do lote AdSense).
//
// Fora do padrão *.test.mjs de propósito: o `npm test` (tests/run.mjs) não
// roda este arquivo. Ele precisa de um servidor no ar (next start). Usa só
// fetch, sem navegador: o que importa aqui é o HTML que o servidor entrega.
//
// Uso:
//   node tests/e2e/html-conteudo.e2e.mjs <base>
//   node tests/e2e/html-conteudo.e2e.mjs http://localhost:3190
// Fora dos domínios de produção o PT fica na raiz e o EN em /en.
//
// Confere, em PT e EN:
// - status 200 em /, /jogos, /faq, /sobre e nas 14 páginas de jogo;
// - Kung Fu Castle com <meta name="robots" content="noindex, nofollow"> e
//   fora do /sitemap.xml; nenhuma outra página com noindex;
// - todo <script type="application/ld+json"> passa no JSON.parse e não tem
//   "<" cru; em todo FAQPage, cada pergunta e resposta aparece no texto
//   visível da página;
// - <title> de /jogos e /faq com a marca uma vez só;
// - link da marca com aria-label;
// - nenhuma das frases que o código dos jogos desmente (lista abaixo).
const base = (process.argv[2] || "").replace(/\/$/, "");
if (!base) {
  console.error("uso: node tests/e2e/html-conteudo.e2e.mjs <base>");
  process.exit(2);
}

const SLUGS = ["acerteamosca", "pong", "ships", "wordle", "memory", "2048", "bubbleshooter",
  "deepattack", "jacare", "tiroaoalvo", "batalha-naval", "brickbreaker", "3invader", "kungfucastle"];
const PAGINAS = ["/", "/jogos", "/faq", "/sobre", ...SLUGS.map((s) => `/jogos/${s}`)];
const MARCA = { pt: /Acerte a Mosca/gi, en: /Nailed the Fly/gi };
const DESMENTIDAS = [
  /moscas aparecem|flies pop up|antes que ela voe embora|before it (escapes|gets away)/i,
  /paddle (é|is) vertical|moves vertically|seta para cima e para baixo|Up and Down arrow keys/i,
  /W e S para mover|or W and S, to move/i,
  /próprios tiros ricocheteados podem te acertar|own ricocheted shots can come back/i,
  /três faixas de rua|three (road )?lanes/i,
  /AUDIO, IDEAL or MEIGA|Portuguese (word|dictionary)/i,
  /termina de verdade|really ends when/i,
  /mova o mouse para apontar|move the mouse to aim/i,
  /stick virtual|virtual (stick|joystick) (appears|for movement)/i,
  /move-se horizontalmente|moves horizontally along the bottom/i,
  /sem download, sem cadastro|no download, no sign-up/i,
  /offline/i,
  /Encostar numa parede do corredor|Touching a corridor wall or an enemy ends|um toque nelas acaba|a single touch ends the run|batida, numa parede do corredor|crash, into a corridor wall|desvie das paredes e dos asteroides|dodge the walls and asteroids/i,
  /Errar três vezes encerra|Miss three times and the game is over|4x e assim por diante|4x combo and beyond|um erro dói menos que três seguidos|one miss hurts less than three in a row/i,
  /arraste ou clique|drag or click|contratorpedeiros|destroyers, submarines/i,
  /combos que causam mais dano|combos that deal more damage|combos de soco e chute|punch-and-kick combos/i,
];

const decode = (s) => s
  .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const visivel = (html) => decode(html
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
const norm = (s) => s.replace(/\s+/g, " ").trim();

let falhas = 0, ok = 0;
const falha = (msg) => { falhas++; console.log(`  FAIL  ${msg}`); };
const passa = (msg) => { ok++; console.log(`  PASS  ${msg}`); };

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
if (/kungfucastle/.test(sitemap)) falha("sitemap.xml contém o Kung Fu Castle");
else passa(`sitemap.xml sem o Kung Fu Castle (${(sitemap.match(/<loc>/g) || []).length} URLs)`);

for (const locale of ["pt", "en"]) {
  for (const p of PAGINAS) {
    const url = `${base}${locale === "en" ? "/en" : ""}${p === "/" && locale === "en" ? "" : p}`;
    const nome = `${locale} ${p}`;
    const res = await fetch(url, { redirect: "manual" });
    if (res.status !== 200) { falha(`${nome}: status ${res.status}`); continue; }
    const html = await res.text();
    const erros = [];
    const robots = (html.match(/<meta name="robots" content="([^"]+)"/) || [])[1] || "";
    if (p === "/jogos/kungfucastle") {
      if (robots !== "noindex, nofollow") erros.push(`robots = "${robots}"`);
    } else if (/noindex/.test(robots)) erros.push(`noindex inesperado: "${robots}"`);
    const texto = visivel(html);
    let perguntas = 0;
    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      if (m[1].includes("<")) erros.push("JSON-LD com < cru");
      let ld;
      try { ld = JSON.parse(m[1]); } catch (e) { erros.push(`JSON-LD inválido: ${e.message}`); continue; }
      for (const item of [ld, ...(ld["@graph"] || [])]) {
        if (item["@type"] !== "FAQPage") continue;
        for (const q of item.mainEntity || []) {
          perguntas++;
          if (!texto.includes(norm(q.name))) erros.push(`pergunta fora do texto visível: ${q.name}`);
          if (!texto.includes(norm(q.acceptedAnswer.text))) erros.push(`resposta fora do texto visível: ${q.acceptedAnswer.text.slice(0, 60)}…`);
        }
      }
    }
    if (p.startsWith("/jogos/") && perguntas < 4) erros.push(`só ${perguntas} perguntas no FAQPage`);
    if (p === "/jogos" || p === "/faq") {
      const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
      const n = (title.match(MARCA[locale]) || []).length;
      if (n !== 1) erros.push(`<title> com a marca ${n} vezes: "${title}"`);
    }
    if (!/<a [^>]*aria-label="(ACERTE A MOSCA|NAILED THE FLY)"[^>]*href="[^"]*"|<a [^>]*href="[^"]*"[^>]*aria-label="(ACERTE A MOSCA|NAILED THE FLY)"/.test(html)) erros.push("link da marca sem aria-label");
    for (const re of DESMENTIDAS) {
      const m = texto.match(re);
      if (m) erros.push(`frase desmentida pelo código: "${m[0]}"`);
    }
    if (erros.length) falha(`${nome}: ${erros.join(" | ")}`);
    else passa(`${nome} (${perguntas} perguntas no FAQPage)`);
  }
}

console.log(`\n${ok} passed, ${falhas} failed`);
process.exit(falhas ? 1 : 0);
