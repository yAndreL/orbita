/**
 * bichos-math.js — geometria pura dos "esqueletos" do Zuzu e do Tito (testada em tests/bichos.test.js).
 * Pontos são [x, y] no sistema do SVG; ângulos em radianos (0 = direita, positivo = para baixo).
 */
const f = (n) => Math.round(n * 10) / 10

/** Ponta de um membro que sai de `ombro` no ângulo `ang`, com comprimento `len`. */
export const pontaDe = (ombro, ang, len) => [ombro[0] + Math.cos(ang) * len, ombro[1] + Math.sin(ang) * len]

/**
 * Membro preenchido e afinando (largura w0 no ombro, w1 na ponta), com a linha do meio curvada:
 * `curva` desloca os dois pontos de controle para o lado (fração do comprimento; + = sentido horário).
 * A ponta é arredondada.
 */
export function membro(ombro, ang, len, curva, w0, w1) {
  const d = [Math.cos(ang), Math.sin(ang)]
  const n = [-d[1], d[0]]
  const lado = curva * len
  const meio = (t) => [ombro[0] + d[0] * len * t + n[0] * lado, ombro[1] + d[1] * len * t + n[1] * lado]
  const pts = [ombro, meio(1 / 3), meio(2 / 3), pontaDe(ombro, ang, len)]
  const larg = [w0, w0 * 2 / 3 + w1 / 3, w0 / 3 + w1 * 2 / 3, w1].map((w) => w / 2)
  const L = pts.map((p, i) => [p[0] + n[0] * larg[i], p[1] + n[1] * larg[i]])
  const R = pts.map((p, i) => [p[0] - n[0] * larg[i], p[1] - n[1] * larg[i]])
  const P = (p) => `${f(p[0])} ${f(p[1])}`
  return `M${P(L[0])} C${P(L[1])} ${P(L[2])} ${P(L[3])} A${f(w1 / 2)} ${f(w1 / 2)} 0 0 0 ${P(R[3])} C${P(R[2])} ${P(R[1])} ${P(R[0])} Z`
}

/** Linha do meio de um membro (para traços com stroke, como o braço e as pernas do Tito). */
export function linha(ombro, ang, len, curva) {
  const d = [Math.cos(ang), Math.sin(ang)], n = [-d[1], d[0]], lado = curva * len
  const meio = (t) => [ombro[0] + d[0] * len * t + n[0] * lado, ombro[1] + d[1] * len * t + n[1] * lado]
  const P = (p) => `${f(p[0])} ${f(p[1])}`
  return `M${P(ombro)} C${P(meio(1 / 3))} ${P(meio(2 / 3))} ${P(pontaDe(ombro, ang, len))}`
}

/** Haste com base fixa: os controles e a ponta andam `desvio` (os controles só uma parte, como uma vara que verga). */
export function haste(base, c1, c2, ponta, desvio) {
  const m = (p, k) => `${f(p[0] + desvio[0] * k)} ${f(p[1] + desvio[1] * k)}`
  return `M${f(base[0])} ${f(base[1])} C${m(c1, 0.15)} ${m(c2, 0.55)} ${m(ponta, 1)}`
}

/** Um passo de mola amortecida (semi-implícito): devolve { x, v } perto de `alvo`. */
export function mola({ x, v }, alvo, dt, rigidez = 90, atrito = 9) {
  const nv = v + ((alvo - x) * rigidez - v * atrito) * dt
  return { x: x + nv * dt, v: nv }
}

/** Ângulo (rad) e comprimento de um membro que vai de `ombro` até `ponta`. */
export const medir = (ombro, ponta) => ({ ang: Math.atan2(ponta[1] - ombro[1], ponta[0] - ombro[0]), len: Math.hypot(ponta[0] - ombro[0], ponta[1] - ombro[1]) })

/**
 * Ponto numa órbita elíptica inclinada (centro c, raios rx/ry, inclinação em graus) no ângulo a (rad).
 * Devolve também a "profundidade" (−1 atrás, +1 na frente) para escala e ordem.
 */
export function naOrbita(c, rx, ry, incl, a) {
  const x = Math.cos(a) * rx, y = Math.sin(a) * ry, t = (incl * Math.PI) / 180
  return { x: c[0] + x * Math.cos(t) - y * Math.sin(t), y: c[1] + x * Math.sin(t) + y * Math.cos(t), frente: Math.sin(a) }
}

/** Ritmo dos personagens (números dos Lottie da MANA): voltas de 4 a 6,3 s e giros de 5° a 12°. */
export const RITMO = { voltaMin: 4, voltaMax: 6.3, giroMin: 5, giroMax: 12 }
