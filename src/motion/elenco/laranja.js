/** Laranja: Sol dança de patins, de macacão boca de sino; Jupi é Júpiter bamboleando o próprio anel. */
import { TINTA, f, lerp, rad, onda, el, forma, traco, por, d, Mola, trecho, anguloFim, aoLado, linhaLisa, brilho, novoId, membro, LINHA, risco, peca, curva, arte, reflexo, mao, punho, PE, sapato, olho, sorriso, rabisco, BRANCO } from './traco.js'

const CORAL = '#EE4430', TIJOLO = '#B92E1C', AMARELO = '#FFDB66', MARINHO = '#2A3583', CEU = '#8CC4FA', AZUL = '#5E9BEA', ROSA = '#F891BE', PESSEGO = '#FFD0A6'

/** Coroa de raios pontudos e desiguais. */
function coroa(n, r0, r1, sem) {
  let s = ''
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? r0 : r1 * (0.84 + 0.24 * Math.abs(Math.sin(i * sem))); s += `${i ? 'L' : 'M'}${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}` }
  return s + 'Z'
}

export function sol(svg) {
  const globo = el('g', {}, svg), R = 70, idg = novoId('globo')
  arte(globo, `<path d="M0 ${-R}V-1400" stroke="${TINTA}" stroke-width="${LINHA}"/><path fill="${MARINHO}" d="M-14 ${-R - 12}H14V${-R + 6}H-14Z"/><clipPath id="${idg}"><circle r="${R}"/></clipPath><circle r="${R}" fill="${AZUL}"/>`)
  const fac = el('g', { 'clip-path': `url(#${idg})` }, globo), claras = forma(fac, BRANCO), azuis = forma(fac, CEU), grade = traco(fac, MARINHO, 2.6)
  arte(globo, `<path §l stroke-dasharray="110 14 26 11 200" d="M${R + 6} -8A${R + 6} ${R + 6} 0 0 1 -30 ${R - 1}"/>`)
  const luzes = [[388, 96, 24], [548, 240, 30], [70, 610, 22]].map(([x, y, r], i) => ({ g: arte(svg, `<path fill="${BRANCO}" d="${brilho(0, 0, r)}"/>`), x, y, i }))
  const rastro = arte(svg, `<path §b stroke-dasharray="80 14 200" d="M-10 880H170"/><path §b stroke-dasharray="40 12 200" d="M30 862H120"/>`)
  const cena = el('g', {}, svg)
  const patim = () => { const g = sapato(cena, MARINHO, { larg: 104, linha: CEU }), r = [-34, 6, 46, 86].map((x) => ({ x, g: arte(g, `<circle r="19" fill="${ROSA}"/><circle r="7" fill="${BRANCO}"/><path §l d="M-13 -2A13 13 0 0 1 3 -12.5"/>`) })); return { g, r } }
  const LB = (u) => lerp(92, 74, u), LP = (u) => (u < 0.5 ? lerp(126, 98, u / 0.5) : lerp(98, 150, Math.pow((u - 0.5) / 0.5, 1.3)))
  // braço de trás, solto para baixo
  const bracoE = peca(cena, BRANCO, LB, { linhas: [{ lado: 1, de: 0.2, ate: 0.95, dentro: -4, desvio: 10, vaos: '100 12 26 10 160' }] }), maoE = mao(cena, AMARELO, { lado: 1, larg: 64 })
  const pA = patim(), pB = patim()
  const nesga = (pai) => [forma(pai, CEU), risco(pai, MARINHO)]
  const pernaB = peca(cena, BRANCO, LP, { linhas: [{ lado: -1, de: 0.08, ate: 0.95, dentro: -5, desvio: 12, vaos: '140 13 30 12 200' }] }), nB = nesga(cena)
  const pernaA = peca(cena, BRANCO, LP, { linhas: [{ lado: 1, de: 0.3, ate: 0.96, dentro: -4, desvio: 10, vaos: '100 13 26 11 200' }] }), nA = nesga(cena)
  const LT = (u) => lerp(184, 176, u) - 26 * Math.sin(u * Math.PI)
  const tronco = peca(cena, BRANCO, LT, { b: 'o', linhas: [{ lado: 1, de: 0.12, ate: 0.8, dentro: -4, desvio: 6, vaos: '90 12 26 10 160' }] }), cinto = peca(cena, CORAL, () => 164, { a: '|' })
  const fivela = arte(cena, `<circle r="25" fill="${AMARELO}"/><path §l d="M-12 6L-4 -12L4 4L13 -10"/>`)
  const bracoD = peca(cena, BRANCO, LB, { linhas: [{ lado: 1, de: 0.02, ate: 0.95, dentro: -2, desvio: 6, vaos: '120 12 30 10 160' }] }), maoD = mao(cena, AMARELO, { lado: 1, larg: 64 })
  const peito = arte(cena, `<path fill="${AMARELO}" d="M-38 -4L6 124L44 -4Z"/><path fill="${CEU}" d="M-36 -26L-94 6L-62 84L-40 62L6 132L-22 8Z"/><path fill="${CEU}" d="M38 -26L92 0L70 80L46 60L6 132L26 8Z"/><path §l stroke-dasharray="60 11 90" d="M-88 14L-60 76L-42 58"/><path §l d="M20 40C24 36 30 38 30 44"/>${rabisco.astro(-66, 122, 11, CORAL)}${rabisco.mola(74, 112, 0.6, AZUL, 18)}${rabisco.ponto(-44, 150, 5, AZUL)}`)
  const coroaG = el('g', {}, cena), raios2 = forma(coroaG, CORAL, coroa(13, 92, 178, 2.7)), raios1 = forma(coroaG, AMARELO, coroa(12, 88, 142, 1.9))
  const cab = el('g', {}, cena)
  arte(cab, `<circle r="98" fill="${AMARELO}"/><path §l stroke-dasharray="140 14 30 12 200" d="M34 -98C82 -82 108 -40 102 10C98 44 82 70 56 88"/><path §l d="M-70 30C-68 42 -56 47 -46 41M78 26C76 38 65 43 55 38"/>`)
  const oculos = arte(cab, `<path d="M-6 -22C2 -30 10 -30 18 -22" fill="none" stroke="${CORAL}" stroke-width="11"/><path fill="${CORAL}" d="M-94 -42L-4 -36C-2 8 -20 28 -50 26C-82 24 -96 0 -94 -42ZM104 -46L14 -36C14 8 32 28 62 24C94 20 106 -4 104 -46Z"/><path fill="${TINTA}" d="M-82 -30L-16 -26C-16 2 -28 16 -50 14C-72 12 -82 -4 -82 -30ZM92 -34L26 -26C28 2 40 16 62 13C82 10 92 -6 92 -34Z"/><path §b d="M-66 -20L-74 2M-50 -19L-62 8M44 -20L36 2M60 -21L48 9"/>`)
  const nariz = arte(cab, `<path §l d="M2 4C-4 18 -6 30 6 31C16 32 18 22 11 18"/>`), boca = sorriso(cab, CORAL, { larg: 74, grossa: 22 })
  const peso = new Mola(0, 45, 8)

  return (t, dt, { olhar, ac }) => {
    por(globo, 482 + onda(t, 5) * 5, 138, onda(t, 5) * 1.5)
    let g = '', c = '', a2 = ''
    const lat = [-1, -0.62, -0.21, 0.21, 0.62, 1].map((v) => Math.sin(v) * R * 1.08), n = 8, gi = (t * 0.35) % 1, Q = Math.floor(t * 0.35), X = (k, y) => Math.sin(((k + gi) / n - 0.5) * Math.PI) * Math.sqrt(Math.max(0, R * R - y * y))
    lat.forEach((y) => { const w = Math.sqrt(Math.max(0, R * R - y * y)); g += `M${f(-w)} ${f(y - 2)}Q0 ${f(y + 9)} ${f(w)} ${f(y - 2)}` })
    for (let k = 0; k < n; k++) {
      g += 'M' + lat.map((y) => `${f(X(k, y))} ${f(y + 3)}`).join('L')
      for (let j = 0; j < 5; j++) { const h = ((k - Q + 800) * 7 + j * 5) % 9; if (h > 3) continue; const q = `M${f(X(k, lat[j]))} ${f(lat[j] + 3)}L${f(X(k + 1, lat[j]))} ${f(lat[j] + 3)}L${f(X(k + 1, lat[j + 1]))} ${f(lat[j + 1] + 3)}L${f(X(k, lat[j + 1]))} ${f(lat[j + 1] + 3)}Z`; if (h < 2) c += q; else a2 += q }
    }
    d(grade, g); d(claras, c || 'M0 0'); d(azuis, a2 || 'M0 0'); luzes.forEach((q) => por(q.g, q.x, q.y, 0, 0.72 + 0.28 * onda(t, 1.6, q.i * 1.7)))
    const bat = onda(t, 1.5), quica = Math.abs(onda(t, 1.5, 0.4)), v = peso.passo(bat, dt); por(rastro, onda(t, 1.5) * 12, 0)
    const H = [232 + v * 12, 566 + quica * 8 - ac * 6], T = [186 - v * 16 - ac * 12, 372 + quica * 5], esp = curva(T, [T[0] - 10, (T[1] + H[1]) / 2 + 10], H, 22)
    // pernas: uma apoia, a outra chuta para a frente
    const eA = membro([H[0] - 34, H[1] + 26], [158, 772], 112, 100, 1, 84), eB = membro([H[0] + 44, H[1] + 14], [446 + ac * 26 + onda(t, 3) * 6, 704 - ac * 64 + onda(t, 3, 1) * 8], 150, 140, -1, 104)
    ;[[pernaB, pB, nB, eB, 1], [pernaA, pA, nA, eA, -1]].forEach(([p, s, [cor, l], e, vira]) => {
      p(e); const ang = vira > 0 ? anguloFim(e) - 90 : 0; por(s.g, e.fim[0], e.fim[1], ang, vira, 1); s.r.forEach((w) => por(w.g, w.x, 70, t * 170))
      const ab = trecho(e, 0.52, 1, 8), A = [], B = []; ab.forEach((_, i) => { const u = i / 8; A.push(aoLado(ab, u, -34 * u)); B.push(aoLado(ab, u, 34 * u)) }); d(cor, linhaLisa(A) + 'L' + linhaLisa(B.reverse()).slice(1) + 'Z'); d(l, linhaLisa(A.slice(2).map((p, i) => [p[0], p[1]])))
    })
    tronco(esp); cinto(trecho(esp, 0.78, 0.92, 4)); const cx = aoLado(esp, 0.85, -26); por(fivela, ...cx, -v * 5)
    const inc = (Math.atan2(H[1] - T[1], H[0] - T[0]) * 180) / Math.PI - 90; por(peito, T[0] + 10, T[1] - 52, inc)
    const eE = membro([T[0] - 52, T[1] + 6], [T[0] - 118 + bat * 10, T[1] + 196 - bat * 14 - ac * 40], 112, 104, 1, 60); bracoE(eE); por(maoE, ...eE.fim, anguloFim(eE))
    const sob = Math.min(1, 0.55 + 0.4 * onda(t, 3, 0.6) + ac * 0.6), eD = membro([T[0] + 78, T[1] + 24], [T[0] + 232 + Math.sin(sob * Math.PI) * 20, T[1] + lerp(70, -118, sob)], 116, 112, 1, 66); bracoD(eD); por(maoD, ...eD.fim, anguloFim(eD))
    const K = [T[0] + 26 - v * 5, T[1] - 132]; por(cab, ...K, -5 - v * 5); por(coroaG, ...K, t * 7 % 360); por(raios1, 0, 0, -t * 15 % 360)
    raios2.setAttribute('transform', `scale(${(1 + 0.035 * onda(t, 0.75) + ac * 0.07).toFixed(3)})`)
    por(oculos, olhar[0] * 5, olhar[1] * 3 - ac * 7); por(nariz, 2 + olhar[0] * 4, 0); boca.por(8 + olhar[0] * 3, 50, -5, 0.4 + ac * 0.8)
  }
}

