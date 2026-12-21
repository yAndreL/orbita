/** Guaraná: Rover é um cachorro robô de seis rodas; Olhudo, o guaraná que parece um olho, dança break. */
import { TINTA, f, lerp, mix, rad, onda, el, forma, traco, por, d, Mola, trecho, anguloFim, linhaLisa, brilho, novoId, olho, vol, arte, membro, peca, luva, tenis, CREME, ROSA, AMARELO } from './traco.js'

const VERDE = '#1FB8A3', VERDE2 = '#128272', AZUL = '#3E63E8', CHAO = '#B8352A', CHAO2 = '#8E2318', VERM = '#E3281C', VERM2 = '#B3170F'

export function rover(svg) {
  const sat = arte(svg, `<g transform="rotate(-12)"><path d="M-52 0H52" stroke="${TINTA}" stroke-width="9"/><rect §c x="-118" y="-25" width="70" height="50" rx="5" fill="${AZUL}"/><rect §c x="48" y="-25" width="70" height="50" rx="5" fill="${AZUL}"/><path d="M-94 -22V22M-71 -22V22M-115 0H-51M72 -22V22M95 -22V22M51 0H115" stroke="${CREME}" stroke-width="4"/><rect §c x="-27" y="-30" width="54" height="60" rx="11" fill="${CREME}"/><circle §c r="11" fill="${ROSA}"/><path d="M0 -30V-50" stroke="${TINTA}" stroke-width="7"/><circle §c cy="-56" r="9" fill="${AMARELO}"/></g>`)
  const est = arte(svg, `<path §c fill="${CREME}" d="${brilho(520, 214, 26)}"/><path §c fill="${AMARELO}" d="${brilho(70, 336, 20)}"/>`)
  const chao = vol(svg, CHAO), pedras = [0, 1, 2, 3].map((i) => arte(svg, `<path §c fill="${CHAO2}" d="M-30 14C-30 -10 -14 -22 4 -20C24 -18 32 -4 32 14Z"/>`))
  const cena = el('g', { transform: 'translate(0 64.5) scale(.92)' }, svg), RODAS = [118, 262, 406], R = 50
  const roda = (pai, longe) => { const g = el('g', {}, pai), gira = el('g', {}, g); let dentes = ''; for (let i = 0; i < 10; i++) dentes += `<rect §c x="-10" y="${-R - 6}" width="20" height="16" rx="4" fill="${longe ? '#141942' : '#37408F'}" transform="rotate(${i * 36})"/>`; arte(gira, `${dentes}<circle §c r="${R}" fill="${longe ? '#141942' : '#37408F'}"/>${longe ? '' : `<circle §c r="27" fill="${CREME}"/><path d="M0 -18V18M-15.6 -9L15.6 9M-15.6 9L15.6 -9" stroke="${VERDE}" stroke-width="7" stroke-linecap="round"/><circle §c r="8" fill="${ROSA}"/>`}`); return { g, gira } }
  const longe = RODAS.map(() => ({ e: traco(cena, TINTA, 19), r: roda(cena, true) }))
  const rabo = [traco(cena, TINTA, 19), traco(cena, VERDE, 8)], bolinha = arte(cena, `<circle §c r="17" fill="${AMARELO}"/><circle cx="-5" cy="-5" r="4" fill="#fff"/>`)
  const pescoco = peca(cena, VERDE, () => 76, { barra: false }), aneis = traco(cena, TINTA, 4.5)
  const corpo = el('g', {}, cena), id = novoId('rover'), CASCO = 'M-168 -66C-196 -66 -206 -44 -206 0C-206 44 -196 64 -168 64H158C190 64 204 44 204 6C204 -40 190 -66 158 -66Z'
  arte(corpo, `<path §c fill="${TINTA}" d="M-128 -66V-92M46 -66V-92"/><path §c fill="${AZUL}" d="M-176 -122H86L104 -84H-190Z"/><path d="M-116 -119L-122 -87M-50 -119L-50 -87M18 -119L26 -87M-182 -103H94" stroke="${CREME}" stroke-width="4.5"/>
    <clipPath id="${id}"><path d="${CASCO}"/></clipPath><path fill="${CREME}" d="${CASCO}"/><g clip-path="url(#${id})"><rect x="-210" y="26" width="420" height="50" fill="${TINTA}" opacity=".13"/><rect §c x="-138" y="-80" width="38" height="160" fill="${VERDE}"/><rect §c x="70" y="-80" width="38" height="160" fill="${VERDE}"/><path d="M-186 -34C-184 -44 -178 -50 -168 -50" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></g><path §c fill="none" d="${CASCO}"/>
    <rect §c x="-74" y="-34" width="116" height="52" rx="14" fill="${TINTA}"/><path d="M-58 -8H-38L-28 -24L-14 8L-4 -8H26" fill="none" stroke="${AMARELO}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="142" cy="-6" r="6" fill="${TINTA}"/><circle cx="168" cy="-6" r="6" fill="${TINTA}"/>`)
  const perto = RODAS.map(() => ({ e: traco(cena, TINTA, 26), v: traco(cena, VERDE, 14), r: roda(cena, false) }))
  const orelhaL = el('g', {}, cena)
  const cab = el('g', {}, cena)
  arte(orelhaL, `<path §c fill="${VERDE2}" d="M10 -8C-20 -34 -76 -34 -104 -8C-118 14 -98 40 -70 36C-40 32 -12 26 10 8Z"/>`)
  const queixo = arte(cab, `<path §c fill="#E9DCC0" d="M24 40C32 82 104 96 128 62C134 52 134 40 128 30Z"/>`), lingua = arte(cab, `<path §c fill="${ROSA}" d="M-18 -4C-22 30 -20 58 0 60C20 58 22 30 18 -4Z"/><path §l d="M0 6V34"/>`)
  arte(cab, `<path §c fill="${CREME}" d="M-84 2C-84 -58 -44 -88 6 -88C44 -88 70 -70 84 -44C112 -40 150 -36 162 -10C172 16 160 42 128 48C100 53 70 50 44 58C0 74 -84 74 -84 2Z"/><path d="M-62 -26C-54 -48 -38 -62 -18 -68" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path §l d="M150 40C120 40 92 34 66 20"/><circle cx="96" cy="6" r="4.5" fill="${TINTA}"/><circle cx="112" cy="12" r="4.5" fill="${TINTA}"/><circle cx="112" cy="-4" r="4.5" fill="${TINTA}"/><ellipse §c cx="150" cy="-26" rx="26" ry="19" fill="${TINTA}"/><path d="M138 -34Q146 -40 156 -36" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M-84 -30C-50 -44 -20 -44 10 -34" fill="none" stroke="${TINTA}" stroke-width="22"/><path d="M-80 -31C-50 -43 -20 -43 10 -34" fill="none" stroke="${VERDE}" stroke-width="10"/><circle §c cx="72" cy="-40" r="31" fill="${VERDE}"/><circle §c cx="18" cy="-32" r="42" fill="${VERDE}"/>`)
  const o2 = olho(cab, { r: 20, ry: 21, pele: VERDE2, contorno: 5, meia: 0.08 }), o1 = olho(cab, { r: 29, ry: 30, pele: VERDE2, contorno: 5, meia: 0.08 })
  const orelha = arte(cab, `<path §c fill="${VERDE}" d="M14 -16C-22 -44 -88 -42 -118 -10C-134 16 -110 46 -78 42C-44 38 -10 30 14 10Z"/><path §l d="M-24 -6C-46 -14 -68 -14 -88 -4"/>`)
  const poeira = [0, 1, 2, 3].map(() => arte(svg, `<circle §c r="15" fill="#FFB3A3"/>`))
  const mo = new Mola(0, 40, 4), ml = new Mola(0, 50, 5), mc = new Mola(0, 40, 6)

  return (t, dt, { olhar, ac, pisca }) => {
    const x0 = t * 150, alt = (x) => 806 + Math.sin((x + x0) / 118) * 10 + Math.sin((x + x0) / 47) * 4
    por(sat, 168 + onda(t, 7) * 10, 176 + onda(t, 4.4) * 8, onda(t, 6) * 5); por(est, 0, onda(t, 3.2) * 7)
    const pts = []; for (let x = -420; x <= 440; x += 20) pts.push([x, alt(x)])
    pts.push([500, alt(440) + 22], [560, alt(440) + 74], [610, 960], [690, 1300], [720, 2400], [-420, 2400]); d(chao, linhaLisa(pts) + 'Z')
    pedras.forEach((p, i) => { const x = 520 - ((x0 + i * 173) % 700); por(p, x, 852 + i % 2 * 24 + (x > 430 ? (x - 430) * 0.7 : 0), 0, i % 2 ? 0.7 : 0.95) })
    const y = RODAS.map((x) => alt(x) - R - 5), sobe = ac * 20, cy = (y[0] + y[2]) / 2 - 172 - sobe, incl = Math.atan2(y[2] - y[0], RODAS[2] - RODAS[0]) * 57.3 - ac * 7 + onda(t, 0.9) * 0.8, C = [252, cy]
    const co = Math.cos(rad(incl)), si = Math.sin(rad(incl)), no = (x, yy) => [C[0] + x * co - yy * si, C[1] + x * si + yy * co]
    por(corpo, ...C, incl)
    RODAS.forEach((x, i) => {
      const yy = y[i] - (i === 2 ? ac * 34 : i === 1 ? ac * 8 : 0), k = no(x - 252, 46), c = `M${f(k[0])} ${f(k[1])}L${f(x)} ${f(yy)}`; d(perto[i].e, c); d(perto[i].v, c); por(perto[i].r.g, x, yy); por(perto[i].r.gira, 0, 0, (x0 / R) * 57.3 % 360)
      const xl = x + 44, yl = alt(xl) - R - 16 - (i === 2 ? ac * 30 : 0), kl = no(x - 230, 40); d(longe[i].e, `M${f(kl[0])} ${f(kl[1])}L${f(xl)} ${f(yl)}`); por(longe[i].r.g, xl, yl); por(longe[i].r.gira, 0, 0, (x0 / R) * 57.3 % 360)
    })
    const rb = no(-196, -34), ab = onda(t, 0.42) * 16, pr = [rb[0] - 14 + ab * 0.5, rb[1] - 96 - Math.abs(ab) * 0.4], cr = `M${f(rb[0])} ${f(rb[1])}Q${f(rb[0] - 34)} ${f(rb[1] - 40)} ${f(pr[0])} ${f(pr[1])}`; d(rabo[0], cr); d(rabo[1], cr); por(bolinha, ...pr)
    const g = mc.passo(onda(t, 1.8) * 3 - ac * 9, dt), pe = no(160, -20), K = [pe[0] + 28, pe[1] - 178 + onda(t, 0.9) * 4 - ac * 6], esp = Array.from({ length: 9 }, (_, i) => mix(pe, [K[0] - 24, K[1] + 40], i / 8)); pescoco(esp)
    d(aneis, [2, 3.6, 5.2].map((k) => { const p = mix(esp[0], esp[8], k / 8); return `M${f(p[0] - 36)} ${f(p[1] - 6)}Q${f(p[0] + 2)} ${f(p[1] + 12)} ${f(p[0] + 37)} ${f(p[1] - 2)}` }).join(''))
    por(cab, ...K, g)
    const vento = mo.passo(12 + onda(t, 0.7) * 9 + ac * 22, dt); por(orelha, -34, -56, vento); por(orelhaL, K[0] + 2, K[1] - 66, vento * 1.2 + 10)
    por(queixo, 0, 0, 4 + onda(t, 0.45) * 3 + ac * 6); por(lingua, 84, 56, ml.passo(26 + onda(t, 0.5) * 12, dt), 1, 0.92 + ac * 0.3)
    o1.ver(18, -32, olhar, pisca(0)); o2.ver(72, -40, olhar, pisca(0))
    poeira.forEach((p, i) => { const q = (t * 1.1 + i / 4) % 1; por(p, 62 - q * 120, alt(60) - 14 - q * 46 - i * 5, 0, 0.35 + q * 0.95); p.setAttribute('opacity', q < 0.92 ? 1 : 0) })
  }
}

