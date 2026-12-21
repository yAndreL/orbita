/**
 * traco.js — ferramentas de desenho dos personagens: membros em fita com cinemática inversa, molas,
 * roupas que acompanham o membro e olhos com pálpebra. As contas são puras (tests/elenco.test.js).
 */
const NS = 'http://www.w3.org/2000/svg'
export const TINTA = '#1E2459', CREME = '#FFF4DE', ROSA = '#FF5FA2', AMARELO = '#FFD447'
export const f = (n) => Math.round(n * 10) / 10
export const lerp = (a, b, t) => a + (b - a) * t
export const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const mix = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)]
export const rad = (g) => (g * Math.PI) / 180
export const onda = (t, volta, fase = 0) => Math.sin((t / volta) * Math.PI * 2 - fase)

export function el(tag, attrs, pai) {
  const e = document.createElementNS(NS, tag)
  for (const k in attrs) e.setAttribute(k, attrs[k])
  pai?.appendChild(e)
  return e
}
export const grupo = (pai, markup = '', attrs = {}) => { const g = el('g', attrs, pai); g.innerHTML = markup; return g }
export const forma = (pai, fill, d = '') => el('path', { fill, d }, pai)
export const traco = (pai, cor = TINTA, larg = 4, d = '') => el('path', { fill: 'none', stroke: cor, 'stroke-width': larg, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d }, pai)
export const por = (e, x, y, r = 0, sx = 1, sy = sx) => e.setAttribute('transform', `translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${sx !== 1 || sy !== 1 ? ` scale(${sx.toFixed(3)} ${sy.toFixed(3)})` : ''}`)
export const d = (e, v) => e.setAttribute('d', v)

/** Mola amortecida: `alvo`, rigidez k e atrito c. */
export class Mola {
  constructor(x = 0, k = 60, c = 7) { this.x = x; this.v = 0; this.k = k; this.c = c }
  passo(alvo, dt) {
    const n = Math.max(1, Math.ceil(dt / 0.01)), h = dt / n
    for (let i = 0; i < n; i++) { this.v += (this.k * (alvo - this.x) - this.c * this.v) * h; this.x += this.v * h }
    return this.x
  }
}

