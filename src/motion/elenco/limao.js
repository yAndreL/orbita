/** Limão: Zuzu surfa numa rodela de limão; Tito flutua com uma boia na cintura, tomando a lata de canudinho. */
import { TINTA, f, lerp, mix, rad, onda, el, forma, traco, por, d, Mola, trecho, anguloFim, liso, brilho, novoId, olho, vol, arte, membro, peca, calca, recorte, luva, punhoFechado, PE, tenis, CREME, ROSA, AMARELO } from './traco.js'

const PELE = '#FF6BA8', PELE2 = '#E0418A', AZUL = '#3E63E8', VERDE = '#4C9A2E', VERDE2 = '#2F6B22', POLPA = '#D9F07E'

/** Rodela vista de lado: gomos calculados em perspectiva (raios rx, ry). */
function gomos(rx, ry, n, r0, r1) {
  let s = ''
  const P = (a, r) => [Math.cos(a) * rx * r, Math.sin(a) * ry * r]
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.2, b = a + (Math.PI * 2) / n, g = 0.06, m = (a + b) / 2, pts = []
    pts.push(P(m, r0))
    for (let k = 0; k <= 5; k++) pts.push(P(lerp(a + g, b - g, k / 5), r1))
    s += liso([pts[0], mix(pts[0], pts[1], 0.5), ...pts.slice(1), mix(pts[0], pts[6], 0.5)])
  }
  return s
}

