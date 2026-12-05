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

/**
 * Enquadramento da lata por etapa, conforme o tamanho da tela (em px): centro y e altura no hero
 * parado, no fim da descida, e o ajuste da etapa dos cards (dy somado ao y, escala da altura).
 */
export function enquadramento(W, H) {
  if (W < 760) {
    return { heroY: H * 0.5, heroAlt: Math.min(H * 0.48, W * 1.1), desceY: H * 0.96, desceAlt: Math.min(H * 0.5, W * 1.15), cartoesDy: -H * 0.05, cartoesEscala: 0.72 }
  }
  return { heroY: H * 0.5, heroAlt: H * 0.74, desceY: H * 0.99, desceAlt: H * 0.8, cartoesDy: H * 0.16, cartoesEscala: 0.62 }
}

/** Distância entre um card e o próximo, em larguras de tela: no celular o card é largo e precisa de mais. */
export const espacoCartoes = (W) => (W < 760 ? 1.3 : 1)
