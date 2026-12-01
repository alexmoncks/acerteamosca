// Colisão da nave com a parede no Deep Attack (R4).
// Em 9ca21d2 o bloco "player vs walls" era código morto: o clamp prendia a nave 2 px
// para dentro rodava ANTES da checagem, que por isso nunca disparava.
// Estas funções e o uso no .jsx não existem naquele commit: o arquivo falha
// ao carregar lá, e passa no HEAD.
import assert from "node:assert/strict";
import { check, source, loadModule } from "./helpers.mjs";

const physics = await loadModule("src/components/games/deep-attack-physics.js");
const { clampPlayerX, shipHitsWall, resolvePlayerWall, PLAYER_W, WALL_MARGIN } = physics;

const GAME = source("src/components/games/DeepAttack.jsx");
const LEFT = 80;
const RIGHT = 280;
const SPEED = 5; // PLAYER_SPEED no jogo

check("PLAYER_W in the physics module matches DeepAttack.jsx", () => {
  assert.match(GAME, /const PLAYER_W = 30;/);
  assert.equal(PLAYER_W, 30);
  assert.equal(WALL_MARGIN, 2);
});

check("a ship in the middle of the corridor does not hit the wall and is not moved", () => {
  const x = 160;
  assert.equal(shipHitsWall(x, LEFT, RIGHT), false);
  assert.equal(clampPlayerX(x, LEFT, RIGHT), x);
});

check("steering into the left wall is a hit; clamp keeps the ship inside", () => {
  const hugging = clampPlayerX(LEFT, LEFT, RIGHT);
  assert.equal(hugging, LEFT + WALL_MARGIN);
  assert.equal(shipHitsWall(hugging, LEFT, RIGHT), false);
  const step = resolvePlayerWall(hugging, LEFT, RIGHT, -SPEED);
  assert.equal(step.hit, true);
  assert.equal(step.x, LEFT + WALL_MARGIN);
  assert.ok(step.x >= LEFT);
  assert.ok(step.x + PLAYER_W <= RIGHT);
});

check("steering into the right wall is a hit; clamp keeps the ship inside", () => {
  const hugging = clampPlayerX(RIGHT, LEFT, RIGHT);
  assert.equal(hugging, RIGHT - PLAYER_W - WALL_MARGIN);
  const step = resolvePlayerWall(hugging, LEFT, RIGHT, SPEED);
  assert.equal(step.hit, true);
  assert.equal(step.x, RIGHT - PLAYER_W - WALL_MARGIN);
});

check("a narrowing corridor that closes in on the ship is a hit", () => {
  const x = LEFT + WALL_MARGIN;
  const newLeft = LEFT + 10;
  assert.equal(shipHitsWall(x, newLeft, RIGHT), true);
  assert.equal(clampPlayerX(x, newLeft, RIGHT), newLeft + WALL_MARGIN);
});

check("the old clamp-then-check (inset 3) never fires — that was the dead code", () => {
  const hugging = LEFT + WALL_MARGIN;
  const unclamped = hugging - SPEED;
  const clamped = Math.max(LEFT + 2, Math.min(RIGHT - PLAYER_W - 2, unclamped));
  const shipLeft = clamped + 3;
  const shipRight = clamped + PLAYER_W - 3;
  const oldHit = shipLeft < LEFT || shipRight > RIGHT;
  assert.equal(oldHit, false, "o teste antigo deveria continuar morto; se passou a disparar, o clamp mudou");
  assert.equal(shipHitsWall(unclamped, LEFT, RIGHT), true);
});

check("DeepAttack.jsx checks the unclamped position, then clamps, then applies the existing game-over", () => {
  assert.match(GAME, /import \{ clampPlayerX, shipHitsWall \} from "\.\/deep-attack-physics\.js"/);
  assert.match(
    GAME,
    /const unclampedX = g\.playerX;[\s\S]*?hitWall = shipHitsWall\(unclampedX, clampSeg\.leftWall, clampSeg\.rightWall\);[\s\S]*?g\.playerX = clampPlayerX\(unclampedX, clampSeg\.leftWall, clampSeg\.rightWall\)/,
  );
  const start = GAME.indexOf("Collision: player vs walls");
  const end = GAME.indexOf("Drain energy", start);
  const wallBlock = GAME.slice(start, end);
  assert.match(wallBlock, /if \(hitWall\)/);
  assert.match(wallBlock, /#ff2d95/);
  assert.match(wallBlock, /g\.gameOver = true/);
  assert.match(wallBlock, /endGame\(g\)/);
  assert.ok(!/INVULN|lives--|i-frames/.test(wallBlock));
});
