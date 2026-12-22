/** boneco-math.js — contas puras do motor de recorte com esqueleto (testadas em tests/elenco.test.js). */

export const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const suave = (x) => { x = limitar(x); return x * x * (3 - 2 * x) }

/** Mola com amortecimento: chega atrasada e passa um pouco do ponto (antena, cabelo). */
export class Mola {
  constructor(x = 0, k = 120, c = 12) { this.x = x; this.v = 0; this.k = k; this.c = c }
  passo(alvo, dt) {
    const n = Math.max(1, Math.ceil(dt / 0.012)), h = dt / n
    for (let i = 0; i < n; i++) { this.v += (this.k * (alvo - this.x) - this.c * this.v) * h; this.x += this.v * h }
    return this.x
  }
}

/** Caminho SVG com M, C, L e Z absolutos → comandos e pontos soltos. */
export function lerCaminho(d) {
  const cmd = [], pts = []
  for (const [t] of d.matchAll(/[MCLZ]|-?(?:\d+\.?\d*|\.\d+)/g)) (t >= 'A' && t <= 'Z' ? cmd : pts).push(t >= 'A' && t <= 'Z' ? t : Number(t))
  return { cmd, pts: Float64Array.from(pts) }
}
const QUANTOS = { M: 2, L: 2, C: 6, Z: 0 }
const f = (v) => Math.round(v * 10) / 10
/** O caminho de volta, com os pontos já no lugar novo. */
export function escreverCaminho(cmd, pts) {
  let s = '', i = 0
  for (const c of cmd) { s += c; for (const fim = i + QUANTOS[c]; i < fim; i += 2) s += f(pts[i]) + ' ' + f(pts[i + 1]) + ' ' }
  return s
}

/* matrizes 2D no formato do SVG: [a b c d e f] */
export const IGUAL = [1, 0, 0, 1, 0, 0]
export const vezes = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]
export const aplicar = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]
/** Gira (graus), estica e desloca em volta de um ponto. */
export function emVolta([x, y], { g = 0, dx = 0, dy = 0, sx = 1, sy = sx } = {}) {
  const r = (g * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), a = c * sx, b = s * sx, k = -s * sy, d = c * sy
  return [a, b, k, d, x + dx - a * x - k * y, y + dy - b * x - d * y]
}

/** Matriz de cada osso, somando a dos pais. `ossos`: nome → [pai, [x, y]], com o pai sempre antes do filho. */
export function mundo(ossos, pose) {
  const m = {}
  for (const nome in ossos) { const [pai, eixo] = ossos[nome], l = pose[nome] ? emVolta(eixo, pose[nome]) : IGUAL; m[nome] = pai ? vezes(m[pai], l) : l }
  return m
}

/**
 * Membro: uma linha de eixo e os ossos que mandam em cada trecho. `juntas[k]` é o índice do ponto do eixo em que o
 * osso k + 1 assume; `folga[k]` é a metade do trecho em que os dois se misturam (é o que faz a dobra de mangueira).
 */
export function preparar({ eixo, ossos, juntas, folga }) {
  const s = [0]
  for (let i = 1; i < eixo.length; i++) s.push(s[i - 1] + Math.hypot(eixo[i][0] - eixo[i - 1][0], eixo[i][1] - eixo[i - 1][1]))
  return { eixo, s, ossos, juntas: juntas.map((j) => s[j]), folga }
}
/** O ponto do eixo mais perto: distância e posição ao longo dele. */
export function projetar({ eixo, s }, x, y) {
  let dist = Infinity, onde = 0
  for (let i = 0; i < eixo.length - 1; i++) {
    const [ax, ay] = eixo[i], bx = eixo[i + 1][0] - ax, by = eixo[i + 1][1] - ay, l2 = bx * bx + by * by || 1
    const u = limitar(((x - ax) * bx + (y - ay) * by) / l2), d = Math.hypot(x - ax - u * bx, y - ay - u * by)
    if (d < dist) { dist = d; onde = s[i] + u * Math.sqrt(l2) }
  }
  return { dist, onde }
}
/** Quais dois ossos mandam no ponto e quanto do segundo (0 a 1). */
export function pesos(membros, x, y) {
  let melhor = null, m = null
  for (const c of membros) { const p = projetar(c, x, y); if (!melhor || p.dist < melhor.dist) { melhor = p; m = c } }
  let k = 0
  while (k < m.juntas.length && melhor.onde > m.juntas[k] + m.folga[k]) k++
  if (k === m.juntas.length) return [m.ossos[k], m.ossos[k], 0]
  return [m.ossos[k], m.ossos[k + 1], suave((melhor.onde - m.juntas[k] + m.folga[k]) / (2 * m.folga[k]))]
}