export function zuzu(svg) {
  const fundo = arte(svg, `<path fill="none" stroke="${CREME}" stroke-width="9" stroke-linecap="round" d="M-30 858C60 872 150 868 240 846M20 892C100 900 190 892 268 872"/>`)
  const estrelas = arte(svg, `<path §c fill="${AMARELO}" d="${brilho(494, 452, 30)}"/><path §c fill="${CREME}" d="${brilho(44, 168, 24)}"/><circle §c cx="96" cy="470" r="10" fill="${ROSA}"/>`)
  const cena = el('g', {}, svg)
  // a rodela (prancha)
  const prancha = el('g', {}, cena)
  arte(prancha, `<path §c fill="${VERDE2}" d="M-262 0C-262 40 -262 34 -258 44C-222 92 -100 112 0 112C100 112 222 92 258 44C262 34 262 40 262 0Z"/><path d="M-226 62C-180 84 -110 95 -50 98" fill="none" stroke="${VERDE}" stroke-width="10" stroke-linecap="round"/>
    <ellipse §c rx="262" ry="72" fill="${VERDE}"/><ellipse rx="236" ry="60" fill="${CREME}"/><path fill="${POLPA}" d="${gomos(222, 54, 9, 0.12, 0.94)}"/>`)

  const larg = (u) => lerp(50, 42, u), pernas = [0, 1].map(() => peca(cena, PELE, larg, { barra: false }))
  const meias = [0, 1].map(() => peca(cena, CREME, () => 50, { barra: false, reta: true }))
  const pes = [0, 1].map(() => tenis(cena, { cor: '#6B4BE0' }))
  const bracoE = peca(cena, PELE, (u) => lerp(46, 36, u), { barra: false }), maoE = luva(cena, CREME, { punho: AMARELO, lado: -1 }), mangaE = peca(cena, AZUL, (u) => lerp(62, 66, u))
  const bracoD = peca(cena, PELE, (u) => lerp(46, 36, u), { barra: false }), maoD = luva(cena, CREME, { punho: AMARELO }), mangaD = peca(cena, AZUL, (u) => lerp(62, 66, u))
  const pescoco = peca(cena, PELE2, () => 62, { barra: false })
  const camisa = forma(cena, CREME), [dentro, corta] = recorte(cena), listra = forma(dentro, AZUL), contorno = traco(cena, TINTA, 6), gola = traco(cena, TINTA, 6)
  const bermuda = vol(cena, AMARELO), faixas = [0, 1].map(() => peca(cena, '#6B4BE0', () => 76, { reta: true })), enfeite = arte(cena, `<path §l d="M-68 2Q0 16 68 2M-9 12Q-12 26 -18 36M9 12Q12 24 14 32"/>`)
  const cabeca = el('g', {}, cena), antenas = [0, 1].map(() => { const a = traco(cabeca, TINTA, 22), b = traco(cabeca, PELE, 11), c = arte(cabeca, `<circle §c r="21" fill="${AMARELO}"/><circle cx="-6" cy="-7" r="5" fill="#fff"/>`); return { a, b, c, m: new Mola(0, 90, 5), n: new Mola(0, 90, 5) } })
  const idc = novoId('zuzu')
  arte(cabeca, `<clipPath id="${idc}"><path d="M0 -96C78 -96 128 -52 128 8C128 66 74 100 0 100C-74 100 -128 66 -128 8C-128 -52 -78 -96 0 -96Z"/></clipPath>
    <path fill="${PELE}" d="M0 -96C78 -96 128 -52 128 8C128 66 74 100 0 100C-74 100 -128 66 -128 8C-128 -52 -78 -96 0 -96Z"/><g clip-path="url(#${idc})"><path fill="${PELE2}" d="M-140 40C-90 96 60 104 120 -60L160 60L60 140H-140Z" opacity=".55"/><path d="M-100 -26C-90 -54 -66 -72 -40 -78" fill="none" stroke="#FFB3D2" stroke-width="14" stroke-linecap="round"/></g>
    <path §c fill="none" d="M0 -96C78 -96 128 -52 128 8C128 66 74 100 0 100C-74 100 -128 66 -128 8C-128 -52 -78 -96 0 -96Z"/>`)
  const olhos = [olho(cabeca, { r: 30, ry: 32, pele: PELE2, contorno: 5, meia: 0.22, giro: -4 }), olho(cabeca, { r: 30, ry: 32, pele: PELE2, contorno: 5, meia: 0.22, giro: 4 }), olho(cabeca, { r: 38, ry: 41, pele: PELE2, contorno: 5, meia: 0.18 })]
  const boca = el('g', {}, cabeca), idb = novoId('boca')
  arte(boca, `<clipPath id="${idb}"><path d="M-56 0C-30 10 30 10 56 0C52 40 28 54 0 54C-28 54 -52 40 -56 0Z"/></clipPath><path fill="${TINTA}" d="M-56 0C-30 10 30 10 56 0C52 40 28 54 0 54C-28 54 -52 40 -56 0Z"/><g clip-path="url(#${idb})"><ellipse cx="2" cy="56" rx="32" ry="20" fill="#FF8FB9"/><path d="M-60 -8C-30 6 30 6 60 -8V12C30 24 -30 24 -60 12Z" fill="#fff"/></g><path §c fill="none" d="M-56 0C-30 10 30 10 56 0C52 40 28 54 0 54C-28 54 -52 40 -56 0Z"/>`)
  const atraso = new Mola(0, 40, 6)

  return (t, dt, { olhar, ac, pisca }) => {
    const mar = onda(t, 2.6), sobe = -ac * 24, incl = -9 + mar * 3.5 - ac * 3, cx = 292, cy = 742 + mar * 9 + sobe
    por(prancha, cx, cy, incl); por(fundo, 0, onda(t, 2.6, 0.6) * 5); por(estrelas, 0, onda(t, 3.4) * 7)
    const co = Math.cos(rad(incl)), si = Math.sin(rad(incl)), naPrancha = (x, y) => [cx + x * co - y * si, cy + x * si + y * co]
    // o corpo agacha com a onda; no pulo, encolhe as pernas
    const bal = atraso.passo(mar, dt), H = [cx + bal * 6, cy - 206 + bal * 7 - ac * 8], T = [H[0] + 8 - bal * 14, H[1] - 164]
    const pes0 = [naPrancha(-138, -PE + 6), naPrancha(134, -PE + 4)]
    ;[[-32, 1], [32, -1]].forEach(([x, lado], i) => {
      const e = membro([H[0] + x, H[1] + 8], pes0[i], 112, 104, lado, 46); pernas[i](e); meias[i](trecho(e, 0.8, 1, 5))
      por(pes[i], pes0[i][0], pes0[i][1], incl, i ? 1 : -1, 1)
      e.i = i; e.b = trecho(e, 0, 0.5, 14); pes0[i].e = e
    })
    d(bermuda, calca(pes0[0].e.b, pes0[1].e.b, (u) => lerp(78, 74, u), [[H[0] - 69, H[1] - 22], [H[0] + 69, H[1] - 22]], [H[0], H[1] + 48]))
    pes0.forEach((q, i) => faixas[i](trecho(q.e, 0.45, 0.53, 3)))
    por(enfeite, H[0], H[1])
    const cam = liso([[T[0] - 34, T[1] - 2], [T[0] - 80, T[1] + 10], [T[0] - 82, T[1] + 60], [H[0] - 66, H[1] - 60], [H[0] - 70, H[1] - 8], [H[0], H[1] - 2], [H[0] + 70, H[1] - 8], [H[0] + 66, H[1] - 60], [T[0] + 82, T[1] + 60], [T[0] + 80, T[1] + 10], [T[0] + 34, T[1] - 2]])
    d(camisa, cam); corta(cam); d(contorno, cam)
    let li = ''; for (let i = 0; i < 5; i++) { const a = mix(T, H, 0.17 + i * 0.185), k = 7 + bal * 3; li += `M${f(a[0] - 100)} ${f(a[1] - k)}Q${f(a[0])} ${f(a[1] + 12)} ${f(a[0] + 100)} ${f(a[1] - 7)}v17Q${f(a[0])} ${f(a[1] + 29)} ${f(a[0] - 100)} ${f(a[1] + 17 - k)}Z` } d(listra, li)
    d(gola, `M${f(T[0] - 36)} ${f(T[1] + 1)}Q${f(T[0])} ${f(T[1] + 30)} ${f(T[0] + 36)} ${f(T[1] + 1)}`)
    pescoco([[T[0], T[1] + 12], [T[0] + 1, T[1] - 20], [T[0] + 2, T[1] - 52]])
    // braços abertos para equilibrar
    const eE = membro([T[0] - 66, T[1] + 36], [H[0] - 186 + bal * 8, H[1] - 196 - bal * 18 - ac * 40], 88, 84, -1, 44), eD = membro([T[0] + 66, T[1] + 36], [H[0] + 206, H[1] - 216 + bal * 20 - ac * 36], 92, 88, 1, 44)
    bracoE(eE); por(maoE, ...eE.fim, anguloFim(eE)); mangaE(trecho(eE, 0, 0.36, 8)); bracoD(eD); por(maoD, ...eD.fim, anguloFim(eD)); mangaD(trecho(eD, 0, 0.36, 8))
    const cab = [T[0] + 4 - bal * 5, T[1] - 118], giro = -3 + bal * 4 - ac * 4
    por(cabeca, cab[0], cab[1], giro)
    antenas.forEach((q, i) => {
      const s = i ? 1 : -1, x = q.m.passo(s * 92 + bal * 16, dt), y = q.n.passo(-168 - ac * 16 + mar * 6, dt), c = `M${s * 44} -84Q${f(s * 50)} ${f(y + 46)} ${f(x)} ${f(y)}`
      d(q.a, c); d(q.b, c); por(q.c, x, y)
    })
    const o = [olhar[0], olhar[1]]
    olhos[0].ver(-68, -18, o, pisca(0)); olhos[1].ver(72, -18, o, pisca(0)); olhos[2].ver(2, -36, o, pisca(1))
    por(boca, 2, 24, 0, 1, 0.92 + ac * 0.25)
  }
}

