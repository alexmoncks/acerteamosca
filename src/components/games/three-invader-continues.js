// Contagem de continues do 3INVADER. Pura: um número entra, um número sai.
//
// O bug era `(continues || 3) - 1`: com 0 continues, `0 || 3` vira 3 e o
// jogador ganhava 2 continues de novo, indefinidamente.

/**
 * Ainda dá para continuar? 0 é zero de verdade; null/undefined não contam
 * como uma cota nova.
 */
export function canContinue(current) {
  return (current ?? 0) > 0;
}

/**
 * Continues que restam depois de usar um.
 * - 3 → 2, 1 → 0, 0 → 0 (não volta para 2)
 * - null/undefined caem em `defaultCount` (o padrão do jogo é 3), depois
 *   subtraem 1. Só use isso quando o estado ainda não foi inicializado.
 */
export function nextContinueCount(current, defaultCount = 3) {
  if (current == null) return defaultCount - 1;
  if (current <= 0) return 0;
  return current - 1;
}