export function jupi(svg) {
  const R = 204, RX = 304, RY = 74
  const fatia = arte(svg, `<circle cx="9" cy="11" r="66" fill="${TIJOLO}"/><circle r="66" fill="${CORAL}"/><circle r="55" fill="${BRANCO}"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path transform="rotate(${f(i * 51.43)})" fill="#FF8A2B" d="M0 -8L17 -40C10 -49 -10 -49 -17 -40Z"/>`).join('')}<path §l stroke-dasharray="70 12 26 10 200" d="M-71 -6A71 71 0 0 0 30 64"/>`)
  const est = arte(svg, `<path fill="${BRANCO}" d="${brilho(196, 372, 28)}"/><path fill="${BRANCO}" d="${brilho(668, 760, 24)}"/>`)
  const cena = el('g', {}, svg)
  const meia = (s) => (s > 0 ? `M${RX} 0A${RX} ${RY} 0 0 1 ${-RX} 0` : `M${-RX} 0A${RX} ${RY} 0 0 1 ${RX} 0`)
  const anel = (g, s) => arte(g, `<path d="${meia(s)}" fill="none" stroke="${s > 0 ? CEU : AZUL}" stroke-width="42"/><path d="${meia(s)}" fill="none" stroke="${BRANCO}" stroke-width="8"/>`)
  const tras = el('g', {}, cena); anel(tras, -1)
  const LP = () => 42, pernas = [0, 1].map((i) => ({ p: peca(cena, ROSA, LP, { linhas: [{ lado: i ? -1 : 1, de: 0.3, ate: 0.94, dentro: -5, desvio: 7, vaos: '80 12 20 10 120' }] }), m: [0, 1, 2].map(() => peca(cena, BRANCO, LP, { a: '|' })), s: sapato(cena, MARINHO, { larg: 60, linha: CEU }) }))
  const bracos = [0, 1].map((i) => peca(cena, ROSA, () => 46, { linhas: [{ lado: i ? 1 : -1, de: 0.2, ate: 0.92, dentro: -5, desvio: 8, vaos: '70 11 20 9 120' }] }))
  const luas = [0, 1].map((i) => arte(cena, `<path d="M0 22V-64" stroke="${MARINHO}" stroke-width="13" stroke-linecap="round"/><g transform="translate(0 -96)"><circle r="45" fill="${i ? BRANCO : AMARELO}"/><path §l d="M-22 -8C-22 -20 -4 -20 -4 -8S-22 4 -22 -8ZM8 16C8 6 24 6 24 16S8 26 8 16ZM12 -22L20 -18"/><path §l stroke-dasharray="50 11 200" d="M50 -4A50 50 0 0 1 4 50"/></g>`)), maos = [0, 1].map((i) => punho(cena, ROSA, { lado: i ? 1 : -1, larg: 46 }))
  const corpo = el('g', {}, cena), id = novoId('jupi')
  arte(corpo, `<clipPath id="${id}"><circle r="${R}"/></clipPath><circle r="${R}" fill="${PESSEGO}"/>`)
  const dentro = el('g', { 'clip-path': `url(#${id})` }, corpo), faixas = [[-92, 34, '#FF9A63'], [14, 24, BRANCO], [82, 50, CORAL], [150, 70, TIJOLO]].map(([y, h, c]) => ({ y, h, p: forma(dentro, c) })), fios = [risco(dentro, TIJOLO, '90 14 30 12 240'), risco(dentro, TIJOLO, '40 12 120 14 200')]
  arte(dentro, `<path fill="${MARINHO}" d="M-230 -118C-110 -164 110 -164 230 -118V-166C110 -212 -110 -212 -230 -166Z"/><path §b stroke-width="6" d="M-220 -138C-110 -182 110 -182 220 -138"/><path §b stroke-width="6" d="M-220 -152C-110 -196 110 -196 220 -152"/>`)
  arte(corpo, `<path §l stroke-dasharray="220 16 40 13 260" d="M126 -170C188 -128 222 -62 214 12C208 72 182 122 144 158"/>${reflexo(-158, -74, 26, 0.95)}<path §l d="M-126 34C-122 50 -106 56 -92 48M134 30C130 46 114 52 102 44"/>`)
  const olhos = [0, 1].map(() => olho(corpo, { r: 35, tampa: CORAL })), sobr = risco(corpo, TINTA, '', 5), nariz = arte(corpo, `<path §l d="M-8 -18C-14 4 -20 24 -2 26C12 28 16 14 6 8"/>`)
  const boca = arte(corpo, `<ellipse rx="66" ry="44" fill="#E3281C"/><ellipse cy="2" rx="40" ry="22" fill="#5A0F1E"/><path fill="#fff" d="M-34 -9C-14 -20 14 -20 34 -9C14 -3 -14 -3 -34 -9Z"/><path §l stroke-dasharray="90 12 24 10 200" d="M-58 -28C-34 -54 40 -54 62 -24"/><path d="M-46 -20C-38 -28 -30 -32 -20 -34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`)
  const frenteA = el('g', {}, cena); anel(frenteA, 1); arte(frenteA, `<path §l stroke-dasharray="190 16 40 12 280" d="M${RX - 30} 52A${RX + 26} ${RY + 26} 0 0 1 -220 62"/>`)
  const atraso = new Mola(0, 40, 6)

  return (t, dt, { olhar, ac, pisca }) => {
    const volta = 1.7, w = (t / volta) * Math.PI * 2, bx = Math.cos(w), by = Math.sin(w)
    por(est, 0, onda(t, 3.3) * 7); por(fatia, 226, 720 + onda(t, 3) * 8, t * 14 % 360)
    const C = [446 + bx * 13, 418 + by * 6 - ac * 14], g = atraso.passo(-bx * 4, dt); por(corpo, ...C, g)
    const N = [446 - bx * 26, 492 + by * 8 - ac * 7], ga = -9 + by * 5; por(tras, ...N, ga); por(frenteA, ...N, ga)
    faixas.forEach(({ y, h, p }, i) => { const k = onda(t, 5, i) * 9, z = 16 * (i % 2 ? 1 : -1); d(p, `M-230 ${f(y + k)}C-120 ${f(y - 24 + z - k)} 90 ${f(y + 26 + z + k)} 230 ${f(y - k)}V${f(y + h + k)}C100 ${f(y + h + 28 - k)} -110 ${f(y + h - 18 + k)} -230 ${f(y + h - k)}Z`) })
    fios.forEach((e, i) => { const y = [-32, 62][i], k = onda(t, 5, i + 2) * 8; d(e, `M-214 ${f(y + k)}C-120 ${f(y - 20)} 90 ${f(y + 24 + k)} 214 ${f(y - k)}`) })
    ;[-1, 1].forEach((s, i) => {
      const e = membro([C[0] + s * 74, C[1] + 168], [446 + s * 100, 800 - PE - 6 - Math.max(0, s * by - 0.5) * 34], 98, 96, -s, 46); pernas[i].p(e); pernas[i].m.forEach((m, k) => m(trecho(e, 0.56 + k * 0.15, 0.62 + k * 0.15, 3))); por(pernas[i].s, e.fim[0], e.fim[1], 0, s, 1)
      const bate = onda(t, volta / 2, i * Math.PI) * 12, b = membro([C[0] + s * 172, C[1] - 76], [C[0] + s * (198 + ac * 6), C[1] - 196 - ac * 14 + bate * 0.4], 80, 74, s, 40); bracos[i](b)
      const am = -90 - s * (6 - bate * 0.9), r = rad(am); por(maos[i], ...b.fim, am); por(luas[i], b.fim[0] + Math.cos(r) * 28, b.fim[1] + Math.sin(r) * 28, s * 20 + bate * 1.2)
    })
    const ab = pisca(0); olhos[0].ver(-52, -42, olhar, ab, 0.32); olhos[1].ver(60, -42, olhar, ab, 0.32); por(nariz, 6 + olhar[0] * 4, -4)
    d(sobr, `M-90 ${f(-94 - ac * 8)}Q-58 ${f(-112 - ac * 10)} -26 ${f(-96 - ac * 8)}M30 ${f(-96 - ac * 8)}Q64 ${f(-112 - ac * 10)} 96 ${f(-94 - ac * 8)}`)
    por(boca, 6 + olhar[0] * 3, 74, -4, 1 - ac * 0.05, 0.86 + ac * 0.3 + 0.05 * onda(t, volta))
  }
}
