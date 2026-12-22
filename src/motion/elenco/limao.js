/** Limão: Zuzu surfa numa rodela de limão; Tito flutua com uma boia na cintura, tomando a lata de canudinho. */
import { TINTA, f, lerp, mix, rad, onda, el, forma, traco, por, d, Mola, trecho, anguloFim, aoLado, liso, linhaLisa, brilho, novoId, repartir, membro, LINHA, risco, peca, calca, curva, arte, reflexo, recorte, mao, PE, sapato, olho, sorriso, rabisco, BRANCO } from './traco.js'

const CORAL = '#F24B33', VINHO = '#B9281C', ROSA = '#F891BE', ROSA2 = '#E8508F', AMARELO = '#FFD45E', MARINHO = '#2A3583', VERDE = '#2E7A38', VERDE2 = '#1F5A2A', MEIO = '#7CC142', POLPA = '#DDF38A', CEU = '#8CC4FA', PESSEGO = '#FFB184'

/** Gomos da rodela vista de lado (raios rx, ry). */
function gomos(rx, ry, n) {
  let s = ''
  const P = (a, r) => [Math.cos(a) * rx * r, Math.sin(a) * ry * r]
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.2, b = a + (Math.PI * 2) / n, g = 0.07, pts = [P((a + b) / 2, 0.12)]
    for (let k = 0; k <= 5; k++) pts.push(P(lerp(a + g, b - g, k / 5), 0.94))
    s += liso([pts[0], mix(pts[0], pts[1], 0.5), ...pts.slice(1), mix(pts[0], pts[6], 0.5)])
  }
  return s
}

