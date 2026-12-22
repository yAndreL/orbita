/**
 * traco.js — ferramentas de desenho dos personagens. A linguagem é a da MANA (referência do André): massas chapadas
 * sem contorno fechado, linha fina e solta que acompanha só um pedaço da borda, membros enormes com a junta em arco,
 * sapato em meia-lua, mão da largura do braço e rosto de poucos traços. As contas são puras (tests/elenco.test.js).
 */
const NS = 'http://www.w3.org/2000/svg'
export const TINTA = '#171A3D', BRANCO = '#FFFDF6'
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

let ids = 0
export const novoId = (n) => `el-${n}-${++ids}`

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
 * Tubo de largura variável em volta de uma espinha. As pontas são redondas ('o') ou cortadas retas ('|'):
 * a: a da raiz; b: a do fim. Corte reto é como a roupa termina.
 */
export function tubo(esp, larg, { a = 'o', b = '|' } = {}) {
  const [E, D] = bordas(esp, larg), n = esp.length - 1
  const arco = (c, w, ini, volta) => Array.from({ length: 9 }, (_, i) => { const g = ini + (volta * Math.PI * (i + 1)) / 10; return [c[0] + Math.cos(g) * w, c[1] + Math.sin(g) * w] })
  const g0 = Math.atan2(esp[1][1] - esp[0][1], esp[1][0] - esp[0][0]), g1 = Math.atan2(esp[n][1] - esp[n - 1][1], esp[n][0] - esp[n - 1][0]), H = Math.PI / 2
  const ida = [...(a === 'o' ? [D[0], ...arco(esp[0], larg(0) / 2, g0 - H, -1)] : []), ...E, ...(b === 'o' ? [...arco(esp[n], larg(1) / 2, g1 + H, -1), D[n]] : [])]
  return linhaLisa(ida) + 'L' + linhaLisa([...D].reverse()).slice(1) + 'Z'
}
/** Linha fina e solta, a "caneta" por cima da cor. `vaos` interrompe o traço. */
export const LINHA = 3.4
export const risco = (pai, cor = TINTA, vaos = '', larg = LINHA) => { const e = traco(pai, cor, larg); if (vaos) e.setAttribute('stroke-dasharray', vaos); return e }
/**
 * Massa que segue uma espinha, com linhas soltas opcionais: { lado: 1 | -1, de, ate, dentro, desvio, vaos, cor }.
 * A linha corre ao longo de um lado, de `de` a `ate`, a `dentro` px da borda (negativo = fora) e vai se afastando `desvio`.
 */
export function peca(pai, cor, larg, { a, b, linhas = [] } = {}) {
  const c = forma(pai, cor), rs = linhas.map((l) => risco(pai, l.cor, l.vaos))
  return (esp) => {
    const q = tubo(esp, larg, { a, b }); d(c, q)
    linhas.forEach((l, i) => d(rs[i], linhaLisa(Array.from({ length: 15 }, (_, k) => { const u = lerp(l.de, l.ate, k / 14); return aoLado(esp, u, l.lado * (larg(u) / 2 - (l.dentro || 0) - ((l.desvio || 0) * k) / 14)) }))))
    return q
  }
}
/**
 * Calça numa forma só: duas pernas (espinhas da raiz à barra), cós em [esq, dir] e o cavalo. O vão sai liso, sem as
 * emendas de duas pernas e um quadril sobrepostos.
 */
export function calca(esq, dir, larg, cos, cavalo) {
  const [e1, d1] = bordas(esq, larg), [e2, d2] = bordas(dir, larg), n = e1.length
  const abaixo = (b, c) => { let i = 3; while (i < n * 0.4 && b[i][1] < c[1] + 8) i++; return b.slice(i) }, vao = Math.round(n * 0.42)
  return linhaLisa([cos[0], ...abaixo(e1, cos[0])]) + 'L' + linhaLisa([...[...d1.slice(vao)].reverse(), cavalo, ...e2.slice(vao)]).slice(1) + 'L' + linhaLisa([...abaixo(d2, cos[1]).reverse(), cos[1]]).slice(1) + 'Z'
}
/** Espinha curva (Bézier de um ponto) com n + 1 pontos iguais. */
export const curva = (p, c, q, n = 20) => repartir(Array.from({ length: 41 }, (_, i) => { const t = i / 40, u = 1 - t; return [0, 1].map((k) => u * u * p[k] + 2 * u * t * c[k] + t * t * q[k]) }), n)

