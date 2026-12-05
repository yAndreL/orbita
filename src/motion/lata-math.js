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

/**
 * Divide a volta do rótulo em `faixas` faixas verticais. Para cada uma, diz qual sabor ela
 * mostra no ângulo atual e de onde (0–1, a borda esquerda) copiar no rótulo daquele sabor.
 */
export function faixasDoRotulo(angulo, faixas, total) {
  const passo = 360 / faixas
  return Array.from({ length: faixas }, (_, i) => {
    const centro = passo * (i + 0.5)
    const sabor = saborDaFatia(angulo, centro, total)
    let origem = deslocamentoRotulo(centro, sabor) - passo / 720
    if (origem < 0) origem += 1
    return { sabor, origem }
  })
}

/** Sabor (0 a total-1) do passo n do carrossel, que dá a volta nos dois sentidos. */
export const saborDoCarrossel = (n, total) => ((n % total) + total) % total

/** Deslocamento horizontal (0–1) da textura do rótulo de um sabor para a frente dele cair no ângulo sabor × 180°. */
export const deslocamentoTextura = (sabor) => (((0.5 - sabor * 0.5) % 1) + 1) % 1