/** Dois ossos (a, b) que vão de `o` até perto de `alvo`; `lado` (1 ou −1) escolhe para onde a junta dobra. */
export function doisOssos(o, alvo, a, b, lado = 1) {
  const dx = alvo[0] - o[0], dy = alvo[1] - o[1]
  const dist = limitar(Math.hypot(dx, dy), Math.abs(a - b) + 1, a + b - 1), base = Math.atan2(dy, dx)
  const k = Math.acos(limitar((a * a + dist * dist - b * b) / (2 * a * dist), -1, 1)) * lado
  return { junta: [o[0] + Math.cos(base + k) * a, o[1] + Math.sin(base + k) * a], fim: [o[0] + Math.cos(base) * dist, o[1] + Math.sin(base) * dist] }
}
/** Espinha macia que passa rente à junta: `n` + 1 pontos de o até fim. */
export function espinha(o, junta, fim, n = 16, macio = 0.92) {
  const c1 = mix(o, junta, macio * 1.18), c2 = mix(fim, junta, macio * 1.18)
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t, w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
    return [0, 1].map((k) => o[k] * w[0] + c1[k] * w[1] + c2[k] * w[2] + fim[k] * w[3])
  })
}
/** Pedaço da espinha entre u0 e u1 (0 a 1), reamostrado em n + 1 pontos. */
export function trecho(esp, u0, u1, n = 8) {
  const m = esp.length - 1
  return Array.from({ length: n + 1 }, (_, i) => { const q = lerp(u0, u1, i / n) * m, k = Math.min(m - 1, Math.floor(q)); return mix(esp[k], esp[k + 1], q - k) })
}
/** Ângulo (graus) da espinha perto do fim. */
export const anguloFim = (esp, k = 3) => { const a = esp[esp.length - 1 - k], b = esp[esp.length - 1]; return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI }
/** Ponto ao lado da espinha: u ao longo dela, w para o lado. */
export function aoLado(esp, u, w) {
  const m = esp.length - 1, k = limitar(Math.floor(u * m), 0, m - 1), a = esp[k], b = esp[k + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, p = mix(a, b, u * m - k)
  return [p[0] - ((b[1] - a[1]) / L) * w, p[1] + ((b[0] - a[0]) / L) * w]
}

/** Contorno fechado e liso que passa entre os pontos. */
export function liso(pts) {
  const n = pts.length, m = (i) => { const a = pts[i % n], b = pts[(i + 1) % n]; return `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}` }
  let s = `M${m(0)}`
  for (let i = 1; i <= n; i++) { const p = pts[i % n]; s += `Q${f(p[0])} ${f(p[1])} ${m(i)}` }
  return s + 'Z'
}
export function linhaLisa(pts) {
  let s = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 1; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1]; s += `Q${f(p[0])} ${f(p[1])} ${f((p[0] + q[0]) / 2)} ${f((p[1] + q[1]) / 2)}` }
  const u = pts[pts.length - 1]
  return s + `L${f(u[0])} ${f(u[1])}`
}
/** Bordas esquerda e direita de uma espinha com a largura larg(0..1). */
export function bordas(esp, larg) {
  const n = esp.length, E = [], D = []
  for (let i = 0; i < n; i++) {
    const a = esp[Math.max(0, i - 1)], b = esp[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, w = larg(i / (n - 1)) / 2
    E.push([esp[i][0] - (dy / L) * w, esp[i][1] + (dx / L) * w]); D.push([esp[i][0] + (dy / L) * w, esp[i][1] - (dx / L) * w])
  }
  return [E, D]
}
/** Fita com pontas arredondadas. */
export const fita = (esp, larg) => { const [E, D] = bordas(esp, larg); return liso(E.concat(D.reverse())) }
/** Manga ou calça: fita com as pontas retas (a barra da roupa). */
export function manga(esp, larg) {
  const [E, D] = bordas(esp, larg), ida = linhaLisa(E), volta = linhaLisa(D.reverse())
  return ida + 'L' + volta.slice(1) + 'Z'
}
/** Listras atravessadas na roupa, de u0 a u1. */
export function listras(esp, larg, n, grossura = 0.5) {
  let s = ''
  for (let i = 0; i < n; i++) { const a = (i + 0.25) / n, t = trecho(esp, a, Math.min(1, a + grossura / n), 2); s += manga(t, (u) => larg(lerp(a, a + grossura / n, u)) + 1) }
  return s
}

/** Estrela de quatro pontas. */
export const brilho = (x, y, r) => `M${f(x)} ${f(y - r)}Q${f(x + r * 0.14)} ${f(y - r * 0.14)} ${f(x + r)} ${f(y)}Q${f(x + r * 0.14)} ${f(y + r * 0.14)} ${f(x)} ${f(y + r)}Q${f(x - r * 0.14)} ${f(y + r * 0.14)} ${f(x - r)} ${f(y)}Q${f(x - r * 0.14)} ${f(y - r * 0.14)} ${f(x)} ${f(y - r)}Z`
/** Estrela de cinco pontas gordinha. */
export function estrela(r, dentro = 0.52, n = 5) {
  return liso(Array.from({ length: n * 4 }, (_, i) => { const a = (i / (n * 4)) * Math.PI * 2 - Math.PI / 2, k = i % 4, q = k === 0 ? r * 1.12 : k === 2 ? r * dentro : r * (dentro + 1) / 2 * 1.02; return [Math.cos(a) * q, Math.sin(a) * q] }))
}
/** Estouro de pontas retas, desiguais. */
export function estouro(r, n = 11, dentro = 0.55, semente = 1) {
  let s = ''
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? r * dentro : r * (0.82 + 0.3 * Math.abs(Math.sin(i * 2.7 * semente))); s += (i ? 'L' : 'M') + f(Math.cos(a) * q) + ' ' + f(Math.sin(a) * q) }
  return s + 'Z'
}

let ids = 0
export const novoId = (n) => `el-${n}-${++ids}`