/** Marcação com atalhos: §l = linha fina de tinta; §b = linha fina branca. */
export const arte = (pai, markup, attrs) => { const l = (c) => `fill="none" stroke="${c}" stroke-width="${LINHA}" stroke-linecap="round" stroke-linejoin="round"`; return grupo(pai, markup.replaceAll('§l', l(TINTA)).replaceAll('§b', l('#fff')), attrs) }
/** Brilho em "!": um risco grosso e um ponto. */
export const reflexo = (x, y, g = 0, k = 1, cor = '#fff') => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})"><path d="M0 0V30" stroke="${cor}" stroke-width="13" stroke-linecap="round"/><circle cy="52" r="6.5" fill="${cor}"/></g>`

/** Região recortada por um contorno que muda a cada quadro (listras, sombra): devolve [grupo, atualizar(d)]. */
export function recorte(pai) {
  const id = novoId('corte'), cp = el('clipPath', { id }, pai), p = el('path', {}, cp), g = el('g', { 'clip-path': `url(#${id})` }, pai)
  return [g, (v) => d(p, v)]
}

/**
 * Mão aberta: continua o braço na mesma largura e termina em quatro dedinhos curtos e um polegar. Aponta para +x a
 * partir do pulso (0, 0). Lado do polegar, com a palma para quem olha: mão ESQUERDA do personagem, lado 1 (o polegar fica
 * no sentido anti-horário dos dedos); mão DIREITA, lado -1. Mostrando as costas da mão, troque.
 */
export const mao = (pai, cor, { lado = 1, larg = 58, linha = TINTA } = {}) => {
  const w = larg / 2, dedo = (y, l) => `M34 ${f(y)}H${l}`
  return arte(el('g', {}, pai), `<g transform="scale(1 ${lado})" stroke-linecap="round"><path d="M12 ${f(-w + 12)}L27 ${f(-w - 13)}" stroke="${cor}" stroke-width="21"/>
    <path fill="${cor}" d="M-8 ${-w}H30C46 ${-w} 52 ${f(-w * 0.55)} 52 0C52 ${f(w * 0.55)} 46 ${w} 30 ${w}H-8Z"/><path fill="none" stroke="${cor}" stroke-width="${f(larg * 0.2)}" d="${dedo(-w * 0.76, 60)}${dedo(-w * 0.26, 69)}${dedo(w * 0.26, 67)}${dedo(w * 0.76, 58)}"/>
    <path fill="none" stroke="${linha}" stroke-width="${LINHA}" stroke-dasharray="7 7" d="M42 ${f(-w * 0.8)}C50 ${f(-w * 0.3)} 50 ${f(w * 0.3)} 42 ${f(w * 0.8)}"/><path fill="none" stroke="${linha}" stroke-width="${LINHA}" d="M9 ${f(-w * 0.1)}C20 ${f(-w * 0.02)} 24 ${f(w * 0.3)} 19 ${f(w * 0.6)}"/></g>`).parentNode
}
/** Punho fechado em volta de uma haste que passa por (28, 0): desenhe depois do objeto. */
export const punho = (pai, cor, { lado = 1, larg = 58, linha = TINTA } = {}) => {
  const w = larg / 2 + 3
  return arte(el('g', {}, pai), `<g transform="scale(1 ${lado})"><path fill="${cor}" d="M-8 ${-w + 3}H26C50 ${-w - 3} 62 ${f(-w * 0.6)} 62 0C62 ${f(w * 0.7)} 48 ${w + 3} 26 ${w}L-8 ${w - 3}Z"/>
    <path fill="none" stroke="${linha}" stroke-width="${LINHA}" stroke-linecap="round" d="M60 ${f(-w * 0.42)}H38M62 ${f(w * 0.06)}H37M58 ${f(w * 0.52)}H39"/><path d="M14 ${f(-w + 7)}L40 ${f(-w - 2)}" stroke="${cor}" stroke-width="20" stroke-linecap="round"/><path fill="none" stroke="${linha}" stroke-width="${LINHA}" stroke-linecap="round" d="M22 ${f(-w + 14)}C32 ${f(-w + 13)} 42 ${f(-w + 11)} 49 ${f(-w + 5)}"/></g>`).parentNode
}
/** Sapato em meia-lua. O tornozelo entra em (0, 0), no corte reto de cima; bico para +x; a sola toca y = PE. */
export const PE = 60
export const sapato = (pai, cor, { larg = 84, k = 1, linha = TINTA, brilha = true } = {}) => arte(el('g', {}, pai), `<g transform="scale(${k})"><path fill="${cor}" d="M${-larg / 2} -3H${larg / 2}V6C${larg / 2 + 40} 10 ${larg / 2 + 62} 32 ${larg / 2 + 62} 60H${-larg / 2}Z"/>
  <path fill="none" stroke="${linha}" stroke-width="${LINHA}" stroke-linecap="round" stroke-dasharray="58 12 200" d="M${-larg / 2 + 8} 49H${larg / 2 + 48}"/>${brilha ? `<path d="M${larg / 2 + 18} 19C${larg / 2 + 28} 22 ${larg / 2 + 36} 27 ${larg / 2 + 41} 34" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` : ''}</g>`).parentNode

