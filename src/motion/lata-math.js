/**
 * lata-math.js — contas puras da lata 3D (testadas em tests/lata.test.js).
 * Momento k = a lata em k × 180° (alguma face de frente). No carrossel, cada passo anda
 * POR_PASSO momentos (uma volta e meia), e o sabor de um momento é round(k / POR_PASSO).
 */
export const POR_PASSO = 3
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
export function faixasDoRotulo(angulo, faixas, total, saborDe = (k) => k) {
  const passo = 360 / faixas
  return Array.from({ length: faixas }, (_, i) => {
    const centro = passo * (i + 0.5)
    const momento = saborDaFatia(angulo, centro, total)
    let origem = deslocamentoRotulo(centro, momento) - passo / 720
    if (origem < 0) origem += 1
    return { sabor: saborDe(momento), momento, origem }
  })
}

/**
 * Sabor de um momento k durante a troca do passo `de` para o passo `para` (vizinhos): os momentos
 * que já passaram da primeira metade de giro mostram o novo. Vale mesmo com a mola passando do ponto.
 */
export function saborNaTroca(k, de, para) {
  const dir = Math.sign(para - de) || 1
  const limiar = POR_PASSO * de + 1.5 * dir
  return (k - limiar) * dir >= 0 ? para : de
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
  return { heroY: H * 0.5, heroAlt: H * 0.74, desceY: H * 1.17, desceAlt: H * 0.96, cartoesDy: -H * 0.02, cartoesEscala: 0.8 }
}

/** Distância entre um card e o próximo, em larguras de tela: no celular o card é largo e precisa de mais. */
export const espacoCartoes = (W) => (W < 760 ? 1.3 : 1)

/**
 * Pose da lata na descida do hero (d de 0 a 1, já com o easing), em graus, igual à MANA:
 * 1,12 volta em x, −meia volta em y e −meia volta em z (ordem XYZ). No fim equivale a 21,6° em x.
 */
export const poseDescida = (d) => ({ inclinaX: 201.6 * d, giroY: -180 * d || 0, inclinaZ: -180 * d || 0 })
