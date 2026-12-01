// Fatos dos textos amarrados ao código dos jogos (R2 do lote AdSense, CR de
// 01/12/2026). O FAQ (que também sai como FAQPage), o guia de cada página e o
// resumo do catálogo /jogos repetiam frases que o código desmente. Cada
// checagem abaixo lê o .jsx do jogo (o fato) e o texto publicado (a frase), e
// falha se um dos dois mudar sem o outro.
//
// A checagem do HTML renderizado fica em tests/e2e/html-conteudo.e2e.mjs
// (precisa de servidor no ar).
import assert from "node:assert/strict";
import { check, source, loadModule } from "./helpers.mjs";

const { GAME_FAQ } = await loadModule("src/data/game-faq.js");

const CATALOGO = source("src/app/[locale]/jogos/page.js");
const jsx = (nome) => source(`src/components/games/${nome}.jsx`);

/** Tudo o que o site publica sobre um jogo: guia + metadados, FAQ e resumo do catálogo. */
function textos(slug) {
  const guia = source(`src/app/[locale]/jogos/${slug}/page.js`);
  const faq = [...GAME_FAQ[slug].pt, ...GAME_FAQ[slug].en].map((f) => `${f.q} ${f.a}`).join("\n");
  const cat = CATALOGO.split("\n").filter((l) => l.includes(`slug: "${slug}"`)).join("\n");
  assert.ok(cat, `${slug} fora do catálogo`);
  return `${guia}\n${faq}\n${cat}`;
}
const faqDe = (slug, lang, inicio) => {
  const f = GAME_FAQ[slug][lang].find((x) => x.q.startsWith(inicio));
  assert.ok(f, `${slug}/${lang}: pergunta "${inicio}" sumiu`);
  return f.a;
};
function semFrases(slug, re) {
  const t = textos(slug);
  const m = t.match(re);
  assert.ok(!m, `${slug}: frase desmentida pelo código ainda publicada: "${m && m[0]}"`);
}

check("Acerte a Mosca: one fly that never leaves, a missed click resets the combo, difficulty is speed", () => {
  const c = jsx("AcerteAMosca");
  assert.match(c, /const spd = 1\.5 \+ progressRef\.current \* 5;/);
  const clique = c.slice(c.indexOf("const handleInteraction"), c.indexOf("const handleRegister"));
  assert.equal((clique.match(/setCombo\(0\)/g) || []).length, 2, "erro perto e erro longe zeram o combo");
  assert.match(clique, /fleeRef\.current = \{\s*active: true/, "depois do acerto a mosca foge e continua na tela");
  assert.match(c, /Math\.min\(c, 10\)/, "combo limitado a 10×");
  semFrases("acerteamosca", /moscas aparecem|flies pop up|voe embora|before it (escapes|gets away|disappears)|menos tempo|less time|shorter and shorter|foge zera|gets away resets|deixar nenhuma escapar|without letting any escape|generosa|is generous/i);
  assert.match(faqDe("acerteamosca", "pt", "O que é o combo"), /clique que não acerta a mosca zera o combo/);
  assert.match(faqDe("acerteamosca", "en", "What is the combo"), /click that misses the fly resets the combo/);
  assert.match(faqDe("acerteamosca", "pt", "Por que fica mais difícil"), /mosca acelera/);
});

check("Pong: horizontal paddles on A/D or ←/→, S/↑ serve, on-screen buttons on mobile", () => {
  const c = jsx("Pong");
  assert.match(c, /keys\.has\("a"\) \|\| keys\.has\("A"\)\) g\.p1x -= PADDLE_SPEED/);
  assert.match(c, /keys\.has\("ArrowLeft"\)\) g\.p2x -= PADDLE_SPEED/);
  assert.match(c, /const WIN_SCORE = 10;/);
  assert.match(source("src/components/MobileControls.jsx"), /export function PongMobileControls[\s\S]*?label="◀"[\s\S]*?label="▲"[\s\S]*?label="▶"/);
  semFrases("pong", /vertical|cima e para baixo|Up and Down arrow|up and down arrows|arrast\w* o dedo|drag your finger|borda superior ou inferior|mais esperta conforme o tempo|progressively trickier/i);
  semFrases("pong", /W\/S|W e S\b|\bW and S\b/);
  const t = textos("pong");
  assert.match(t, /A e D/);
  assert.match(t, /A and D/);
});