export function zuzu(svg) {
  const bolhas = [0, 1, 2, 3].map((i) => ({ e: el('circle', { r: [30, 13, 7, 20][i], fill: 'none', stroke: TINTA, 'stroke-width': LINHA }, svg), i }))
  const est = arte(svg, `<path fill="${BRANCO}" d="${brilho(556, 128, 28)}"/><path §l stroke-dasharray="26 9 60" d="M562 104Q564 120 584 128"/>`)
  const mar = forma(svg, MEIO), espuma = traco(svg, BRANCO, 17), risco1 = risco(svg, VERDE, '90 16 34 14 180 20')
  const cena = el('g', { transform: 'translate(20 58) scale(.93)' }, svg)
  // braço de trás
  const LB = (u) => lerp(80, 64, u)
  const bracoE = peca(cena, ROSA, LB, { linhas: [{ lado: 1, de: 0.7, ate: 0.95, dentro: 5 }] }), maoE = mao(cena, ROSA, { lado: -1, larg: 64 }), mangaE = peca(cena, CORAL, (u) => lerp(92, 82, u), { linhas: [{ lado: -1, de: 0.3, ate: 0.95, dentro: -4, desvio: 9, vaos: '60 11 20 9 90' }] })
  // a rodela
  const prancha = arte(cena, `<path fill="${VERDE2}" d="M-284 0C-284 46 -170 96 0 96C170 96 284 46 284 0Z"/><ellipse rx="284" ry="62" fill="${VERDE}"/><ellipse cy="-2" rx="258" ry="50" fill="${BRANCO}"/><path fill="${POLPA}" transform="translate(0 -2)" d="${gomos(244, 45, 9)}"/><path §b stroke-dasharray="120 16 30 14 200" d="M-236 44C-160 74 -70 82 30 82"/><path §l stroke-dasharray="70 14 26 12 120" d="M292 6C284 44 210 74 120 90"/>`)
  // os sapatos vêm antes: a barra da calça cai por cima deles
  const LP = (u) => lerp(132, 98, u), pes = [0, 1].map(() => sapato(cena, AMARELO, { larg: 86 }))
  // tronco: moletom com rabiscos; a calça começa num corte reto
  const LT = (u) => lerp(176, 218, u)
  const tronco = peca(cena, CORAL, LT), [estampa, corta] = recorte(cena), rab = arte(estampa, `${rabisco.planeta(-34, 78, 25, VINHO)}${rabisco.astro(-58, 18, 13, AMARELO)}${rabisco.cometa(58, 122, 0.85, ROSA, -28)}${rabisco.raio(-34, 136, 0.9, VINHO, -10)}${rabisco.mola(-6, 34, 0.7, ROSA, 16)}${rabisco.astro(34, 88, 11, AMARELO)}${rabisco.ponto(-92, 112, 6, ROSA)}${rabisco.ponto(6, 112, 5, AMARELO)}`)
  const calcas = forma(cena, MARINHO), fios = [risco(cena, TINTA, '150 14 30 12 160'), risco(cena, TINTA, '96 12 26 10 160')], costas = risco(cena, TINTA, '120 14 34 12 220')
  // cabeça
  const cab = el('g', {}, cena), ant = [0, 1].map(() => ({ l: traco(cab, TINTA, 5), b: arte(cab, `<circle r="19" fill="${AMARELO}"/><path §l d="M-15 -14C-6 -25 10 -26 19 -15"/>`), x: new Mola(0, 90, 5), y: new Mola(0, 90, 5) }))
  arte(cab, `<path fill="${ROSA}" d="M-96 6C-98 -52 -56 -84 2 -84C62 -84 98 -50 96 4C94 56 56 82 -2 82C-60 82 -94 56 -96 6Z"/><circle cx="-93" cy="16" r="21" fill="${ROSA}"/><path §l d="M-100 9L-89 22M-88 9L-101 22"/><path §l stroke-dasharray="80 13 24 10 140" d="M20 -90C70 -86 104 -52 103 2C102 30 92 52 74 66"/><path §l d="M-64 34C-60 44 -48 47 -40 41M74 30C70 41 59 45 50 40"/><ellipse cx="-52" cy="26" rx="17" ry="12" fill="${ROSA2}" opacity=".55"/><ellipse cx="66" cy="22" rx="17" ry="12" fill="${ROSA2}" opacity=".55"/>`)
  const olhos = [olho(cab, { r: 23, tampa: ROSA2 }), olho(cab, { r: 23, tampa: ROSA2 }), olho(cab, { r: 28, tampa: ROSA2 })], boca = sorriso(cab, CORAL, { larg: 74, grossa: 21 })
  // braço da frente
  const bracoD = peca(cena, ROSA, LB, { linhas: [{ lado: -1, de: 0.72, ate: 0.96, dentro: 5 }] }), maoD = mao(cena, ROSA, { lado: 1, larg: 64 }), mangaD = peca(cena, CORAL, (u) => lerp(92, 78, u), { linhas: [{ lado: 1, de: 0.02, ate: 0.96, dentro: 1, desvio: -6, vaos: '96 12 26 10 160' }, { lado: -1, de: 0.4, ate: 0.8, dentro: 9, cor: VINHO }] })
  const atraso = new Mola(0, 40, 6)

  return (t, dt, { olhar, ac, pisca }) => {
    const m = onda(t, 2.6), sobe = -ac * 40, incl = -8 + m * 3.2 - ac * 5, C = [286, 748 + m * 8 + sobe], bal = atraso.passo(m, dt)
    bolhas.forEach(({ e, i }) => { const q = (t * 0.16 + i * 0.27) % 1; e.setAttribute('cx', f([484, 540, 470, 556][i] + onda(t, 2.8, i * 2) * 8)); e.setAttribute('cy', f(700 - q * 560)); e.setAttribute('opacity', f(Math.min(1, Math.sin(q * Math.PI) * 4))) })
    por(est, 0, onda(t, 3.4) * 7)
    // a onda de refri
    const crista = (x) => 836 + Math.sin(x / 92 + t * 2.4) * 11 + Math.sin(x / 41 - t * 1.7) * 4, pts = []
    for (let x = -620; x <= 430; x += 25) pts.push([x, crista(x)])
    d(espuma, linhaLisa(pts.slice(0, -1))); d(risco1, linhaLisa(pts.slice(20, -2).map(([x, y]) => [x, y + 30 + Math.sin(x / 60) * 6])))
    d(mar, linhaLisa([...pts, [500, crista(430) + 30], [560, 930], [620, 1080], [650, 2400], [-620, 2400]]) + 'Z')
    por(prancha, ...C, incl)
    const co = Math.cos(rad(incl)), si = Math.sin(rad(incl)), na = (x, y) => [C[0] + x * co - y * si, C[1] + x * si + y * co]
    const H = [262 + bal * 6, C[1] - 236 + bal * 6 - ac * 4], T = [240 - bal * 12, H[1] - 196 + ac * 6], esp = curva(T, [T[0] - 26 - bal * 6, (T[1] + H[1]) / 2], H, 22)
    const q = tronco(trecho(esp, 0, 0.81, 20)); corta(q); por(rab, T[0] - 6, T[1] + 14, -4 - bal * 3)
    d(costas, linhaLisa(Array.from({ length: 13 }, (_, i) => aoLado(esp, 0.06 + i * 0.06, LT(i / 13) / 2 + 5 - i * 0.7))))
    // pernas: joelhos dobrados para fora, e a barra cobre a boca do sapato
    const pernas = [[-1, na(-128, -PE + 2)], [1, na(132, -PE + 2)]].map(([v, a], i) => { por(pes[i], a[0], a[1], incl, v, 1); const e = membro([H[0] + v * 42, H[1] + 6], [a[0], a[1]], 118, 106, -v, 78); return repartir([...e, [e.fim[0] + (e.fim[0] - e[21][0]) * 0.55, e.fim[1] + 13]], 26) })
    const cos1 = aoLado(esp, 0.8, LT(0.8) / 2 + 1), cos2 = aoLado(esp, 0.8, -LT(0.8) / 2 - 1); d(calcas, calca(pernas[0], pernas[1], LP, [cos1, cos2], [H[0] + 2, H[1] + 78]))
    d(fios[0], linhaLisa(Array.from({ length: 15 }, (_, k) => { const u = 0.14 + k * 0.056; return aoLado(pernas[1], u, -LP(u) / 2 - 5 + k * 0.9) }))); d(fios[1], linhaLisa(Array.from({ length: 13 }, (_, k) => { const u = 0.26 + k * 0.055; return aoLado(pernas[0], u, LP(u) / 2 + 4 - k * 0.7) })))
    // braços de quem se equilibra: ombro no canto do tronco e cotovelo para baixo
    const eE = membro([T[0] - 52, T[1] + 26], [T[0] - 196 + bal * 8, T[1] - 52 - bal * 20 - ac * 40], 108, 104, -1, 62), eD = membro([T[0] + 58, T[1] + 30], [T[0] + 236 - bal * 6, T[1] - 22 + bal * 24 - ac * 56], 116, 108, 1, 66)
    bracoE(eE); mangaE(trecho(eE, 0, 0.6, 14)); por(maoE, ...eE.fim, anguloFim(eE)); bracoD(eD); mangaD(trecho(eD, 0, 0.6, 14)); por(maoD, ...eD.fim, anguloFim(eD))
    const K = [T[0] + 30 - bal * 4, T[1] - 104]; por(cab, ...K, 4 + bal * 4 - ac * 6)
    ant.forEach((a, i) => { const s = i ? 1 : -1, x = a.x.passo(s * 62 + bal * 16 + 6, dt), y = a.y.passo(-146 - ac * 12 + m * 5, dt); d(a.l, `M${s * 30} -80Q${f(s * 32)} ${f(y + 40)} ${f(x)} ${f(y)}`); por(a.b, x, y) })
    const ab = pisca(0); olhos[0].ver(-44, -14, olhar, ab); olhos[1].ver(52, -14, olhar, ab); olhos[2].ver(4, -30, olhar, pisca(1), 0.26)
    boca.por(6, 34, -3, 0.35 + ac * 0.9)
  }
}

