/** genie-math.js — intensidade do "genie" (0 a 1) a partir da velocidade da rolagem do Lenis. */
export const VELOCIDADE_CHEIA = 45
export const intensidadeGenie = (velocidade) => Math.min(1, Math.abs(velocidade) / VELOCIDADE_CHEIA)