export function olhudo(svg) {
  const est = arte(svg, `<path §c fill="${CREME}" d="${brilho(214, 330, 26)}"/><path §c fill="${AMARELO}" d="${brilho(206, 700, 24)}"/><circle §c cx="210" cy="430" r="10" fill="${VERDE}"/>`)
  arte(svg, `<path §c fill="#C98F4E" d="M146 866V884H772V866Z"/><path §c fill="#E8B878" d="M206 788H708L772 868H146Z"/><path d="M300 788L262 868M560 788L596 868" stroke="#C98F4E" stroke-width="6"/><path fill="${TINTA}" opacity=".18" d="M300 838C300 822 380 814 440 814C510 814 570 824 570 838C570 852 500 858 436 858C370 858 300 854 300 838Z"/>`)
  const notas = [0, 1].map((i) => arte(svg, `<path d="M0 0V-46M34 -8V-54" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/><path d="M0 -46L34 -54V-40L0 -32Z" fill="${TINTA}"/><ellipse cx="-9" cy="2" rx="13" ry="10" fill="${TINTA}"/><ellipse cx="25" cy="-6" rx="13" ry="10" fill="${TINTA}"/>`))
  const som = arte(svg, `<path d="M-58 -58C-58 -92 58 -92 58 -58" fill="none" stroke="${TINTA}" stroke-width="20"/><path d="M-58 -58C-58 -92 58 -92 58 -58" fill="none" stroke="${CREME}" stroke-width="8"/><rect §c x="-92" y="-60" width="184" height="116" rx="16" fill="${VERDE}"/><rect §c x="-72" y="-46" width="144" height="22" rx="7" fill="${TINTA}"/><path d="M-60 -35H6" stroke="${AMARELO}" stroke-width="6" stroke-linecap="round"/><circle cx="34" cy="-35" r="5.5" fill="${ROSA}"/><circle cx="54" cy="-35" r="5.5" fill="${CREME}"/><rect §c x="-15" y="-10" width="30" height="42" rx="6" fill="${CREME}"/>`)
  const falantes = [-52, 52].map((x) => arte(som, `<circle §c r="31" fill="${ROSA}"/><circle §c r="13" fill="${AMARELO}"/>`)); por(som, 632, 756)
  const cena = el('g', {}, svg)
  const larg = (u) => lerp(74, 62, u), VERMC = '#F2503C'
  const perna = () => ({ s: peca(cena, AMARELO, () => 50, { barra: false }), pe: tenis(cena, { cor: ROSA, faixa: AMARELO }), c: peca(cena, AZUL, larg), v: traco(cena, CREME, 8) })
  const pernas = [perna(), perna()]
  const bracoL = peca(cena, VERMC, (u) => lerp(52, 44, u), { barra: false }), maoL = luva(cena, CREME, { punho: VERDE, lado: -1 }), bracoA = peca(cena, VERMC, (u) => lerp(56, 48, u), { barra: false }), maoA = arte(cena, `<path §c fill="${CREME}" d="M-40 22C-62 26 -78 8 -62 -4C-54 -10 -46 -8 -40 -6C-32 -24 -18 -32 2 -32C34 -32 60 -14 60 6C60 18 52 22 42 22Z"/><path §l d="M-40 -6C-34 -2 -30 4 -30 10"/><rect §c x="-27" y="-50" width="54" height="24" rx="10" fill="${VERDE}"/>`)
  const corpo = el('g', {}, cena), id = novoId('guarana'), R = 148
  arte(corpo, `<path d="M4 -142C0 -168 6 -184 18 -196" fill="none" stroke="${TINTA}" stroke-width="21" stroke-linecap="round"/><path d="M4 -142C0 -168 6 -184 18 -196" fill="none" stroke="#7A5230" stroke-width="10" stroke-linecap="round"/><path §c fill="#4C9A2E" d="M6 -166C-14 -204 -62 -206 -92 -186C-74 -156 -34 -146 6 -166Z"/><path §l d="M-10 -172C-30 -182 -48 -184 -66 -182"/>
    <clipPath id="${id}"><circle r="${R}"/></clipPath><circle r="${R}" fill="${VERM}"/><g clip-path="url(#${id})"><path fill="${VERM2}" d="M-120 -110C-170 40 -60 170 90 130L60 200H-200V-110Z" opacity=".75"/><path d="M121 -58C128 -44 131 -30 131 -14" fill="none" stroke="#FF9C8C" stroke-width="15" stroke-linecap="round"/></g><circle §c r="${R}" fill="none"/>
    <path §c fill="${CREME}" d="M-122 -14C-84 -92 84 -92 122 -14C84 62 -84 62 -122 -14Z"/><ellipse cx="-100" cy="54" rx="20" ry="13" fill="${ROSA}"/><ellipse cx="100" cy="54" rx="20" ry="13" fill="${ROSA}"/>`)
  const ido = novoId('iris'), AMEN = 'M-122 -14C-84 -92 84 -92 122 -14C84 62 -84 62 -122 -14Z'
  arte(corpo, `<clipPath id="${ido}"><path d="${AMEN}"/></clipPath>`)
  const dentro = el('g', { 'clip-path': `url(#${ido})` }, corpo), semente = arte(dentro, `<circle r="50" fill="${TINTA}"/><circle r="50" fill="none" stroke="#5A3A2A" stroke-width="7"/><circle cx="16" cy="-18" r="13" fill="#fff"/><circle cx="-16" cy="16" r="7" fill="#fff"/>`), palp = forma(dentro, VERM2), risca = traco(dentro, TINTA, 7)
  arte(corpo, `<path §c fill="none" d="${AMEN}"/><path d="M-84 -66L-100 -88M-34 -84L-40 -110M34 -84L40 -110M84 -66L100 -88" stroke="${TINTA}" stroke-width="9" stroke-linecap="round"/>`)
  const boca = arte(corpo, `<path §c fill="${TINTA}" d="M-46 0C-20 10 20 10 46 0C42 34 22 44 0 44C-22 44 -42 34 -46 0Z"/><path fill="#fff" d="M-39 6C-18 13 18 13 39 6L35 19C14 25 -14 25 -35 19Z"/>`)
  const giraM = new Mola(0, 40, 6), pM = [new Mola(0, 40, 5), new Mola(0, 40, 5)]

  return (t, dt, { olhar, ac, pisca }) => {
    const bat = onda(t, 1.3), v = giraM.passo(bat, dt)
    por(est, 0, onda(t, 3.4) * 7); falantes.forEach((g, i) => por(g, i ? 52 : -52, 12, 0, 1 + 0.07 * Math.max(0, onda(t, 0.65)))); por(som, 632, 758 - Math.max(0, onda(t, 0.65)) * 4)
    notas.forEach((n, i) => { const q = (t * 0.3 + i / 2) % 1; por(n, 640 + onda(t, 2.2, i * 2) * 22, 640 - q * 170, onda(t, 2, i) * 12, 0.5 + 0.45 * Math.sin(q * Math.PI)); n.setAttribute('opacity', f(Math.min(1, Math.sin(q * Math.PI) * 3))) })
    // parada: o peso fica na mão do chão e o corpo oscila por cima dela
    const mao = [408, 820], C = [436 + v * 12, 506 - Math.abs(v) * 5 - ac * 6], g = 140 + v * 6 + ac * 12, gi = v * 4
    const co = Math.cos(rad(gi)), si = Math.sin(rad(gi)), no = (x, y) => [C[0] + x * co - y * si, C[1] + x * si + y * co]
    por(corpo, ...C, g)
    const eA = membro(no(-14, 92), [mao[0], mao[1] - 40], 96, 92, 1, 70); bracoA(eA); por(maoA, ...mao)
    const oL = no(-112, 30), eL = membro(oL, [oL[0] - 104 - ac * 10, oL[1] + 60 + bat * 16 - ac * 90], 76, 72, 1, 44); bracoL(eL); por(maoL, ...eL.fim, anguloFim(eL))
    // pernas no ar: uma dobra, a outra chuta
    const alvos = [[C[0] - 160 + pM[0].passo(bat * 26, dt) - ac * 40, C[1] - 306 + bat * 10 - ac * 34], [C[0] + 152 + pM[1].passo(-bat * 22, dt) + ac * 14, C[1] - 296 - bat * 16 - ac * 46]], raiz = [no(-58, -98), no(58, -98)]
    pernas.forEach((p, i) => {
      const e = membro(raiz[i], alvos[i], 116, 112, i ? 1 : -1, 60), a = anguloFim(e) + 90, s = i ? 1 : -1
      p.s(trecho(e, 0.76, 1, 6)); por(p.pe, e.fim[0], e.fim[1], a + 180 + (i ? -8 : 8), -s, 1); p.c(trecho(e, 0, 0.84, 20)); d(p.v, linhaLisa(trecho(e, 0.2, 0.8, 9).map((q, k, l) => q)))
    })
    const ab = Math.max(0, pisca(0)) * (1 - ac * 0.15), y0 = lerp(48, -64, ab), ol = [-olhar[0], -olhar[1]]; por(semente, ol[0] * 40, -14 + ol[1] * 20)
    d(palp, `M-130 -100H130V${f(y0)}Q0 ${f(y0 + 22)} -130 ${f(y0)}Z`); d(risca, `M-130 ${f(y0)}Q0 ${f(y0 + 22)} 130 ${f(y0)}`)
    por(boca, 0, 72, 0, 0.9 + ac * 0.12, 0.85 + ac * 0.3)
  }
}