export function tito(svg) {
  const est = arte(svg, `<path fill="${BRANCO}" d="${brilho(668, 700, 30)}"/><path fill="${AMARELO}" d="${brilho(206, 732, 22)}"/>`)
  const fatia = arte(svg, `<path fill="${VERDE2}" transform="translate(9 11)" d="M-98 0A98 98 0 0 0 98 0Z"/><path fill="${VERDE}" d="M-98 0A98 98 0 0 0 98 0Z"/><path fill="${BRANCO}" d="M-81 0A81 81 0 0 0 81 0Z"/><path fill="${POLPA}" d="M-67 7H-9L-38 55A67 67 0 0 1 -67 7ZM67 7H9L38 55A67 67 0 0 0 67 7ZM0 15L28 61A67 67 0 0 1 -28 61Z"/><path §l stroke-dasharray="54 11 22 10 200" d="M-104 6A104 104 0 0 0 20 104"/>`)
  const cena = el('g', {}, svg)
  const LP = (u) => lerp(110, 88, u), RX = 266, RY = 106, IX = 152, IY = 46, DY = -15
  const pernas = [0, 1].map((i) => ({ p: peca(cena, BRANCO, LP, { linhas: [{ lado: i ? -1 : 1, de: 0.36, ate: 0.95, dentro: -4, desvio: 11, vaos: '60 12 20 10 90' }, { lado: i ? 1 : -1, de: 0.72, ate: 0.94, dentro: 14 }] }), s: sapato(cena, MARINHO, { larg: 104, k: 1, linha: CEU }) }))
  const setor = (a, b) => { const g = [], h = []; for (let i = 0; i <= 8; i++) { const u = lerp(a, b, i / 8); g.push(`${f(Math.cos(u) * RX)} ${f(Math.sin(u) * RY)}`); h.unshift(`${f(Math.cos(u) * IX)} ${f(Math.sin(u) * IY + DY)}`) } return `M${g.join('L')}L${h.join('L')}Z` }
  const gomosBoia = (ini, fim) => { let s = ''; for (let i = ini; i < fim; i++) { const c = i % 2 ? CORAL : AMARELO; s += `<path fill="${c}" stroke="${c}" stroke-width="1" d="${setor((i / 12) * 2 * Math.PI, ((i + 1) / 12) * 2 * Math.PI)}"/>` } return s }
  const boiaTras = arte(cena, `${gomosBoia(0, 12)}<ellipse cy="${DY}" rx="${IX}" ry="${IY}" fill="${VINHO}"/><path §l stroke-dasharray="60 14 26 12 200" d="M${-RX - 5} -10A${RX + 5} ${RY + 5} 0 0 1 -120 -99"/>`)
  // braço que acena vai atrás do corpo
  const LB = (u) => lerp(94, 74, u)
  const bracoD = peca(cena, BRANCO, LB, { linhas: [{ lado: 1, de: 0.22, ate: 0.93, dentro: -4, desvio: 9, vaos: '90 12 24 10 120' }, { lado: -1, de: 0.74, ate: 0.9, dentro: 12 }] }), punhoD = peca(cena, CEU, () => 80, { a: '|' }), maoD = mao(cena, CORAL, { lado: 1, larg: 70, linha: TINTA })
  const corpo = arte(cena, `<path fill="${BRANCO}" d="M-116 -150C-126 -60 -128 30 -120 130H124C130 30 126 -60 112 -150C70 -196 -74 -196 -116 -150Z"/><path fill="${CEU}" d="M-124 34C-50 58 56 58 127 34L127 62C56 86 -50 86 -124 62Z"/><rect x="-22" y="-66" width="112" height="66" rx="17" fill="${MARINHO}"/><circle cx="4" cy="-42" r="10" fill="${AMARELO}"/><circle cx="34" cy="-42" r="10" fill="${CORAL}"/><circle cx="64" cy="-42" r="10" fill="${ROSA}"/><path §b d="M-2 -19C10 -28 20 -10 32 -19S56 -10 68 -19"/>
    <path §l stroke-dasharray="110 13 30 11 200" d="M122 -110C132 -40 134 40 128 110"/><path §l stroke-dasharray="30 10 60" d="M-90 -96C-98 -60 -100 -30 -100 0"/>${rabisco.astro(78, -106, 11, CORAL)}`)
  const frente = arte(cena, `${gomosBoia(0, 6)}<path §l stroke-dasharray="210 16 40 13 260 18 60" d="M${RX + 4} 12A${RX + 4} ${RY + 4} 0 0 1 ${-RX - 2} 14"/><path §l stroke-dasharray="70 12 160" stroke-opacity=".9" d="M${IX - 8} 6A${IX} ${IY + 4} 0 0 1 -60 32"/>${reflexo(-204, 14, -62, 0.95)}`)
  // cabeça: capacete aberto, com o rosto dentro
  const cab = el('g', {}, cena), antena = traco(cab, TINTA, 5), bola = arte(cab, `<circle r="21" fill="${AMARELO}"/><path §l d="M-17 -15C-7 -27 11 -28 21 -16"/>`), idv = novoId('visor')
  arte(cab, `<circle cx="112" cy="6" r="31" fill="${CEU}"/><circle r="122" fill="${BRANCO}"/><circle cx="-112" cy="8" r="31" fill="${CEU}"/><path §l d="M-112 8C-106 2 -118 -4 -122 8C-126 24 -100 26 -98 8C-97 -4 -104 -14 -116 -13"/><path §l stroke-dasharray="150 14 34 12 160" d="M28 -126C88 -114 130 -60 128 4C127 38 114 66 96 88"/>
    <ellipse cx="4" cy="4" rx="91" ry="85" fill="${MARINHO}"/><clipPath id="${idv}"><ellipse cx="4" cy="4" rx="91" ry="85"/></clipPath><g clip-path="url(#${idv})"><path fill="${PESSEGO}" d="M-74 24C-76 -34 -44 -66 6 -66C58 -66 86 -34 84 22C82 74 52 104 4 104C-44 104 -72 76 -74 24Z"/></g>`)
  const rosto = el('g', { 'clip-path': `url(#${idv})` }, cab), olhos = [olho(rosto, { r: 21 }), olho(rosto, { r: 21 })]
  const nariz = arte(rosto, `<path §l d="M-7 -16C-10 4 -14 18 -1 20C10 21 12 10 5 6"/><path §l d="M-58 22C-56 33 -45 37 -36 31M66 22C64 33 53 37 44 31"/><ellipse cx="-48" cy="28" rx="15" ry="10" fill="${CORAL}" opacity=".45"/><ellipse cx="57" cy="28" rx="15" ry="10" fill="${CORAL}" opacity=".45"/>`), boca = sorriso(rosto, CORAL, { larg: 54, grossa: 16 })
  // braço da lata: braço, palma por trás, canudo, lata e por cima só as pontas dos dedos e o polegar
  const bracoE = peca(cena, BRANCO, LB, { linhas: [{ lado: -1, de: 0.1, ate: 0.94, dentro: -4, desvio: 9, vaos: '120 13 30 11 160' }, { lado: 1, de: 0.7, ate: 0.92, dentro: 12 }] }), punhoE = peca(cena, CEU, () => 80, { a: '|' })
  const palma = arte(cena, `<path fill="${CORAL}" d="M-37 34C-58 10 -62 -36 -46 -58C-30 -74 34 -76 50 -56C64 -34 58 12 37 34Z"/>`), canudo = traco(cena, BRANCO, 13), canudoL = el('path', { fill: 'none', stroke: CORAL, 'stroke-width': 13, 'stroke-dasharray': '11 13' }, cena)
  const lata = arte(cena, `<path fill="${VERDE2}" d="M-36 -78H36L45 -64V64L36 76H-36L-45 64V-64Z"/><rect x="-45" y="-54" width="90" height="108" fill="${POLPA}"/><path fill="#DDE3EE" d="M-36 -86H36L40 -74H-40Z"/><circle cx="4" cy="-10" r="22" fill="${VERDE}"/><path d="M-30 4C-22 12 20 0 38 -22" stroke="${AMARELO}" stroke-width="7" stroke-linecap="round" fill="none"/><path §l stroke-dasharray="36 90" d="M50 -62V62"/><path d="M-32 -40V-8" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`)
  const dedos = arte(cena, `<path stroke="${CORAL}" stroke-width="17" stroke-linecap="round" d="M-54 -38H-37M-56 -18H-34M-55 2H-36M-51 21H-38"/><path stroke="${CORAL}" stroke-width="23" stroke-linecap="round" d="M56 26C54 10 46 -6 33 -20"/><path §l d="M66 6C61 -8 53 -21 43 -31M25 -22C27 -28 32 -31 38 -29"/>`)
  const pend = new Mola(0, 26, 4), am = new Mola(0, 80, 5)

  return (t, dt, { olhar, ac, pisca }) => {
    const b = onda(t, 4.2), giro = b * 2.4 + 2, B = [440, 588 + onda(t, 4.2, 0.8) * 10]
    por(est, 0, onda(t, 3.6) * 8); por(fatia, 246, 156 + onda(t, 3.1) * 8, -22 + onda(t, 5) * 7)
    const co = Math.cos(rad(giro)), si = Math.sin(rad(giro)), em = (x, y) => [B[0] + x * co - y * si, B[1] + x * si + y * co], sobe = -ac * 8
    por(boiaTras, ...B, giro); por(frente, ...B, giro); por(corpo, ...em(0, -92 + sobe), giro * 0.8)
    pernas.forEach(({ p, s }, i) => { const v = i ? 1 : -1, chute = onda(t, 2.1, i * Math.PI) * 24, q = em(v * 72, 46), e = membro(q, [q[0] + v * 34 + chute * 0.6, q[1] + 156 - Math.abs(chute) * 0.3], 92, 88, -v, 62); p(e); por(s, e.fim[0], e.fim[1], anguloFim(e) - 90, v, 1) })
    const p = pend.passo(b * 5, dt), K = em(p * 0.6, -322 + sobe), gc = giro + p * 0.9 - ac * 5; por(cab, ...K, gc)
    const ax = am.passo(-p * 3 - olhar[0] * 3, dt); d(antena, `M0 -118Q0 -150 ${f(ax)} -172`); por(bola, ax, -184, ax * 2)
    const ab = ac > 0.5 ? 0 : pisca(0); olhos[0].ver(-24, -16, olhar, ab); olhos[1].ver(36, -16, olhar, ab); por(nariz, 5 + olhar[0] * 3, 0); boca.por(8 + olhar[0] * 3, 42, 0, 0.1 + 0.3 * (1 - ac))
    // braço que acena: mão esquerda, palma para a gente, polegar para o lado da cabeça
    const ace = onda(t, 1.5) * 13, eD = membro(em(82, -176 + sobe), [B[0] + 204 + ace, B[1] - 366], 116, 110, 1, 66); bracoD(eD); punhoD(trecho(eD, 0.86, 1, 3)); por(maoD, ...eD.fim, anguloFim(eD) + ace * 0.7)
    // braço da lata: mão direita, a palma abraça a lata por trás e o polegar aparece do lado do corpo
    const g = Math.min(1, ac), alvo = [B[0] - lerp(212, 196, g), B[1] - lerp(150, 182, g)], eE = membro(em(-78, -176 + sobe), [alvo[0] + 4, alvo[1] + 34], 112, 104, -1, 60); bracoE(eE); punhoE(trecho(eE, 0.86, 1, 3))
    const gl = -4 + p * 0.6 + g * 8, L = [eE.fim[0] - 2, eE.fim[1] - 34]; por(palma, ...L, gl); por(lata, L[0], L[1] - 24, gl); por(dedos, ...L, gl)
    const r = rad(gl), topo = [L[0] + Math.sin(r) * 106 - 4, L[1] - 24 - Math.cos(r) * 82], cg = Math.cos(rad(gc)), sg = Math.sin(rad(gc)), M = [K[0] - 18 * cg - 46 * sg, K[1] - 18 * sg + 46 * cg]
    const cd = `M${f(topo[0])} ${f(topo[1])}C${f(topo[0] + 4)} ${f(topo[1] - 62)} ${f(M[0] - 110)} ${f(M[1] - 14)} ${f(M[0])} ${f(M[1])}`; d(canudo, cd); d(canudoL, cd)
  }
}