/** Olho: bola clara, pupila grande com brilho cortado e pálpebra da cor da pele (dá a atitude). */
export function olho(pai, { r = 24, rx = r, ry = r * 1.1, pele, pupila = 0.56, meia = 0.28, giro = 0, cor = '#fff', contorno = 0 }) {
  const g = el('g', {}, pai), id = novoId('olho')
  g.innerHTML = `<clipPath id="${id}"><ellipse rx="${rx}" ry="${ry}"/></clipPath><ellipse rx="${rx}" ry="${ry}" fill="${cor}"/>`
  const dentro = el('g', { 'clip-path': `url(#${id})` }, g), pup = grupo(dentro, `<circle r="${f(r * pupila)}" fill="${TINTA}"/><circle cx="${f(r * 0.18)}" cy="${f(-r * 0.2)}" r="${f(r * 0.17)}" fill="#fff"/>`)
  const lid = el('path', { fill: pele }, dentro), cil = traco(g, TINTA, Math.max(3, r * 0.14))
  if (contorno) el('ellipse', { rx, ry, fill: 'none', stroke: TINTA, 'stroke-width': contorno }, g)
  return {
    g,
    ver(x, y, olhar, abre = 1) {
      por(g, x, y, giro)
      por(pup, olhar[0] * rx * 0.4, olhar[1] * ry * 0.36)
      const y0 = lerp(ry * 1.02, lerp(-ry * 1.02, ry, meia), limitar(abre)), w = rx * 1.1, q = Math.abs(y0) < ry ? rx * Math.sqrt(1 - (y0 / ry) ** 2) : 0
      d(lid, `M${-w} ${-ry * 1.3}H${w}V${f(y0)}Q0 ${f(y0 + ry * 0.16)} ${-w} ${f(y0)}Z`)
      d(cil, q > 1 ? `M${f(-q)} ${f(y0)}Q0 ${f(y0 + ry * 0.16)} ${f(q)} ${f(y0)}` : `M${f(-rx * 0.8)} ${f(ry * 0.4)}Q0 ${f(ry * 1.1)} ${f(rx * 0.8)} ${f(ry * 0.4)}`)
    },
  }
}

/** Luva redonda, sem dedos, com punho e dois pespontos. A mão aponta para +x. */
export const luva = (pai, cor, punho = CREME, k = 1) => {
  grupo(pai, `<path fill="${cor}" d="M-6 -20C14 -34 52 -30 58 -2C62 26 30 38 8 32C-10 28 -16 6 -6 -20Z"/><rect x="-18" y="-24" width="20" height="54" rx="9" fill="${punho}"/><path d="M26 -14Q36 -12 40 -4M24 14Q34 14 40 8" stroke="${TINTA}" stroke-width="3.5" stroke-linecap="round" fill="none"/>`)
  return escala(pai, k)
}
function escala(pai, k) { const g = pai.lastElementChild; if (k === 1) return g; const dentro = el('g', { transform: `scale(${k})` }); while (g.firstChild) dentro.appendChild(g.firstChild); g.appendChild(dentro); return g }

/** Tênis gordo de cano médio. O bico aponta para +x e a sola fica embaixo. */
export const tenis = (pai, { cor, sola = CREME, faixa = AMARELO, k = 1 }) => {
  grupo(pai, `<path fill="${cor}" d="M-40 -52C-22 -60 12 -60 26 -50C30 -30 44 -22 66 -14C92 -6 104 6 102 24H-44C-50 0 -48 -30 -40 -52Z"/>
    <path fill="${sola}" d="M-48 18H104C108 32 104 44 94 46H-38C-50 44 -52 30 -48 18Z"/><path d="M-40 32H98" stroke="${TINTA}" stroke-width="3.5" stroke-dasharray="9 9" stroke-linecap="round"/>
    <path fill="${faixa}" d="M-46 -12C-24 -4 -8 6 -2 18H-26C-32 8 -40 2 -48 2Z"/><path d="M24 -36L42 -46M34 -26L54 -34M48 -17L66 -24" stroke="${CREME}" stroke-width="6" stroke-linecap="round"/><path d="M80 18C78 6 84 0 92 -2" stroke="${TINTA}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`)
  return escala(pai, k)
}