export function tito(svg) {
  const BOIA = [430, 560], RX = 246, RY = 100, IX = 146, IY = 44, IDY = -14
  const est = arte(svg, `<path §c fill="${AMARELO}" d="${brilho(664, 676, 28)}"/><path §c fill="${ROSA}" d="${brilho(676, 470, 20)}"/><circle §c cx="232" cy="700" r="10" fill="${CREME}"/>`)
  const fatia = arte(svg, `<g transform="rotate(-20)"><path §c fill="${VERDE}" d="M-86 0A86 86 0 0 0 86 0Z"/><path fill="${CREME}" d="M-72 3A72 72 0 0 0 72 3Z"/><path fill="${POLPA}" d="M-60 9H-8L-34 50A58 58 0 0 1 -60 9ZM60 9H8L34 50A58 58 0 0 0 60 9ZM0 16L25 56A60 60 0 0 1 -25 56Z"/></g>`)
  const cena = el('g', {}, svg)
  // mochila, pernas (por baixo da boia), boia inteira, corpo, frente da boia, braços
  const pernas = [0, 1].map(() => peca(cena, CREME, (u) => lerp(74, 62, u), { barra: false }))
  const dobras = [0, 1].map(() => traco(cena, TINTA, 4.5))
  const botas = [0, 1].map(() => arte(cena, `<path §c fill="${ROSA}" d="M-46 34H78C94 34 98 44 96 56C95 66 88 70 78 70H-38C-50 70 -54 62 -52 50Z"/><path §c fill="${TINTA}" d="M-38 -14H36C38 -4 44 2 58 6C80 12 92 22 92 42C60 48 -10 48 -48 42C-50 20 -40 6 -38 -14Z"/><rect §c x="-44" y="-26" width="86" height="22" rx="11" fill="${AZUL}"/><path d="M26 14L48 22" stroke="${CREME}" stroke-width="7" stroke-linecap="round"/>`))
  const setor = (rx, ry, ix, iy, idy, a, b) => { const pt = (r, q, w, y) => { const g = []; for (let i = 0; i <= 8; i++) { const u = lerp(a, b, w ? 1 - i / 8 : i / 8); g.push(`${f(Math.cos(u) * r)} ${f(Math.sin(u) * q + y)}`) } return g.join('L') }; return `M${pt(rx, ry, 0, 0)}L${pt(ix, iy, 1, idy)}Z` }
  const boiaMarkup = (so) => { let s = '', n = 12, de = so ? 0 : 0, ate = so ? n / 2 : n; for (let i = de; i < ate; i++) s += `<path fill="${i % 2 ? ROSA : CREME}" stroke="${i % 2 ? ROSA : CREME}" stroke-width="1" d="${setor(RX, RY, IX, IY, IDY, (i / n) * 2 * Math.PI, ((i + 1) / n) * 2 * Math.PI)}"/>`; return s }
  const boiaTras = arte(cena, `<ellipse §c rx="${RX}" ry="${RY}" fill="${CREME}"/>${boiaMarkup(false)}<ellipse §c rx="${RX}" ry="${RY}" fill="none"/><ellipse §c cy="${IDY}" rx="${IX}" ry="${IY}" fill="${VERDE2}"/>`)
  const mochila = arte(cena, `<rect §c x="-122" y="-96" width="244" height="120" rx="42" fill="${ROSA}"/>`)
  const bD = peca(cena, CREME, (u) => lerp(66, 54, u), { barra: false }), mD = luva(cena, ROSA, { punho: AZUL, lado: -1 }), bE = peca(cena, CREME, (u) => lerp(66, 54, u), { barra: false })
  const corpo = el('g', {}, cena)
  arte(corpo, `<path §c fill="${CREME}" d="M-84 -84C-104 -40 -104 40 -98 96H98C104 40 104 -40 84 -84Z"/><path d="M-97 26C-40 44 40 44 97 26" fill="none" stroke="${TINTA}" stroke-width="22"/><path d="M-97 26C-40 44 40 44 97 26" fill="none" stroke="${AZUL}" stroke-width="11"/>
    <rect §c x="-52" y="-48" width="104" height="54" rx="14" fill="${TINTA}"/><circle cx="-28" cy="-28" r="9" fill="${AMARELO}"/><circle cx="0" cy="-28" r="9" fill="${ROSA}"/><circle cx="28" cy="-28" r="9" fill="#4FD1D9"/><path d="M-30 -8H30" stroke="${CREME}" stroke-width="6" stroke-linecap="round"/>`)
  const frente = arte(cena, `${boiaMarkup(true)}<path fill="${TINTA}" opacity=".16" d="M${RX} 0A${RX} ${RY} 0 0 1 ${-RX} 0C-190 86 190 86 ${RX} 0Z"/><path §c fill="none" d="M${RX} 0A${RX} ${RY} 0 0 1 ${-RX} 0"/><path §c fill="none" d="M${IX} ${IDY}A${IX} ${IY} 0 0 1 ${-IX} ${IDY}"/><path d="M-196 18C-180 34 -160 44 -138 52" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`)
  const cabeca = el('g', {}, cena), antena = traco(cabeca, TINTA, 12), ponta = arte(cabeca, `<circle §c r="25" fill="${AMARELO}"/><circle cx="-8" cy="-9" r="6" fill="#fff"/>`), idv = novoId('visor'), VISOR = 'M-88 -18C-88 -66 -50 -82 0 -82C50 -82 88 -66 88 -18V8C88 56 50 72 0 72C-50 72 -88 56 -88 8Z'
  arte(cabeca, `<rect §c x="-146" y="-44" width="52" height="84" rx="22" fill="${ROSA}"/><rect §c x="94" y="-44" width="52" height="84" rx="22" fill="${ROSA}"/><path §c fill="${CREME}" d="M0 -124C82 -124 126 -74 126 -4C126 68 78 112 0 112C-78 112 -126 68 -126 -4C-126 -74 -82 -124 0 -124Z"/><path d="M-92 -64C-80 -86 -62 -98 -42 -104" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path fill="${TINTA}" opacity=".13" d="M118 -46C140 40 70 112 -30 108C60 100 116 40 118 -46Z"/>
    <path §c fill="${TINTA}" d="${VISOR}"/><clipPath id="${idv}"><path d="${VISOR}"/></clipPath><g clip-path="url(#${idv})"><path fill="#33409A" d="M20 -100H52L-8 100H-40ZM66 -100H78L18 100H6Z"/></g>`)
  const olhosT = [0, 1].map(() => el('ellipse', { rx: 13, ry: 21, fill: CREME }, cabeca)), arcos = traco(cabeca, CREME, 9), bochechas = arte(cabeca, `<ellipse cx="-62" cy="26" rx="15" ry="10" fill="${ROSA}"/><ellipse cx="62" cy="26" rx="15" ry="10" fill="${ROSA}"/>`), sorriso = traco(cabeca, CREME, 8)
  const canudoT = traco(cena, TINTA, 22), canudo = traco(cena, ROSA, 10), valvula = arte(cena, `<rect §c x="-20" y="-19" width="36" height="38" rx="11" fill="${AMARELO}"/>`)
  const lata = arte(cena, `<g transform="translate(32 -44) scale(1.12)"><path §c fill="#C9D0DE" d="M-30 -66H30L38 -54V54L30 66H-30L-38 54V-54Z"/><rect x="-35" y="-50" width="70" height="100" fill="${POLPA}"/><path d="M-37 -50H37M-37 50H37" stroke="${TINTA}" stroke-width="9"/><circle cx="4" cy="-22" r="17" fill="${VERDE}"/><path d="M-20 -14C-4 -10 18 -20 28 -30" stroke="${AMARELO}" stroke-width="6" stroke-linecap="round" fill="none"/></g>`)
  const mE = punhoFechado(cena, ROSA, { punho: AZUL })
  const pend = new Mola(0, 26, 4), ant = new Mola(0, 80, 5)

  return (t, dt, { olhar, ac, pisca }) => {
    const b = onda(t, 4.2), giro = b * 2.4 + 1, B = [BOIA[0], BOIA[1] + onda(t, 4.2, 0.8) * 10]
    por(cena, 0, 0); por(est, 0, onda(t, 3.6) * 8); por(fatia, 214, 132 + onda(t, 3.1) * 8, onda(t, 5) * 8)
    const co = Math.cos(rad(giro)), si = Math.sin(rad(giro)), em = (x, y) => [B[0] + x * co - y * si, B[1] + x * si + y * co]
    por(boiaTras, ...B, giro); por(frente, ...B, giro)
    const sobe = -ac * 8, C = em(0, -46 + sobe); por(corpo, ...C, giro * 0.6); por(mochila, ...C, giro * 0.6)
    // pernas balançando debaixo da boia
    ;[-1, 1].forEach((s, i) => {
      const chute = onda(t, 2.1, i * Math.PI) * 26, q = em(s * 62, 40), alvo = [q[0] + s * 34 + chute * 0.7, q[1] + 150 - Math.abs(chute) * 0.4], e = membro(q, alvo, 84, 84, -s, 50); pernas[i](e)
      por(botas[i], e.fim[0], e.fim[1], anguloFim(e) - 90 + s * 2 - 0, s, 1)
      const a = e[10], c = e[13]; d(dobras[i], `M${f(a[0] - s * 30)} ${f(a[1] + 6)}Q${f(c[0] - s * 12)} ${f(c[1] + 4)} ${f(c[0] - s * 4)} ${f(c[1] - 4)}`)
    })
    // cabeça
    const p = pend.passo(b * 5, dt), K = em(p * 0.6, -238 + sobe), gc = giro + p * 0.9 - ac * 5; por(cabeca, ...K, gc)
    const ax = ant.passo(-p * 3 - olhar[0] * 3, dt); d(antena, `M0 -122Q0 -150 ${f(ax)} -168`); por(ponta, ax, -196, ax * 2)
    const gole = Math.min(1, ac), ab = pisca(0), aberto = gole < 0.5 && ab > 0.35
    olhosT.forEach((o, i) => { o.setAttribute('cx', f((i ? 34 : -34) + olhar[0] * 11)); o.setAttribute('cy', f(-14 + olhar[1] * 9)); o.setAttribute('ry', f(21 * ab)); o.setAttribute('opacity', aberto ? 1 : 0) })
    const X = olhar[0] * 6; d(arcos, aberto ? 'M0 0' : `M${f(-52 + X)} -8Q${f(-34 + X)} -28 ${f(-16 + X)} -8M${f(16 + X)} -8Q${f(34 + X)} -28 ${f(52 + X)} -8`); arcos.setAttribute('opacity', aberto ? 0 : 1); por(bochechas, X * 0.7, 0)
    d(sorriso, `M${f(-18 + X)} ${f(26)}Q${f(X)} ${f(44 - gole * 6)} ${f(18 + X)} 26`)
    // braço da lata: traz o canudo até o capacete no gole
    const oE = em(-84, -100 + sobe), alvoE = [lerp(B[0] - 212, B[0] - 200, gole), lerp(B[1] - 112, B[1] - 146, gole)], eE = membro(oE, alvoE, 92, 88, -1, 46); bE(eE)
    const gm = -96 + p * 0.6; por(mE, ...eE.fim, gm); por(lata, ...eE.fim, gm + 90 - 2)
    const r = rad(gm), palma = [eE.fim[0] + Math.cos(r) * 32, eE.fim[1] + Math.sin(r) * 32]; por(lata, palma[0] - 32, palma[1], -4 + p * 0.5)
    const topo = [palma[0] + 6, palma[1] - 116], valv = [K[0] - 110, K[1] + 58]; por(valvula, ...valv, gc - 32)
    const cd = `M${f(topo[0])} ${f(topo[1])}C${f(topo[0])} ${f(topo[1] - 84)} ${f(valv[0] - 46)} ${f(valv[1] - 96)} ${f(valv[0] - 8)} ${f(valv[1])}`; d(canudoT, cd); d(canudo, cd)
    // braço que acena
    const ace = onda(t, 1.5) * 14, oD = em(84, -100 + sobe), eD = membro(oD, [B[0] + 206 + ace, B[1] - 250], 100, 92, -1, 46); bD(eD); por(mD, ...eD.fim, anguloFim(eD) + ace * 0.8)
  }
}
