/**
 * traco.js — ferramentas de desenho dos personagens: membros com cinemática inversa, molas, roupas que
 * acompanham o membro, luvas, tênis e olhos com pálpebra. As contas são puras (tests/elenco.test.js).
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

/** Estrela de quatro pontas. */
export const brilho = (x, y, r) => `M${f(x)} ${f(y - r)}Q${f(x + r * 0.14)} ${f(y - r * 0.14)} ${f(x + r)} ${f(y)}Q${f(x + r * 0.14)} ${f(y + r * 0.14)} ${f(x)} ${f(y + r)}Q${f(x - r * 0.14)} ${f(y + r * 0.14)} ${f(x - r)} ${f(y)}Q${f(x - r * 0.14)} ${f(y - r * 0.14)} ${f(x)} ${f(y - r)}Z`
/** Estrela de cinco pontas gordinha. */
export function estrela(r, dentro = 0.52, n = 5) {
  return liso(Array.from({ length: n * 4 }, (_, i) => { const a = (i / (n * 4)) * Math.PI * 2 - Math.PI / 2, k = i % 4, q = k === 0 ? r * 1.12 : k === 2 ? r * dentro : r * (dentro + 1) / 2 * 1.02; return [Math.cos(a) * q, Math.sin(a) * q] }))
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


/* ---------- desenho com contorno (rodada 12) ----------
 * Regras: todo volume tem o mesmo contorno de tinta; o que está atrás é desenhado antes; a perna entra pelo
 * cano do tênis e a mão entra pelo punho (o calçado e a luva vêm por cima da ponta do membro). */
export const LINHA = 6
const TRACO = `stroke="${TINTA}" stroke-width="${LINHA}" stroke-linejoin="round" stroke-linecap="round"`
/** Forma com contorno. */
export const vol = (pai, fill, caminho = '') => el('path', { fill, d: caminho, stroke: TINTA, 'stroke-width': LINHA, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, pai)
/** Marcação com atalhos: §c = contorno cheio, §l = linha interna fina. */
export const arte = (pai, markup, attrs) => grupo(pai, markup.replaceAll('§c', TRACO).replaceAll('§l', `fill="none" stroke="${TINTA}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"`), attrs)

/** Membro com a junta arredondada: reta, arco de círculo e reta. O arco nunca é mais fechado que `raio`. */
export function osso(o, junta, fim, raio = 40, n = 24) {
  const A = [o[0] - junta[0], o[1] - junta[1]], B = [fim[0] - junta[0], fim[1] - junta[1]], la = Math.hypot(...A) || 1, lb = Math.hypot(...B) || 1
  const u = [A[0] / la, A[1] / la], v = [B[0] / lb, B[1] / lb], beta = Math.acos(limitar(u[0] * v[0] + u[1] * v[1], -1, 1))
  const pts = [o]
  if (beta > 3.05 || beta < 0.05) pts.push(junta)
  else {
    const mn = Math.min(la, lb), T = Math.min(Math.max(raio / Math.tan(beta / 2), 0.55 * mn), 0.92 * mn), R = T * Math.tan(beta / 2), m = [u[0] + v[0], u[1] + v[1]], lm = Math.hypot(...m), k = R / Math.sin(beta / 2) / lm
    const c = [junta[0] + m[0] * k, junta[1] + m[1] * k], p1 = [junta[0] + u[0] * T, junta[1] + u[1] * T], p2 = [junta[0] + v[0] * T, junta[1] + v[1] * T]
    const a1 = Math.atan2(p1[1] - c[1], p1[0] - c[0]); let da = Math.atan2(p2[1] - c[1], p2[0] - c[0]) - a1
    while (da > Math.PI) da -= 2 * Math.PI
    while (da < -Math.PI) da += 2 * Math.PI
    for (let i = 0; i <= 14; i++) pts.push([c[0] + Math.cos(a1 + (da * i) / 14) * R, c[1] + Math.sin(a1 + (da * i) / 14) * R])
  }
  pts.push(fim)
  return repartir(pts, n)
}
/** Mesma linha, com n + 1 pontos à mesma distância. */
export function repartir(pts, n) {
  const ac = [0]; for (let i = 1; i < pts.length; i++) ac.push(ac[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  const L = ac[ac.length - 1]; let k = 0
  return Array.from({ length: n + 1 }, (_, i) => { const q = (L * i) / n; while (k < pts.length - 2 && ac[k + 1] < q) k++; return mix(pts[k], pts[k + 1], (q - ac[k]) / (ac[k + 1] - ac[k] || 1)) })
}
/** Dois ossos + junta arredondada, de o até perto de alvo. Devolve a espinha e o fim de verdade. */
export function membro(o, alvo, a, b, lado = 1, raio = 40) { const j = doisOssos(o, alvo, a, b, lado); const e = osso(o, j.junta, j.fim, raio); e.junta = j.junta; e.fim = j.fim; return e }

/**
 * Tubo de largura variável. Devolve `cheio` (a cor) e `linha` (o contorno). O contorno pode começar aberto na
 * raiz, para a manga nascer do tronco sem uma bola desenhada: `e` e `d` dizem onde cada lado começa
 * (−1 = no topo da ponta redonda, 0 = na raiz, 0.2 = a 20% do membro). `barra`: a ponta tem linha.
 * `reta`: a raiz é reta (meia, punho, polaina) em vez de redonda.
 */
export function tubo(esp, larg, { e = -1, d: dd = -1, barra = true, reta = false } = {}) {
  const [E, D] = bordas(esp, larg), n = esp.length - 1, nc = 6, r = larg(0) / 2, o = esp[0]
  const dir = Math.atan2(esp[1][1] - o[1], esp[1][0] - o[0]), arco = (s) => Array.from({ length: nc }, (_, i) => { const a = dir + Math.PI - (s * (Math.PI / 2) * i) / nc; return [o[0] + Math.cos(a) * r, o[1] + Math.sin(a) * r] })
  if (reta) return { cheio: linhaLisa(E) + 'L' + linhaLisa([...D].reverse()).slice(1) + 'Z', linha: linhaLisa(E) + (barra ? 'L' : 'M') + linhaLisa([...D].reverse()).slice(1) + `L${f(E[0][0])} ${f(E[0][1])}` }
  const LE = arco(1).concat(E), LD = arco(-1).concat(D), de = (v) => (v < 0 ? Math.round((1 + v) * nc) : nc + Math.round(v * n))
  const inv = [...LD].reverse(), junta = (q, w, liga) => linhaLisa(q) + (liga ? 'L' : 'M') + linhaLisa(w).slice(1)
  return { cheio: junta(LE, inv, true) + 'Z', linha: junta(LE.slice(de(e)), inv.slice(0, inv.length - de(dd)), barra) }
}
/** Peça de roupa ou de corpo que segue uma espinha: cor + contorno. */
export function peca(pai, cor, larg, op) {
  const c = forma(pai, cor), l = traco(pai, TINTA, LINHA)
  return (esp) => { const r = tubo(esp, larg, op); d(c, r.cheio); d(l, r.linha); return r.cheio }
}
/** Calça ou bermuda numa peça só: duas pernas (espinhas da raiz até a barra), cós em [esq, dir] e o cavalo. */
export function calca(esq, dir, larg, cos, cavalo) {
  const [e1, d1] = bordas(esq, larg), [e2, d2] = bordas(dir, larg), k = 3
  // descendo, a borda E fica à esquerda de quem olha a tela
  // a borda de fora só começa depois do cós, senão sobra uma ponta por cima da cintura
  const abaixo = (b, c) => { let i = k; while (i < b.length * 0.4 && b[i][1] < c[1] + 8) i++; return b.slice(i) }
  const fora1 = [cos[0], ...abaixo(e1, cos[0])], dentro1 = [...d1.slice(k + 5)].reverse(), dentro2 = e2.slice(k + 5), fora2 = abaixo(d2, cos[1]).reverse()
  return linhaLisa(fora1) + 'L' + linhaLisa([...dentro1, cavalo, ...dentro2]).slice(1) + 'L' + linhaLisa([...fora2, cos[1]]).slice(1) + 'Z'
}
/** Região recortada por um contorno que muda a cada quadro (listras, sombra): devolve [grupo, atualizar(d)]. */
export function recorte(pai) {
  const id = novoId('corte'), cp = el('clipPath', { id }, pai), p = el('path', {}, cp), g = el('g', { 'clip-path': `url(#${id})` }, pai)
  return [g, (v) => d(p, v)]
}

/** Luva: mão redonda com polegar, sem dedos. Aponta para +x e nasce do punho em (0, 0). lado −1 vira o polegar. */
export const luva = (pai, cor, { punho = CREME, lado = 1, k = 1 } = {}) => arte(el('g', {}, pai), `<g transform="scale(${k} ${k * lado})">
  <path §c fill="${cor}" d="M-2 -20C2 -24 5 -30 7 -38C11 -56 31 -58 34 -43C35 -38 34 -34 32 -30C52 -34 70 -22 71 0C72 22 54 35 32 34C17 33 5 28 -2 20Z"/><path §l d="M32 -30C30 -25 27 -22 23 -20"/>
  ${punho ? `<rect §c x="-17" y="-26" width="22" height="52" rx="10" fill="${punho}"/>` : ''}</g>`).parentNode
/** Mão fechada em volta de algo (a barra passa por (32, 0), na vertical). Desenhe depois do objeto. */
export const punhoFechado = (pai, cor, { punho = CREME, lado = 1, k = 1 } = {}) => arte(el('g', {}, pai), `<g transform="scale(${k} ${k * lado})">
  <path §c fill="${cor}" d="M-2 -20C8 -32 24 -36 40 -34C58 -32 66 -18 65 2C64 22 54 34 36 35C18 36 6 30 -2 20Z"/><path §l d="M63 -8C54 -10 48 -9 43 -6M64 8C55 6 49 7 44 10"/>
  <path §c fill="${cor}" d="M8 -20C16 -32 34 -40 46 -34C55 -29 50 -18 41 -17C33 -16 27 -13 22 -8"/>
  ${punho ? `<rect §c x="-17" y="-26" width="22" height="52" rx="10" fill="${punho}"/>` : ''}</g>`).parentNode

/** Tênis de cano médio. O tornozelo entra em (0, 0), no meio do cano; bico para +x; a sola toca y = 66. */
export const PE = 66
export const tenis = (pai, { cor, sola = CREME, faixa = AMARELO, cadarco = CREME, k = 1 }) => arte(el('g', {}, pai), `<g transform="scale(${k})">
  <path §c fill="${cor}" d="M-31 -8C-32 14 -39 30 -39 50H91C93 34 80 25 62 20C45 15 33 6 30 -8C14 -3 -14 -3 -31 -8Z"/>
  <path fill="${faixa}" stroke="${TINTA}" stroke-width="4.5" stroke-linejoin="round" d="M-36 28C-20 28 -8 36 -4 50H-39C-39 42 -38 35 -36 28Z"/><path §l d="M66 50C64 38 70 28 78 27"/>
  <path fill="none" stroke="${TINTA}" stroke-width="13" stroke-linecap="round" d="M24 15L41 6M39 26L55 16"/><path fill="none" stroke="${cadarco}" stroke-width="6" stroke-linecap="round" d="M24 15L41 6M39 26L55 16"/>
  <rect §c x="-45" y="45" width="142" height="21" rx="10" fill="${sola}"/></g>`).parentNode
