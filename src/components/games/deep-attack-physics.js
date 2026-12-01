// Matemática pura da nave no corredor do Deep Attack.
// Sem canvas, sem React: valores entram, valores saem.

/** Largura da nave no jogo (DeepAttack.jsx, PLAYER_W). */
export const PLAYER_W = 30;

/** Folga, em pixels, com que o clamp prende a nave para dentro do muro. */
export const WALL_MARGIN = 2;

/**
 * Posição X da nave depois de ser presa no corredor, com a folga de
 * WALL_MARGIN. A nave nunca é desenhada atravessando a parede.
 */
export function clampPlayerX(
  playerX,
  leftWall,
  rightWall,
  playerW = PLAYER_W,
  margin = WALL_MARGIN,
) {
  return Math.max(leftWall + margin, Math.min(rightWall - playerW - margin, playerX));
}

/**
 * A nave toca a parede se a posição LIVRE (antes do clamp) já invadiria a
 * margem do corredor. O clamp sozinho deixava esta checagem inalcançável:
 * a nave era presa com 2 px de folga e o teste antigo usava uma caixa com
 * 3 px de recuo, que nunca cruzava o muro.
 *
 * O efeito no jogo é o que o bloco "player vs walls" já definia: fim da
 * partida. Não há vidas nem invulnerabilidade neste título.
 */
export function shipHitsWall(
  playerX,
  leftWall,
  rightWall,
  playerW = PLAYER_W,
  margin = WALL_MARGIN,
) {
  return playerX < leftWall + margin || playerX > rightWall - playerW - margin;
}

/**
 * Um passo de movimento lateral: aplica o deslocamento, decide se houve
 * toque na parede pela posição livre e devolve a X já presa no corredor.
 */
export function resolvePlayerWall(
  playerX,
  leftWall,
  rightWall,
  dx,
  playerW = PLAYER_W,
  margin = WALL_MARGIN,
) {
  const unclampedX = playerX + dx;
  const hit = shipHitsWall(unclampedX, leftWall, rightWall, playerW, margin);
  return {
    x: clampPlayerX(unclampedX, leftWall, rightWall, playerW, margin),
    hit,
  };
}
