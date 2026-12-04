import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SEQUENCIA } from "../src/components/games/kungfu-vitrine.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const pt = JSON.parse(readFileSync(join(root, "src/messages/pt.json"), "utf8"));
const en = JSON.parse(readFileSync(join(root, "src/messages/en.json"), "utf8"));

for (const [loc, data] of [["pt", pt], ["en", en]]) {
  const b = data.home.bannerKungfu;
  assert.ok(b, `${loc}: falta home.bannerKungfu`);
  for (const k of ["title", "line1", "line2", "line3", "cta"]) {
    assert.equal(typeof b[k], "string", `${loc}: bannerKungfu.${k}`);
    assert.ok(b[k].length > 0, `${loc}: bannerKungfu.${k} vazio`);
  }
  assert.equal(b.title, "KUNG FU CASTLE");
}

assert.equal(pt.home.bannerKungfu.cta, "JOGAR AGORA");
assert.equal(en.home.bannerKungfu.cta, "PLAY NOW");
assert.match(pt.home.bannerKungfu.line2, /5 andares/);
assert.match(en.home.bannerKungfu.line2, /5 floors/);

// O banner reusa a vitrine de golpes, não uma folha inventada.
for (const golpe of ["idle", "punch", "kick", "sweep", "flyKick"]) {
  assert.ok(SEQUENCIA.includes(golpe), `SEQUENCIA sem ${golpe}`);
}

const home = readFileSync(join(root, "src/app/[locale]/HomeClient.jsx"), "utf8");
assert.match(home, /FeaturedGameBanner/);
assert.match(home, /bannerKungfu/);
assert.match(home, /KungFuVitrine/);
assert.match(home, /jogos\/kungfucastle/);
assert.match(home, /jogos\/3invader/);
assert.match(home, /cena-01-titulo\.png/);

const vitrine = readFileSync(join(root, "src/components/games/KungFuVitrine.jsx"), "utf8");
assert.match(vitrine, /prefers-reduced-motion/);
assert.match(vitrine, /imageRendering: "pixelated"/);
assert.match(vitrine, /escala/);
