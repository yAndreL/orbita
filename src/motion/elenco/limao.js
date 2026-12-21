/** Limão: Zuzu surfa numa rodela e Tito descansa numa boia-planeta. Quadro de cada metade: 720 × 900. */
import { el, grupo, forma, traco, por, d, f, lerp, mix, rad, onda, Mola, doisOssos, espinha, trecho, anguloFim, aoLado, fita, manga, listras, liso, linhaLisa, brilho, estouro, olho, luva, tenis, novoId, TINTA, CREME, ROSA, AMARELO } from './traco.js'

const VERDE = '#2E5E1E', FOLHA = '#4E9A32', ROSAE = '#D93B80'

export function zuzu(svg) {
  // fundo: estouro com planeta e espuma
  const est = forma(svg, AMARELO, estouro(118, 11, 0.5)), plan = grupo(svg, `<circle r="52" fill="${TINTA}"/><path fill="${ROSA}" d="M-49 -18Q0 -2 50 -14L52 2Q0 14 -52 0Z"/><path fill="${ROSA}" d="M-44 26Q0 38 45 24L38 36Q0 46 -36 38Z"/><path d="M-50 14C-96 34 -92 48 -40 34C20 18 92 -22 84 -38C80 -48 62 -40 50 -32" fill="none" stroke="${CREME}" stroke-width="9" stroke-linecap="round"/><path d="M-26 -34Q-18 -42 -6 -42" stroke="${CREME}" stroke-width="5" stroke-linecap="round" fill="none"/>`)
  const espuma = Array.from({ length: 9 }, () => forma(svg, '#fff')), risco = [0, 1, 2].map(() => traco(svg, CREME, 7))
  const tudo = el('g', {}, svg)
  const bracoT = forma(tudo, ROSAE), maoT = luva(tudo, CREME, AMARELO)
  // prancha: rodela de limão com espessura
  const pr = grupo(tudo, `<ellipse cy="26" rx="258" ry="70" fill="${VERDE}"/><ellipse rx="258" ry="70" fill="${FOLHA}"/><ellipse cy="-1" rx="236" ry="61" fill="${CREME}"/><g fill="#D6EE7A">${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + 0.1, b = a + 0.5, p = (q, r) => `${f(Math.cos(q) * 222 * r)} ${f(Math.sin(q) * 55 * r)}`; return `<path d="M${p((a + b) / 2, 0.12)}L${p(a, 0.9)}Q${p((a + b) / 2, 1.1)} ${p(b, 0.9)}Z"/>` }).join('')}</g><path d="M-196 44Q-120 72 -20 78" stroke="${CREME}" stroke-width="6" stroke-linecap="round" fill="none"/>`)
  const pernas = [0, 1].map((i) => ({ perna: forma(tudo, i ? ROSA : ROSAE), pe: tenis(tudo, { cor: i ? TINTA : '#2A3275', faixa: ROSA, sola: CREME, k: 0.86 }) }))
  const calca = [forma(tudo, '#2A3275'), forma(tudo, TINTA)], bolas = el('g', { fill: AMARELO }, tudo), bs = Array.from({ length: 7 }, () => el('path', { d: brilho(0, 0, 13) }, bolas))
  const tronco = forma(tudo, CREME), faixas = forma(tudo, '#3E63E8'), pescoco = forma(tudo, ROSA)
  const quadril = forma(tudo, TINTA)
  const cab = el('g', {}, tudo)
  const ant = [0, 1].map(() => ({ h: traco(cab, ROSAE, 11), b: el('circle', { r: 19, fill: AMARELO }, cab), l: el('circle', { r: 5, fill: '#fff' }, cab), x: new Mola(0, 55, 4.5), y: new Mola(0, 55, 4.5) }))
  grupo(cab, `<path fill="${ROSA}" d="M-118 10C-126 -58 -66 -92 4 -92C78 -92 130 -56 124 8C120 66 66 96 4 96C-62 96 -112 66 -118 10Z"/><path fill="#FF8FBF" d="M-104 18C-112 -34 -74 -70 -24 -80C-62 -52 -82 -14 -78 30C-90 30 -100 26 -104 18Z"/>
    <g fill="${ROSAE}"><circle cx="-88" cy="38" r="8"/><circle cx="-70" cy="56" r="5"/><circle cx="96" cy="34" r="8"/><circle cx="80" cy="54" r="5"/><circle cx="104" cy="12" r="4"/></g>`)
  const boca = forma(cab, TINTA), dentes = forma(cab, CREME), lingua = forma(cab, '#FF8F7A')
  const olhos = [[-62, -22, 27], [4, -38, 33], [70, -20, 27]].map(([x, y, r], i) => ({ x, y, o: olho(cab, { r, pele: ROSAE, meia: [0.34, 0.22, 0.34][i] }) }))
  const bracoF = forma(tudo, ROSA), pulseira = forma(tudo, AMARELO), maoF = luva(tudo, CREME, AMARELO)
  const lag = new Mola(0, 40, 5), quad = new Mola(0, 50, 6)
  return (t, dt, c) => {
    const o1 = onda(t, 4.2), o2 = onda(t, 4.2, 1.1), pulo = c.ac
    const inc = -9 + o1 * 7 - pulo * 10, cx = 268 + o2 * 10, cy = 764 + o2 * 13 - pulo * 26
    por(est, 566, 118, t * 9); por(plan, 566, 118 + onda(t, 5) * 8, onda(t, 6) * 6)
    por(pr, cx, cy, inc)
    const noP = (x, y = 0) => { const a = rad(inc); return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)] }
    const pes = [noP(-138, -36), noP(126, -28)]
    const q = [262 + quad.passo(o1 * 20 - pulo * 8, dt), 560 + o2 * 13 - pulo * 46]
    const om = [q[0] + 18 - o1 * 10, q[1] - 206 + o2 * 5], ca = [om[0] + 34 + lag.passo(-o1 * 18, dt), om[1] - 128 + o2 * 4]
    pernas.forEach((p, i) => {
      const s = i ? 1 : -1, a = [q[0] + s * 34, q[1] - 6], { junta, fim } = doisOssos(a, [pes[i][0], pes[i][1] - 30], 150, 146, i ? -1 : 1), e = espinha(a, junta, fim)
      d(p.perna, fita(e, (u) => lerp(74, 46, u))); d(calca[i], manga(trecho(e, 0, 0.56, 9), (u) => lerp(92, 92, u)))
      por(p.pe, pes[i][0] - (i ? 6 : -4), pes[i][1] - 34, inc + (i ? 4 : -4) + 0, i ? 1 : 1)
      if (i) bs.forEach((b, k) => { const w = aoLado(e, 0.06 + (k * 0.071), [-22, 18, -8, 26, -28, 6, 22][k]); por(b, w[0], w[1], k * 20, 0.7 + (k % 3) * 0.25) })
    })
    d(quadril, liso([[q[0] - 80, q[1] - 48], [q[0], q[1] - 58], [q[0] + 80, q[1] - 44], [q[0] + 84, q[1] + 26], [q[0] + 30, q[1] + 54], [q[0] - 34, q[1] + 54], [q[0] - 84, q[1] + 24]]))
    const et = espinha([q[0], q[1] + 2], [lerp(q[0], om[0], 0.5) - 26 + o1 * 8, lerp(q[1], om[1], 0.5)], [om[0], om[1] - 8], 14, 0.6), lt = (u) => lerp(140, 158, u) - Math.sin(u * Math.PI) * 16
    d(tronco, fita([...et, [om[0] + 2, om[1] - 26]], lt)); d(faixas, listras(trecho(et, 0, 0.93, 12), (u) => lt(u * 0.93) - 2, 5, 0.46)); d(pescoco, fita([[om[0], om[1] + 26], [lerp(om[0], ca[0], 0.4), lerp(om[1], ca[1], 0.4)], ca], () => 62))
    por(cab, ca[0], ca[1], 5 + lag.x * 0.4 + o1 * 3)
    const bt = doisOssos([om[0] - 60, om[1] + 24], [86 - o1 * 14, 352 + o2 * 34 - pulo * 90], 126, 124, -1), ebt = espinha([om[0] - 52, om[1] + 22], bt.junta, bt.fim)
    d(bracoT, fita(ebt, (u) => lerp(58, 38, u))); por(maoT, bt.fim[0], bt.fim[1], anguloFim(ebt))
    const bf = doisOssos([om[0] + 50, om[1] + 26], [548 + o2 * 12, 318 - o1 * 34 - pulo * 40], 132, 134, 1), ebf = espinha([om[0] + 40, om[1] + 22], bf.junta, bf.fim)
    d(bracoF, fita(ebf, (u) => lerp(60, 40, u))); d(pulseira, manga(trecho(ebf, 0.74, 0.82, 3), () => 52)); por(maoF, bf.fim[0], bf.fim[1], anguloFim(ebf) + onda(t, 1.6) * 6)
    ant.forEach((a, i) => {
      const s = i ? 1 : -1, x = a.x.passo(-o1 * 12 - lag.v * 0.14 + onda(t, 2.3, i) * 5, dt), y = a.y.passo(-pulo * 24 + o2 * 6, dt), pt = [s * 74 + x * 1.6, -158 + y]
      d(a.h, `M${s * 42} -76C${s * 46} -112 ${f(s * 84 + x * 0.4)} ${f(-112 + y * 0.4)} ${f(pt[0])} ${f(pt[1])}`); a.b.setAttribute('cx', f(pt[0])); a.b.setAttribute('cy', f(pt[1])); a.l.setAttribute('cx', f(pt[0] - 6)); a.l.setAttribute('cy', f(pt[1] - 7))
    })
    const ab = 26 + pulo * 22 + o2 * 3
    d(boca, `M-58 28Q4 46 68 26Q66 ${f(40 + ab)} 8 ${f(44 + ab)}Q-48 ${f(42 + ab)} -58 28Z`); d(dentes, `M-50 31Q4 48 60 29L56 42Q4 58 -45 43Z`); d(lingua, `M-22 ${f(36 + ab)}Q6 ${f(16 + ab)} 36 ${f(35 + ab)}Q22 ${f(43 + ab)} 8 ${f(43 + ab)}Q-10 ${f(43 + ab)} -22 ${f(36 + ab)}Z`)
    olhos.forEach((q2, i) => q2.o.ver(q2.x, q2.y, c.olhar, c.pisca(i)))
    espuma.forEach((e, i) => { const u = (t * 0.55 + i / 9) % 1, p = noP(-214 - u * 150, 34 + Math.sin(i * 5) * 18 - Math.sin(u * 3.1) * 60); d(e, `M${f(p[0] - 1)} ${f(p[1])}m${f(-15 * (1 - u))} 0a${f(15 * (1 - u))} ${f(15 * (1 - u))} 0 1 0 ${f(30 * (1 - u))} 0a${f(15 * (1 - u))} ${f(15 * (1 - u))} 0 1 0 ${f(-30 * (1 - u))} 0`) })
    risco.forEach((e, i) => { const k = 30 + i * 26, p = [-240, -150, -40, 80].map((x) => noP(x + i * 30, 66 + k + Math.sin(x * 0.02 + t * 3 + i) * 7)); d(e, linhaLisa(p)) })
  }
}

