/**
 * lata-math.js — contas puras da lata 3D (testadas em tests/lata.test.js).
 * O sabor i fica de frente quando o ângulo da lata é i × 180°.
 */
const limitar = (v, min, max) => Math.min(max, Math.max(min, v))

/** Sabor que está de frente (ou mais perto disso) para um ângulo da lata. */
export const saborAtual = (angulo, total) => limitar(Math.round(angulo / 180), 0, total - 1)

/**
 * Sabor que uma fatia (no ângulo `fatia`, 0–360) deve mostrar quando a lata está em `angulo`.
 * É o sabor do momento mais próximo em que essa fatia fica de frente; a troca acontece
 * quando a fatia está de costas, então nunca aparece.
 */
export function saborDaFatia(angulo, fatia, total) {
  const volta = Math.round((angulo - fatia) / 360)
  const frente = fatia + 360 * volta
  return limitar(Math.round(frente / 180), 0, total - 1)
}

/** Posição horizontal (0–1) do rótulo que a fatia mostra; a frente de cada sabor cai no meio (0,5). */
export function deslocamentoRotulo(fatia, sabor) {
  const d = ((fatia - sabor * 180) / 360 + 0.5) % 1
  return d < 0 ? d + 1 : d
}