/** Olho: bola branca, pupila redonda com brilho; fechado, vira um arco de linha. */
export function olho(pai, { r = 20, pupila = 0.52, cor = '#fff', linha = TINTA, tampa = '' } = {}) {
  const g = el('g', {}, pai), id = novoId('olho')
  g.innerHTML = `<clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r}" fill="${cor}"/>`
  const dentro = el('g', { 'clip-path': `url(#${id})` }, g), pup = grupo(dentro, `<circle r="${f(r * pupila)}" fill="${linha}"/><circle cx="${f(r * 0.17)}" cy="${f(-r * 0.18)}" r="${f(r * 0.16)}" fill="#fff"/>`)
  const palp = tampa ? el('path', { fill: tampa }, dentro) : null, arco = risco(pai, linha, '', 4.5)
  return {
    g,
    /** meia: quanto a pálpebra cobre (0 a 1), só com `tampa`. */
    ver(x, y, olhar, abre = 1, meia = 0.34) {
      const ab = limitar(abre); por(g, x, y, 0, 1, Math.max(0.02, ab)); g.setAttribute('opacity', ab > 0.22 ? 1 : 0)
      por(pup, olhar[0] * r * 0.38, olhar[1] * r * 0.36)
      if (palp) d(palp, `M${-r - 2} ${-r - 2}H${r + 2}V${f(-r + 2 * r * meia)}H${-r - 2}Z`)
      d(arco, ab > 0.22 ? 'M0 0' : `M${f(x - r * 0.8)} ${f(y)}Q${f(x)} ${f(y + r * 0.8)} ${f(x + r * 0.8)} ${f(y)}`); arco.setAttribute('opacity', ab > 0.22 ? 0 : 1)
    },
  }
}
/** Boca em faixa grossa, com a linha solta por dentro. `abre` deixa a faixa mais funda. */
export function sorriso(pai, cor, { larg = 58, grossa = 17, linha = TINTA } = {}) {
  const g = el('g', {}, pai), a = traco(g, cor, grossa), b = risco(g, linha)
  return { g, por(x, y, giro = 0, abre = 0) { por(g, x, y, giro); const w = larg / 2, h = 20 + abre * 16; d(a, `M${-w} 0C${f(-w * 0.6)} ${f(h)} ${f(w * 0.6)} ${f(h)} ${w} 0`); d(b, `M${f(-w * 0.86)} 3C${f(-w * 0.5)} ${f(h * 0.92 + 1)} ${f(w * 0.5)} ${f(h * 0.92 + 1)} ${f(w * 0.86)} 3`) } }
}

/* rabiscos das roupas: motivos nossos, do espaço, em linha fina */
const tr = (c, l = LINHA) => `fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"`
export const rabisco = {
  astro: (x, y, r, c) => `<path ${tr(c, 4)} d="M${x} ${y - r}V${y + r}M${f(x - r * 0.87)} ${f(y - r / 2)}L${f(x + r * 0.87)} ${f(y + r / 2)}M${f(x - r * 0.87)} ${f(y + r / 2)}L${f(x + r * 0.87)} ${f(y - r / 2)}"/>`,
  planeta: (x, y, r, c, g = -18) => `<g transform="translate(${x} ${y}) rotate(${g})" ${tr(c)}><circle r="${r}"/><path d="M${f(-r * 0.92)} ${f(-r * 0.2)}C${f(-r * 2.3)} ${f(r * 0.3)} ${f(-r * 1.7)} ${f(r * 0.75)} 0 ${f(r * 0.5)}C${f(r * 1.7)} ${f(r * 0.2)} ${f(r * 2.3)} ${f(-r * 0.4)} ${f(r * 0.92)} ${f(-r * 0.3)}"/></g>`,
  cometa: (x, y, k, c, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})" ${tr(c)}><circle r="11"/><path d="M-20 -7H-58M-22 3H-80M-19 12H-46"/></g>`,
  mola: (x, y, k, c, g = 0) => `<path transform="translate(${x} ${y}) rotate(${g}) scale(${k})" ${tr(c)} d="M-34 0C-26 -20 -14 -20 -14 0S-2 20 4 0S18 -20 24 0S34 14 38 4"/>`,
  raio: (x, y, k, c, g = 0) => `<path transform="translate(${x} ${y}) rotate(${g}) scale(${k})" ${tr(c)} d="M-40 14L-22 -16L-8 14L8 -18L22 14L40 -14"/>`,
  ponto: (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
}