export function tito(svg) {
  const cabo = traco(svg, CREME, 9), fatia = el('g', {}, svg)
  grupo(fatia, `<path fill="${AMARELO}" d="${estouro(120, 12, 0.56, 1.3)}"/>`)
  const lim = grupo(fatia, `<path fill="${VERDE}" d="M-92 -22A92 92 0 0 0 92 -22L84 -26H-84Z" transform="rotate(-24)"/><path fill="${CREME}" d="M-78 -22A78 78 0 0 0 78 -22Z" transform="rotate(-24)"/><g fill="${FOLHA}" transform="rotate(-24)"><path d="M-66 -14Q-60 18 -34 36L-8 -14Z"/><path d="M-26 40Q0 50 26 40L2 -8H-2Z"/><path d="M66 -14Q60 18 34 36L8 -14Z"/></g>`)
  const gotas = [0, 1, 2].map(() => forma(svg, FOLHA, 'M0 -20C9 -6 13 0 13 8A13 13 0 0 1 -13 8C-13 0 -9 -6 0 -20Z'))
  const tudo = el('g', {}, svg)
  // boia: anel de planeta em perspectiva, metade de trás primeiro
  const setor = (a0, a1) => { const n = 14, p = (rx, ry, a) => [Math.cos(a) * rx, Math.sin(a) * ry], v = Array.from({ length: n + 1 }, (_, i) => lerp(a0, a1, i / n)); return linhaLisa(v.map((a) => p(252, 136, a))) + 'L' + linhaLisa(v.reverse().map((a) => p(128, 46, a))).slice(1) + 'Z' }
  const boiaT = el('g', {}, tudo), boiaF = el('g', {})
  for (const [g, a0, cor] of [[boiaT, Math.PI, ROSAE], [boiaF, 0, ROSA]]) {
    forma(g, cor, setor(a0 - 0.02, a0 + Math.PI + 0.02))
    for (const u of [0.02, 0.36, 0.7]) forma(g, CREME, setor(a0 + u * Math.PI, a0 + (u + 0.17) * Math.PI))
  }
  traco(boiaF, '#fff', 8, 'M-150 68Q-90 92 -20 96'); traco(boiaF, TINTA, 4, 'M128 104Q176 86 206 54')
  const bracoT = forma(tudo, '#E9D9B8'), corpo = forma(tudo, CREME), cinto = forma(tudo, ROSA), painel = grupo(tudo, `<rect x="-38" y="-26" width="76" height="52" rx="12" fill="${TINTA}"/><circle cx="-18" cy="-6" r="7.5" fill="${AMARELO}"/><circle cx="2" cy="-6" r="7.5" fill="${ROSA}"/><circle cx="22" cy="-6" r="7.5" fill="#4BC6D9"/><path d="M-20 12H20" stroke="${CREME}" stroke-width="5" stroke-linecap="round"/>`)
  const pernas = [0, 1].map((i) => ({ p: forma(tudo, i ? CREME : '#E9D9B8'), j: traco(tudo, TINTA, 4), f: forma(tudo, ROSA), b: null }))
  const cab = el('g', {}, tudo), id = novoId('visor')
  grupo(cab, `<path d="M58 -92L76 -132" stroke="${TINTA}" stroke-width="8" stroke-linecap="round"/><path fill="${CREME}" d="M-118 4C-120 -70 -66 -116 2 -116C74 -116 120 -66 118 6C116 74 66 112 0 112C-68 112 -116 72 -118 4Z"/><path fill="#E9D9B8" d="M118 6C116 74 66 112 0 112C-24 112 -46 107 -64 98C20 98 84 52 86 -60C108 -42 119 -20 118 6Z"/><rect x="102" y="-26" width="30" height="62" rx="13" fill="${ROSA}"/>
    <clipPath id="${id}"><path d="M-104 0C-106 -50 -66 -82 -8 -82C52 -82 86 -48 84 4C82 52 44 78 -8 78C-62 78 -102 50 -104 0Z"/></clipPath><path fill="${TINTA}" d="M-104 0C-106 -50 -66 -82 -8 -82C52 -82 86 -48 84 4C82 52 44 78 -8 78C-62 78 -102 50 -104 0Z"/>`)
  const estr = forma(cab, AMARELO, brilho(0, 0, 26)), rosto = el('g', { 'clip-path': `url(#${id})` }, cab)
  const reflexo = grupo(rosto, `<path fill="#3E4AA0" d="M-40 -100H-6L-70 100H-104Z"/><path fill="#3E4AA0" d="M12 -100H26L-38 100H-52Z"/>`)
  const cara = el('g', {}, rosto), olhosT = [-34, 26].map((x) => traco(cara, CREME, 9)), sorriso = traco(cara, CREME, 7)
  grupo(cara, `<ellipse cx="-58" cy="24" rx="15" ry="9" fill="${ROSA}"/><ellipse cx="50" cy="24" rx="15" ry="9" fill="${ROSA}"/>`)
  tudo.appendChild(boiaF)
  pernas.forEach((p) => { tudo.append(p.p, p.j, p.f) })
  pernas.forEach((p, i) => { p.b = grupo(tudo, `<path fill="${i ? TINTA : '#2A3275'}" d="M-34 -56C-6 -66 28 -62 40 -44C56 -12 60 32 40 58C18 74 -22 72 -38 54C-54 22 -52 -30 -34 -56Z"/><path fill="${ROSA}" d="M-40 52C-20 74 22 74 42 54C48 66 40 84 20 90C-6 96 -30 92 -42 78C-48 68 -46 58 -40 52Z"/><path d="M-20 -30Q4 -38 26 -28M-24 -8Q4 -16 34 -6" stroke="${CREME}" stroke-width="6" stroke-linecap="round" fill="none"/>`) })
  const canudo = traco(tudo, ROSA, 9), lata = grupo(tudo, `<rect x="-26" y="-46" width="52" height="92" rx="9" fill="#D6EE7A"/><path fill="${TINTA}" d="M-26 -26H26V-34H-26ZM-26 34H26V26H-26Z"/><rect x="-21" y="-54" width="42" height="11" rx="4" fill="#C6CDDA"/><circle cy="2" r="16" fill="${VERDE}"/><path d="M-23 8Q0 12 22 -6" stroke="${AMARELO}" stroke-width="5" fill="none" stroke-linecap="round"/>`)
  const bracoF = forma(tudo, CREME), dobra = traco(tudo, TINTA, 4), maoF = luva(tudo, ROSA, TINTA), maoT = luva(tudo, ROSA, TINTA)
  tudo.insertBefore(maoT, corpo)
  const ml = new Mola(0, 30, 3.4), ma = new Mola(0, 24, 3)
  return (t, dt, c) => {
    const o = onda(t, 5.4), o2 = onda(t, 5.4, 1.2), gole = c.ac, X = 462 + o2 * 9, Y = 470 + o * 17, inc = -13 + o2 * 5
    tudo.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(inc)})`)
    const l = ml.passo(o2 * 18, dt)
    d(corpo, liso([[-66, -128], [34, -140], [96, -92], [112, 10], [72, 62], [-52, 66], [-92, 6], [-88, -80]])); d(cinto, manga([[-94, 8], [0, 26], [112, 2]], () => 24)); por(painel, -16, -56, -4)
    por(cab, -26 + l * 0.25, -216 + o * 3, -9 + l * 0.35 + gole * -5); por(estr, 78, -142, onda(t, 3) * 24, 0.9 + 0.25 * Math.max(0, onda(t, 2.1)))
    const vira = c.olhar[0] * 7, sobe = c.olhar[1] * 5; por(cara, vira - 6, sobe); por(reflexo, onda(t, 6) * 14 - vira, 0)
    olhosT.forEach((e, i) => { const x = i ? 26 : -34, ab = 1 - gole; d(e, `M${x - 15} ${f(-4 + (1 - ab) * 2)}Q${x} ${f(-20 * ab + 9 * (1 - ab))} ${x + 15} ${f(-4 + (1 - ab) * 2)}`) })
    d(sorriso, gole > 0.4 ? 'M-14 30Q-5 25 4 30Q-5 36 -14 30Z' : 'M-26 24Q-4 44 20 22')
    // pernas cruzadas por cima da boia, com botas enormes em primeiro plano
    const alvos = [[-186 + o2 * 6, 92 - o * 8 + l * 0.3], [-246 - o2 * 8, -12 + o * 12 + l * 0.5]]
    pernas.forEach((p, i) => { const a = [-30 - i * 14, 40 - i * 18], k = doisOssos(a, alvos[i], 138, 134, i ? -1 : -1), e = espinha(a, k.junta, k.fim); d(p.p, fita(e, (u) => lerp(94, 70, u))); d(p.f, manga(trecho(e, 0.8, 0.9, 3), () => 82)); const m = [aoLado(e, 0.5, 30), aoLado(e, 0.53, 8), aoLado(e, 0.5, -8)]; d(p.j, linhaLisa(m)); por(p.b, alvos[i][0] - 26, alvos[i][1] - 14, (i ? 14 : -12) + onda(t, 1.9, i) * 4 + l * 0.3, i ? 1.12 : 1) })
    // um braço atrás da cabeça, o outro com a lata
    const bt = doisOssos([72, -104], [104, -262 + o * 3], 98, 104, 1), et = espinha([72, -104], bt.junta, bt.fim); d(bracoT, fita(et, (u) => lerp(66, 50, u))); por(maoT, bt.fim[0], bt.fim[1], anguloFim(et))
    const al = [-206 + l * 0.5 + gole * 12, -150 - gole * 16], bf = doisOssos([-64, -84], [al[0] + 34, al[1] + 26], 92, 88, -1), ef = espinha([-54, -84], bf.junta, bf.fim)
    d(bracoF, fita(ef, (u) => lerp(66, 50, u))); d(dobra, linhaLisa([aoLado(ef, 0.42, 22), aoLado(ef, 0.46, 4)])); por(maoF, bf.fim[0], bf.fim[1], anguloFim(ef)); por(lata, al[0] - 4, al[1] - 8, -8 + gole * 22)
    d(canudo, `M${f(al[0] - 2)} ${f(al[1] - 58)}C${f(al[0] - 6)} ${f(al[1] - 96)} ${f(-130 + l * 0.2)} ${f(-176)} ${f(-64 + l * 0.25)} -186`)
    const a2 = ma.passo(o2 * 26, dt); d(cabo, `M740 ${f(690 + o * 10)}C660 ${f(780 + a2)} 640 ${f(560 - a2)} ${f(X + 96)} ${f(Y + 12)}`)
    por(fatia, 566, 772 + onda(t, 4.6, 1) * 10, onda(t, 4.6) * 7); por(lim, 0, 0, onda(t, 3.1) * 5)
    gotas.forEach((g, i) => { const u = (t * 0.5 + i / 3) % 1; por(g, 500 - i * 26 - u * 20, 720 - Math.sin(u * Math.PI) * 60 + u * 60, -30 + u * 60, Math.sin(u * Math.PI)) })
  }
}