check("Ships: own shot never hits you; vs CPU the controls are WASD + Space/F", () => {
  const c = jsx("Ships");
  assert.match(c, /const target = g\.s\[1 - i\];/);
  assert.match(source("server/ws-ships.js"), /s\[1 - i\]|1 - i/);
  assert.match(c, /keys\.has\("w"\) \|\| keys\.has\("W"\)\) spd1 = SHIP_SPD/);
  assert.match(c, /keys\.has\(" "\) \|\| keys\.has\("f"\)/);
  semFrases("ships", /próprios? tiros?[^.]*podem? te acertar|own (ricocheted )?shots? can come back|setas direcionais para girar|arrow keys to rotate and move your ship|arrow keys rotate and move|dificuldade crescente|increasing difficulty/i);
  assert.match(faqDe("ships", "pt", "Meu próprio tiro"), /^Não\./);
  assert.match(faqDe("ships", "en", "Can my own shot"), /^No\./);
  assert.match(textos("ships"), /W acelera/);
});

check("Jacaré: five road lanes and extra lives up to five", () => {
  const c = jsx("JogoDoJacare");
  const veiculos = c.match(/const vehicles = \[([\s\S]*?)\];/)[1].match(/type: "/g).length;
  assert.equal(veiculos, 5);
  assert.match(c, /gs\.score >= gs\.extraLifeThreshold && gs\.lives < 5/);
  assert.match(c, /filledHomes: \[false, false, false, false, false\]/);
  semFrases("jacare", /três faixas|three (road )?lanes|lanes of road|Três vidas por partida|Three lives per run|20 milhões|20 million|swipe/i);
  const t = textos("jacare");
  assert.match(t, /cinco faixas de rua/);
  assert.match(t, /five road lanes/);
  assert.match(faqDe("jacare", "pt", "Quantas vidas"), /máximo de cinco/);
});

check("Wordle: suggested words exist in each language's list; the EN page does not talk about Portuguese words", () => {
  const c = jsx("WordleBR");
  const listas = new Function(
    c.slice(c.indexOf("let ANSWERS_PT"), c.indexOf("const KEYBOARD_ROWS")) +
      ";return { pt: VALID_GUESSES_PT, en: VALID_GUESSES_EN };"
  )();
  const guia = source("src/app/[locale]/jogos/wordle/page.js");
  const pt = guia.slice(guia.indexOf("  pt: {"), guia.indexOf("  en: {"));
  const en = guia.slice(guia.indexOf("  en: {"));
  const sugestoes = (txt, re) => [...txt.matchAll(re)].flatMap((m) => m[1].match(/\b[A-Z]{5}\b/g));
  const sPt = sugestoes(pt, /como ([A-Z]{5}(?:, [A-Z]{5})* ou [A-Z]{5})/g);
  const sEn = sugestoes(en, /(?:like|such as) ([A-Z]{5}(?:, [A-Z]{5})* or [A-Z]{5})/g);
  assert.ok(sPt.length >= 3 && sEn.length >= 3, `sugestões não encontradas: ${sPt} / ${sEn}`);
  for (const w of sPt) assert.ok(listas.pt.includes(w), `${w} não está na lista PT`);
  for (const w of sEn) assert.ok(listas.en.includes(w), `${w} não está na lista EN`);
  for (const w of ["AGORA", "MUNDO", "PORTA", "NOITE"]) if (pt.includes(w)) assert.ok(listas.pt.includes(w), w);
  assert.ok(!/MEIGA|AUDIO|Portuguese (word|dictionary)|in Portuguese/.test(en), "EN ainda fala de palavras em português");
});

check("2048: reaching 2048 ends the solo game; Bubble Shooter: keyboard/buttons, clearing the board does not end it", () => {
  const g = jsx("Game2048");
  assert.match(g, /const handleSoloMove = useCallback\(\(direction\) => \{\s*if \(gameWon \|\| gameLost\) return;/);
  semFrases("2048", /termina de verdade|really ends when|O jogo termina quando o tabuleiro fica completamente lotado|The game ends when the board is completely full/i);
  const b = jsx("BubbleShooter");
  assert.match(b, /const SHOTS_PER_DESCENT = 5;/);
  assert.ok(!/mousemove|onMouseMove|onPointerMove/.test(b), "o Bubble Shooter ganhou mira por mouse: revise o texto");
  assert.match(b, /\/\/ Add new rows so game continues/);
  semFrases("bubbleshooter", /(mova|move) o mouse|mouse to aim|com o mouse e clique|with the mouse and click|cursor|toque na posição|toque no ponto|tap the (spot|position)|limpar toda a tela ou|limpa a tela ou|clear the (board|screen),? or/i);
});

check("Deep Attack and 3INVADER: controls and rules as the code has them", () => {
  const d = jsx("DeepAttack");
  assert.match(d, /g\.energy -= ENERGY_DRAIN;/);
  assert.match(source("src/components/MobileControls.jsx"), /AUTO-FIRE/);
  semFrases("deepattack", /stick virtual|virtual (stick|joystick)|Se houver sistema|If the game has a fuel|repetíveis|repeatable formations|tend to repeat|repetir por zona|Space Harrier/i);
  const t = jsx("ThreeInvader");
  assert.match(t, /keys\.has\("ArrowUp"\) \|\| keys\.has\("w"\)/);
  assert.match(t, /keys\.has\("n"\) \|\| keys\.has\("N"\) \|\| keys\.has\(" "\)/);
  assert.match(t, /if \(keys\.has\("m"\) \|\| keys\.has\("M"\)\)/);
  semFrases("3invader", /move-se horizontalmente|moves horizontally|D-pad virtual|virtual D-pad|setas esquerda e direita \(ou A e D\)|left and right arrows \(or A and D\)|libera o próximo|unlocks the next|escassez literal|literal shortage/i);
  for (const lang of ["pt", "en"]) assert.match(faqDe("3invader", lang, lang === "pt" ? "Quais são os controles" : "What are the controls"), /\bN\b[\s\S]*\bM\b/);
});

check("Brick Breaker and Sobre: no 'no registration' and no unproven offline claim", () => {
  assert.match(jsx("BrickBreaker"), /useJogador\("brickbreaker"\)/);
  semFrases("brickbreaker", /sem cadastro|no sign-up|três vezes|three times/i);
  const sobre = source("src/app/[locale]/sobre/page.js");
  assert.ok(!/offline/i.test(sobre), "o Sobre volta a prometer jogo offline; o sw.js só faz cache de rede com fallback");
});

check("/faq and /jogos titles leave the brand to the layout template; the brand link has an accessible name", () => {
  for (const p of ["faq", "jogos"]) {
    const src = source(`src/app/[locale]/${p}/page.js`);
    const m = src.match(/const title = isPt \? "([^"]+)" : "([^"]+)";/);
    assert.ok(m, `${p}: título não encontrado`);
    assert.ok(!/Acerte a Mosca|Nailed The Fly/i.test(m[1] + m[2]), `${p}: marca no título (o template já põe)`);
    assert.match(src, /title: ogTitle,/);
  }
  assert.match(source("src/messages/pt.json"), /"titleTemplate": "%s \| Acerte a Mosca"/);
  const nav = source("src/components/Navbar.jsx");
  assert.match(nav, /<Link href="\/" aria-label=\{t\("brand"\)\}/);
  assert.match(nav, /<span aria-hidden="true" style=\{\{ fontSize: 22 \}\}>🩴<\/span>/);
});
// Checagens da R3 (M3, M4, B5, B7, B8). Acrescentadas ao final de
// tests/conteudo-fatos.test.mjs. Travadas no código de cada jogo: se o
// texto antigo voltar, ou se o fato no .jsx mudar, o check falha.

check("Deep Attack: walls hold the ship in; the run ends on enemy, asteroid or empty energy (M3)", () => {
  const c = jsx("DeepAttack");
  // A nave é presa no corredor com 2 px de folga ANTES da checagem de parede.
  assert.match(c, /g\.playerX = Math\.max\(clampSeg\.leftWall \+ 2, Math\.min\(clampSeg\.rightWall - PLAYER_W - 2, g\.playerX\)\)/);
  assert.match(c, /if \(shipLeft < clampSeg\.leftWall \|\| shipRight > clampSeg\.rightWall\)/);
  assert.match(c, /g\.energy <= 0/);
  assert.match(c, /aabb\(playerBox, \{ x: e\.x, y: e\.y, w: et\.w, h: et\.h \}\)/);
  // Inimigos e asteroides entram no mesmo laço (asteroid é um ENEMY_TYPES).
  assert.match(c, /asteroid: \{ w: 28, h: 28, hp: Infinity/);
  semFrases("deepattack", /Encostar numa parede do corredor|Touching a corridor wall or an enemy ends|um toque nelas acaba|a single touch ends the run|batida, numa parede do corredor|crash, into a corridor wall|desvie das paredes e dos asteroides|dodge the walls and asteroids/i);
  const t = textos("deepattack");
  assert.match(t, /paredes do corredor apenas seguram/);
  assert.match(t, /walls only hold the ship/);
  assert.match(t, /bater num inimigo ou num asteroide/);
  assert.match(t, /hit an enemy or an asteroid/);
  assert.match(t, /energia chega a zero|energia, que cai sem parar, chega a zero/);
  assert.match(t, /energy reaches zero|energy, which drains constantly, hits zero/);
});

check("Tiro ao Alvo: 3 rounds of 10; a miss resets the streak; points cap at the 4th hit (M4, B8)", () => {
  const c = jsx("TiroAoAlvo");
  assert.match(c, /const PLATES_PER_ROUND = 10;/);
  assert.match(c, /const TOTAL_ROUNDS = 3;/);
  assert.match(c, /const STREAK_POINTS = \[100, 200, 300, 500\];/);
  // Errar só zera a sequência; o fim vem depois da 3ª rodada.
  assert.match(c, /plate\.missed = true;[\s\S]*?gs\.streak = 0;/);
  assert.match(c, /if \(gs\.round < TOTAL_ROUNDS - 1\) \{[\s\S]*?endGameRef\.current\(\);/);
  semFrases("tiroaoalvo", /Errar três vezes encerra|Miss three times and the game is over|4x e assim por diante|4x combo and beyond|um erro dói menos que três seguidos|one miss hurts less than three in a row/i);
  const t = textos("tiroaoalvo");
  assert.match(t, /três rodadas de dez pratos/);
  assert.match(t, /three rounds of ten (disks|discs)/);
  assert.match(t, /não encerra o jogo|só termina no fim da terceira rodada/);
  assert.match(t, /does not end the game|only ends after the third round/);
  assert.match(t, /até o 4º|deixam de subir no 4º|no 4º acerto/);
  assert.match(t, /up to the 4th|stop rising on the 4th|stops increasing/);
});

check("Batalha Naval: click to place; fleet is carrier, battleship, cruiser and submarine (B5)", () => {
  const c = jsx("BatalhaNaval");
  assert.match(c, /\{ id: "carrier", nameKey: "shipCarrier", size: 5, count: 1/);
  assert.match(c, /\{ id: "battleship", nameKey: "shipBattleship", size: 4, count: 1/);
  assert.match(c, /\{ id: "cruiser", nameKey: "shipCruiser", size: 3, count: 2/);
  assert.match(c, /\{ id: "submarine", nameKey: "shipSubmarine", size: 2, count: 3/);
  assert.match(c, /const TOTAL_SHIPS = 7;/);
  assert.match(c, /const handlePlacementCellClick = useCallback/);
  assert.ok(!/onDrag|draggable|onDragStart/.test(c), "o posicionamento ganhou arrastar: revise o texto");
  const nomes = source("src/messages/pt.json");
  assert.match(nomes, /"shipCarrier": "Porta-avioes"/);
  assert.match(nomes, /"shipBattleship": "Navio de Guerra"/);
  assert.match(nomes, /"shipCruiser": "Cruzador"/);
  assert.match(nomes, /"shipSubmarine": "Submarino"/);
  semFrases("batalha-naval", /arraste ou clique|drag or click|contratorpedeiros|destroyers, submarines/i);
  const t = textos("batalha-naval");
  assert.match(t, /porta-aviões \(5 casas\)/);
  assert.match(t, /navio de guerra \(4\)/);
  assert.match(t, /dois cruzadores \(3\)/);
  assert.match(t, /três submarinos \(2\)/);
  assert.match(t, /one carrier \(5 squares\)/);
  assert.match(t, /two cruisers \(3\)/);
  assert.match(t, /three submarines \(2\)/);
  assert.match(t, /selecione o navio e clique no grid/);
  assert.match(t, /select the ship and click the grid/);
});

check("Kung Fu Castle: no player combo; punch and kick have their own damage and knockback (B7)", () => {
  const c = jsx("KungFuCastle");
  assert.match(c, /punch:\s*\{ duration: 20,[\s\S]*?dmg: 1 \}/);
  assert.match(c, /kick:\s*\{ duration: 24,[\s\S]*?dmg: 2 \}/);
  // O dano de um golpe comum vem de atk.dmg, não de um multiplicador de combo.
  assert.match(c, /e\.hp -= atk\.dmg \|\| 1;/);
  assert.match(c, /e\.x \+= player\.facing \* \(isSpecial \? 30 : 14\);/);
  // Não há multiplicador de combo do jogador; "ninja-combo" é animação de chefe.
  assert.ok(!/player\.combo|comboMultiplier|comboDmg|combo_damage/.test(c));
  semFrases("kungfucastle", /combos que causam mais dano|combos that deal more damage|combos de soco e chute|punch-and-kick combos/i);
  const t = textos("kungfucastle");
  assert.match(t, /chute causa mais dano e tem mais alcance que o soco/);
  assert.match(t, /kick deals more damage and has more reach than a punch/);
  assert.match(t, /cada golpe empurra o inimigo|Cada acerto empurra o inimigo/);
  assert.match(t, /each hit pushes the enemy|Each successful hit pushes the enemy/);
});
