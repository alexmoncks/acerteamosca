// Continues do 3INVADER (R4). Em 9ca21d2, `(g?.continues || 3) - 1` com 0
// continues voltava a dar 2, e a partida nunca acabava de verdade.
import assert from "node:assert/strict";
import { check, source, loadModule } from "./helpers.mjs";

const { canContinue, nextContinueCount } = await loadModule(
  "src/components/games/three-invader-continues.js",
);
const GAME = source("src/components/games/ThreeInvader.jsx");

check("the old `|| 3` expression turns 0 continues back into 2 — that was the bug", () => {
  const buggy = (n) => (n || 3) - 1;
  assert.equal(buggy(3), 2);
  assert.equal(buggy(1), 0);
  assert.equal(buggy(0), 2);
});

check("nextContinueCount: 3→2, 1→0, and 0 stays 0", () => {
  assert.equal(nextContinueCount(3), 2);
  assert.equal(nextContinueCount(2), 1);
  assert.equal(nextContinueCount(1), 0);
  assert.equal(nextContinueCount(0), 0);
});

check("canContinue is false at 0 and true above 0", () => {
  assert.equal(canContinue(3), true);
  assert.equal(canContinue(1), true);
  assert.equal(canContinue(0), false);
  assert.equal(canContinue(null), false);
  assert.equal(canContinue(undefined), false);
});

check("null/undefined (state not initialised) fall back to the default of 3, then subtract one", () => {
  assert.equal(nextContinueCount(undefined), 2);
  assert.equal(nextContinueCount(null), 2);
});

check("using all 3 continues reaches a real game over, it does not loop", () => {
  let n = 3;
  const seen = [];
  while (canContinue(n)) {
    n = nextContinueCount(n);
    seen.push(n);
  }
  assert.deepEqual(seen, [2, 1, 0]);
  assert.equal(canContinue(n), false);
  assert.equal(nextContinueCount(n), 0);
});

check("ThreeInvader.jsx uses the helper and no longer has `continues || 3`", () => {
  assert.match(
    GAME,
    /import \{ canContinue, nextContinueCount \} from "\.\/three-invader-continues\.js"/,
  );
  assert.ok(
    !/\(g\?\.continues \|\| 3\)\s*-\s*1/.test(GAME),
    "a expressão antiga com || ainda está no handleContinue",
  );
  assert.match(
    GAME,
    /if \(!canContinue\([\s\S]*?\)\) return;[\s\S]*?initGame\([\s\S]*?nextContinueCount\(/,
  );
  assert.match(GAME, /finalStats\.continues > 0 && continueCount > 0/);
  assert.match(GAME, /continues: g\.continues,/);
  assert.match(GAME, /if \(g\.continues > 0\) \{[\s\S]*?setScreen\("gameover"\)/);
});
