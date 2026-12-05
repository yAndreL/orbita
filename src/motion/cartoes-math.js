/**
 * cartoes-math.js — posição (em larguras de tela, 0 = centro) do card i quando a etapa dos cards
 * está em p (0–1). Os cards ficam a uma tela de distância: passa um de cada vez.
 */
export const posicaoCartao = (i, p, total) => i - p * (total - 1 + 1.6) + 0.8
