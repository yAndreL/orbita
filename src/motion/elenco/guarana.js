/** Guaraná: Rover é um cachorro robô de seis rodas; Olhudo, o guaraná que parece um olho, dança break. */
import { TINTA, f, lerp, mix, rad, onda, el, forma, traco, por, d, Mola, trecho, anguloFim, linhaLisa, brilho, novoId, membro, LINHA, risco, peca, arte, reflexo, mao, sapato, olho, rabisco, BRANCO } from './traco.js'

const CARMIM = '#C4182F', CARMIM2 = '#8E0F24', MARINHO = '#2A3583', CEU = '#8CC4FA', AZUL = '#5E9BEA', AMARELO = '#FFD84F', ROSA = '#FFA9C6', KRAFT = '#E9B57C', KRAFT2 = '#C98C4F', VERDE = '#2E8B4A'

export function rover(svg) {
  const sat = arte(svg, `<g transform="rotate(-12)"><path §l d="M-56 0H56"/><path fill="${AZUL}" d="M-138 -30H-58V30H-138ZM58 -30H138V30H58Z"/><path §b d="M-112 -30V30M-85 -30V30M-138 0H-58M85 -30V30M112 -30V30M58 0H138"/><rect x="-33" y="-37" width="66" height="74" rx="18" fill="${BRANCO}"/><circle r="15" fill="${CARMIM}"/><path §l d="M0 -37V-62"/><circle cy="-68" r="10" fill="${AMARELO}"/><path §l stroke-dasharray="40 10 90" d="M40 -24V34C38 42 32 44 24 44"/></g>`)
  const est = arte(svg, `<path fill="${BRANCO}" d="${brilho(520, 196, 30)}"/><path fill="${BRANCO}" d="${brilho(64, 330, 20)}"/>`)
  const chao = forma(svg, CARMIM), beira = risco(svg, TINTA, '170 18 50 15 260 20 90 16'), pedras = [0, 1, 2, 3].map(() => arte(svg, `<path fill="${CARMIM2}" d="M-34 14C-34 -12 -16 -26 4 -24C28 -22 36 -6 36 14Z"/><path fill="none" stroke="${ROSA}" stroke-width="${LINHA}" stroke-linecap="round" d="M-20 -4C-16 -13 -8 -17 0 -17"/>`))
  const cena = el('g', { transform: 'translate(-8 104.8) scale(.87)' }, svg), RODAS = [120, 272, 424], R = 60
  const roda = (longe) => { const g = el('g', {}, cena), gira = el('g', {}, g); arte(gira, `<circle r="${R}" fill="${longe ? TINTA : MARINHO}"/>${longe ? '' : `<circle r="${R - 7}" fill="none" stroke="${CEU}" stroke-width="${LINHA}" stroke-dasharray="16 14"/><circle r="27" fill="${AMARELO}"/><circle r="8" fill="${TINTA}"/><path §l d="M0 -13V-22M11 7L19 12M-11 7L-19 12"/>`}`); return { g, gira } }
  const longe = RODAS.map(() => ({ e: traco(cena, TINTA, 15), r: roda(true) }))
  const rabo = traco(cena, BRANCO, 20), raboL = risco(cena, TINTA, '30 9 60'), bola = arte(cena, `<circle r="17" fill="${CARMIM}"/>`)
  const orelhaL = arte(cena, `<path fill="${AZUL}" d="M10 -10C-26 -46 -104 -44 -132 -6C-146 28 -112 56 -78 44C-42 32 -10 24 10 10Z"/>`)
  const pescoco = peca(cena, CEU, (u) => lerp(116, 96, u)), gomo = risco(cena, MARINHO, '')
  const corpo = el('g', {}, cena), id = novoId('rover'), CASCO = 'M-142 -88C-196 -88 -222 -54 -222 -4C-222 50 -196 80 -146 80H146C200 80 224 46 222 -4C220 -58 192 -88 142 -88Z'
  arte(corpo, `<path §l d="M-120 -88V-112M58 -88V-112"/><path fill="${AZUL}" d="M-176 -150H96L118 -106H-194Z"/><path §b d="M-108 -150L-116 -106M-40 -150V-106M28 -150L38 -106M-186 -128H108"/><path §l stroke-dasharray="120 14 200" d="M104 -154L128 -104"/>
    <clipPath id="${id}"><path d="${CASCO}"/></clipPath><path fill="${BRANCO}" d="${CASCO}"/><g clip-path="url(#${id})"><rect x="-150" y="-100" width="46" height="200" fill="${CARMIM}"/><rect x="84" y="-100" width="46" height="200" fill="${CARMIM}"/></g><path §l stroke-dasharray="150 16 40 13 260 16 80" d="M-229 -10C-229 58 -200 88 -146 88H140C200 88 230 54 230 6"/>${reflexo(-186, -44, 24, 0.85)}
    <rect x="-78" y="-46" width="136" height="68" rx="19" fill="${MARINHO}"/><path d="M-58 -12H-34L-22 -32L-6 10L6 -12H40" fill="none" stroke="${AMARELO}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${rabisco.astro(166, -30, 12, CARMIM)}${rabisco.mola(-10, 54, 0.8, AZUL, 0)}${rabisco.ponto(168, 20, 6, AZUL)}`)
  const perto = RODAS.map(() => ({ e: traco(cena, CEU, 24), r: roda(false) }))
  const cab = el('g', {}, cena)
  const queixo = arte(cab, `<path fill="${BRANCO}" d="M10 44C26 96 116 112 152 70C160 58 158 44 150 32Z"/><path §l stroke-dasharray="60 10 90" d="M44 96C84 112 132 104 156 76"/>`), lingua = arte(cab, `<path fill="${CARMIM}" d="M-21 -6C-26 36 -24 72 1 74C26 72 28 36 21 -6Z"/><path fill="none" stroke="${CARMIM2}" stroke-width="${LINHA}" stroke-linecap="round" d="M1 8V44"/>`)
  arte(cab, `<path fill="${BRANCO}" d="M-104 6C-106 -64 -56 -104 8 -104C54 -104 86 -84 102 -52C140 -50 186 -44 200 -12C210 20 194 50 156 56C122 62 88 58 56 68C0 88 -102 90 -104 6Z"/><path §l stroke-dasharray="130 14 34 12 200" d="M-112 -6C-112 60 -60 88 0 84C40 80 70 68 110 66"/><path §l d="M182 48C146 50 112 42 82 24"/><path §l d="M74 32C70 26 72 18 80 16"/><circle cx="122" cy="8" r="4.5" fill="${TINTA}"/><circle cx="142" cy="16" r="4.5" fill="${TINTA}"/><circle cx="140" cy="-4" r="4.5" fill="${TINTA}"/><path fill="${TINTA}" d="M154 -46C158 -66 206 -68 218 -44C224 -22 200 -10 184 -14C166 -16 152 -28 154 -46Z"/><path d="M172 -48C180 -54 190 -54 198 -50" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M-102 -30C-66 -50 -30 -52 6 -42" fill="none" stroke="${CARMIM}" stroke-width="19"/><circle cx="86" cy="-46" r="38" fill="${CARMIM}"/><circle cx="20" cy="-36" r="51" fill="${CARMIM}"/>`)
  const o2 = olho(cab, { r: 26 }), o1 = olho(cab, { r: 37 }); arte(cab, `<path §b stroke-dasharray="26 9 40" d="M-22 -60C-14 -72 -2 -80 12 -82"/>`)
  const orelha = arte(cab, `<path fill="${CEU}" d="M18 -20C-24 -56 -112 -54 -148 -10C-166 26 -132 64 -92 54C-52 44 -10 34 18 14Z"/><path fill="none" stroke="${MARINHO}" stroke-width="${LINHA}" stroke-linecap="round" d="M-22 -12C-52 -24 -84 -24 -112 -8"/><path §l stroke-dasharray="80 12 24 10 120" d="M-156 -8C-172 30 -138 72 -92 62"/>`)
  const poeira = [0, 1, 2, 3].map(() => arte(svg, `<circle r="17" fill="${ROSA}"/>`))
  const mo = new Mola(0, 40, 4), ml = new Mola(0, 50, 5), mc = new Mola(0, 40, 6)

  return (t, dt, { olhar, ac, pisca }) => {
    const x0 = t * 150, alt = (x) => 806 + Math.sin((x + x0) / 118) * 10 + Math.sin((x + x0) / 47) * 4
    por(sat, 176 + onda(t, 7) * 10, 168 + onda(t, 4.4) * 8, onda(t, 6) * 5); por(est, 0, onda(t, 3.2) * 7)
    const pts = []; for (let x = -420; x <= 440; x += 20) pts.push([x, alt(x)])
    const fim = [[500, alt(440) + 22], [560, alt(440) + 74], [610, 960], [690, 1300], [720, 2400]]; d(chao, linhaLisa([...pts, ...fim, [-420, 2400]]) + 'Z'); d(beira, linhaLisa([...pts.slice(18), ...fim.slice(0, 3)].map(([x, y]) => [x + 3, y - 7])))
    pedras.forEach((p, i) => { const x = 520 - ((x0 + i * 173) % 700); por(p, x, 858 + (i % 2) * 24 + (x > 430 ? (x - 430) * 0.7 : 0), 0, i % 2 ? 0.7 : 0.95) })
    const y = RODAS.map((x) => alt(x) - R + 1), cy = (y[0] + y[2]) / 2 - 178 - ac * 20, incl = Math.atan2(y[2] - y[0], RODAS[2] - RODAS[0]) * 57.3 - ac * 7 + onda(t, 0.9) * 0.8, C = [262, cy], co = Math.cos(rad(incl)), si = Math.sin(rad(incl)), no = (x, yy) => [C[0] + x * co - yy * si, C[1] + x * si + yy * co]
    por(corpo, ...C, incl)
    RODAS.forEach((x, i) => {
      const yy = y[i] - (i === 2 ? ac * 34 : i === 1 ? ac * 8 : 0), k = no(x - 262, 58); d(perto[i].e, `M${f(k[0])} ${f(k[1])}L${f(x)} ${f(yy)}`); por(perto[i].r.g, x, yy); por(perto[i].r.gira, 0, 0, ((x0 / R) * 57.3) % 360)
      const xl = x + 48, yl = alt(xl) - R - 14 - (i === 2 ? ac * 30 : 0), kl = no(x - 240, 40); d(longe[i].e, `M${f(kl[0])} ${f(kl[1])}L${f(xl)} ${f(yl)}`); por(longe[i].r.g, xl, yl)
    })
    const rb = no(-206, -44), ab = onda(t, 0.42) * 16, pr = [rb[0] - 6 + ab * 0.5, rb[1] - 108 - Math.abs(ab) * 0.4], cr = `M${f(rb[0])} ${f(rb[1])}Q${f(rb[0] - 36)} ${f(rb[1] - 44)} ${f(pr[0])} ${f(pr[1])}`; d(rabo, cr); d(raboL, `M${f(rb[0] - 24)} ${f(rb[1] - 26)}Q${f(rb[0] - 42)} ${f(rb[1] - 60)} ${f(pr[0] - 17)} ${f(pr[1] + 6)}`); por(bola, ...pr)
    const g = mc.passo(onda(t, 1.8) * 3 - ac * 9, dt), pe = no(150, -10), K = [pe[0] + 28, pe[1] - 206 + onda(t, 0.9) * 4 - ac * 6], esp = Array.from({ length: 9 }, (_, i) => mix(pe, [K[0] - 22, K[1] + 40], i / 8)); pescoco(esp)
    d(gomo, [3, 4.6, 6.2].map((k) => { const p = mix(esp[0], esp[8], k / 8); return `M${f(p[0] - 48)} ${f(p[1] - 6)}Q${f(p[0] + 2)} ${f(p[1] + 14)} ${f(p[0] + 49)} ${f(p[1] - 2)}` }).join(''))
    por(cab, ...K, g); const vento = mo.passo(12 + onda(t, 0.7) * 9 + ac * 22, dt); por(orelha, -44, -62, vento); por(orelhaL, K[0] + 2, K[1] - 82, vento * 1.2 + 14)
    por(queixo, 0, 0, 3 + onda(t, 0.45) * 3 + ac * 6); por(lingua, 112, 66, ml.passo(20 + onda(t, 0.5) * 12, dt), 1, 0.92 + ac * 0.3)
    const pi = pisca(0); o1.ver(20, -36, olhar, pi); o2.ver(86, -46, olhar, pi)
    poeira.forEach((p, i) => { const q = (t * 1.1 + i / 4) % 1; por(p, 58 - q * 120, alt(60) - 14 - q * 46 - i * 5, 0, 0.35 + q * 0.95); p.setAttribute('opacity', q < 0.92 ? 1 : 0) })
  }
}

export function olhudo(svg) {
  const est = arte(svg, `<path fill="${BRANCO}" d="${brilho(196, 336, 30)}"/><path fill="${BRANCO}" d="${brilho(684, 520, 24)}"/>`)
  arte(svg, `<path fill="${KRAFT2}" d="M128 862V884H790V862Z"/><path fill="${KRAFT}" d="M200 782H716L790 866H128Z"/><path d="M296 782L250 866M566 782L606 866" stroke="${KRAFT2}" stroke-width="5"/><path §l stroke-dasharray="190 17 50 14 260" d="M124 892H720"/><path fill="none" stroke="${KRAFT2}" stroke-width="${LINHA}" stroke-linecap="round" d="M632 846L648 822M642 850L660 824M668 822V848M660 830L668 820L677 830"/>`)
  const notas = [0, 1].map(() => arte(svg, `<path d="M0 0V-52M40 -8V-60" stroke="${TINTA}" stroke-width="5" stroke-linecap="round"/><path d="M0 -52L40 -60V-46L0 -38Z" fill="${TINTA}"/><ellipse cx="-11" cy="2" rx="14" ry="10" transform="rotate(-14)" fill="${TINTA}"/><ellipse cx="29" cy="-4" rx="14" ry="10" transform="rotate(-14 29 -4)" fill="${TINTA}"/>`))
  const som = arte(svg, `<path d="M-66 -62C-66 -104 66 -104 66 -62" fill="none" stroke="${MARINHO}" stroke-width="13"/><rect x="-106" y="-66" width="212" height="132" rx="24" fill="${AMARELO}"/><rect x="-82" y="-50" width="164" height="25" rx="9" fill="${MARINHO}"/><path §b d="M-68 -37H4"/><circle cx="38" cy="-37" r="6" fill="${CARMIM}"/><circle cx="60" cy="-37" r="6" fill="${BRANCO}"/><path §l stroke-dasharray="120 14 30 12 200" d="M-112 -30V50C-110 66 -98 74 -84 74H60"/><rect x="-15" y="-10" width="30" height="50" rx="8" fill="${BRANCO}"/><path §l d="M-7 8H7M-7 18H7"/>`)
  const falas = [-60, 60].map(() => arte(som, `<circle r="35" fill="${MARINHO}"/><circle r="24" fill="none" stroke="${CEU}" stroke-width="${LINHA}" stroke-dasharray="14 9"/><circle r="11" fill="${CARMIM}"/>`))
  const cena = el('g', {}, svg)
  const LP = (u) => lerp(126, 92, u)
  const pernas = [0, 1].map((i) => ({ m: peca(cena, AMARELO, () => 74, { a: '|' }), s: sapato(cena, BRANCO, { larg: 94, brilha: false }), p: peca(cena, MARINHO, LP, { linhas: [{ lado: i ? 1 : -1, de: 0.12, ate: 0.95, dentro: -5, desvio: 11, vaos: '140 13 30 12 200' }] }), f: traco(cena, CEU, 9) }))
  const bracoL = peca(cena, CARMIM, (u) => lerp(78, 64, u), { linhas: [{ lado: -1, de: 0.2, ate: 0.94, dentro: -5, desvio: 9, vaos: '70 11 22 9 120' }] }), maoL = mao(cena, CARMIM, { lado: 1, larg: 64 }), munL = peca(cena, AMARELO, () => 70, { a: '|' })
  const bracoA = peca(cena, CARMIM, (u) => lerp(86, 72, u), { linhas: [{ lado: -1, de: 0.3, ate: 0.92, dentro: -5, desvio: 9, vaos: '70 11 22 9 120' }] }), maoA = arte(cena, `<g stroke="${CARMIM}" stroke-linecap="round"><path d="M-14 14L-30 -4" stroke-width="20"/><path d="M34 -4L70 2M36 12L84 14M30 27H74" stroke-width="13"/></g><path fill="${CARMIM}" d="M-36 -30H36C40 -8 56 4 56 18C56 28 48 34 38 34H-34C-46 34 -46 22 -42 10Z"/><path §l stroke-dasharray="7 7" d="M50 2C56 12 56 22 50 32"/><path §l d="M-26 38H46"/>`), munA = arte(cena, `<path fill="${AMARELO}" d="M-40 -46H40V-24H-40Z"/>`)
  const corpo = el('g', {}, cena), R = 164, id = novoId('guarana'), AMEN = 'M-138 -12C-96 -100 96 -100 138 -12C96 72 -96 72 -138 -12Z', ido = novoId('iris')
  arte(corpo, `<path d="M4 -156C0 -184 8 -204 24 -216" fill="none" stroke="#7A4B28" stroke-width="13" stroke-linecap="round"/><path fill="${VERDE}" d="M6 -184C-20 -232 -84 -234 -122 -206C-98 -168 -44 -158 6 -184Z"/><path §b d="M-14 -190C-40 -202 -66 -206 -92 -204M-44 -201L-52 -217M-58 -204L-52 -188"/>
    <clipPath id="${id}"><circle r="${R}"/></clipPath><circle r="${R}" fill="${CARMIM}"/><g clip-path="url(#${id})">${rabisco.astro(96, 92, 13, ROSA)}${rabisco.raio(-4, 140, 0.8, CARMIM2, 0)}${rabisco.astro(-110, -92, 12, ROSA)}</g><path §l stroke-dasharray="180 16 40 13 240" d="M-172 -22C-176 70 -116 156 -22 170"/>${reflexo(-128, 58, -26, 0.9)}<path fill="${BRANCO}" d="${AMEN}"/><clipPath id="${ido}"><path d="${AMEN}"/></clipPath>`)
  const dentro = el('g', { 'clip-path': `url(#${ido})` }, corpo), semente = arte(dentro, `<circle r="57" fill="${MARINHO}"/><circle r="34" fill="${TINTA}"/><path §b stroke-dasharray="9 8" d="M-46 0A46 46 0 0 1 46 0A46 46 0 0 1 -46 0"/><circle cx="17" cy="-19" r="13" fill="#fff"/><circle cx="-17" cy="15" r="6" fill="#fff"/>`), palp = forma(dentro, CARMIM2)
  arte(corpo, `<path §l stroke-width="5" d="M-94 -78L-112 -100M-38 -98L-44 -124M38 -98L44 -124M94 -78L112 -100"/><path §l stroke-dasharray="150 14 30 12 200" d="M-132 8C-90 82 90 82 134 6"/>`)
  const boca = arte(corpo, `<path fill="${CARMIM2}" d="M-52 0C-20 14 22 14 54 0C50 38 26 50 1 50C-26 50 -48 38 -52 0Z"/><path fill="#fff" d="M-46 4C-18 16 20 16 48 4L43 19C16 27 -16 27 -41 19Z"/>`)
  const gM = new Mola(0, 40, 6), pM = [new Mola(0, 40, 5), new Mola(0, 40, 5)]

  return (t, dt, { olhar, ac, pisca }) => {
    const bat = onda(t, 1.3), v = gM.passo(bat, dt), bx = Math.max(0, onda(t, 0.65))
    por(est, 0, onda(t, 3.4) * 7); por(som, 620, 762 - bx * 4); falas.forEach((g, i) => por(g, i ? 60 : -60, 16, 0, 1 + 0.07 * bx))
    notas.forEach((n, i) => { const q = (t * 0.3 + i / 2) % 1; por(n, 646 + onda(t, 2.2, i * 2) * 20, 640 - q * 180, onda(t, 2, i) * 12, 0.5 + 0.45 * Math.sin(q * Math.PI)); n.setAttribute('opacity', f(Math.min(1, Math.sin(q * Math.PI) * 3))) })
    const M = [396, 812], C = [426 + v * 12, 498 - Math.abs(v) * 5 - ac * 6], g = 142 + v * 6 + ac * 12, gi = rad(v * 4), no = (x, y) => [C[0] + x * Math.cos(gi) - y * Math.sin(gi), C[1] + x * Math.sin(gi) + y * Math.cos(gi)]; por(corpo, ...C, g)
    const eA = membro(no(-18, 104), [M[0], M[1] - 34], 98, 94, 1, 74); bracoA(eA); por(maoA, ...M); por(munA, ...M)
    const oL = no(-118, 34), eL = membro(oL, [oL[0] - 112 - ac * 8, oL[1] + 66 + bat * 16 - ac * 96], 84, 78, 1, 50); bracoL(eL); munL(trecho(eL, 0.84, 1, 3)); por(maoL, ...eL.fim, anguloFim(eL))
    const alvos = [[C[0] - 150 + pM[0].passo(bat * 24, dt) - ac * 34, C[1] - 314 + bat * 10 - ac * 26], [C[0] + 160 + pM[1].passo(-bat * 20, dt) + ac * 12, C[1] - 300 - bat * 16 - ac * 36]], raiz = [no(-66, -96), no(66, -96)]
    pernas.forEach((p, i) => { const e = membro(raiz[i], alvos[i], 126, 118, i ? 1 : -1, 80), s = i ? 1 : -1; p.m(trecho(e, 0.78, 1, 5)); por(p.s, e.fim[0], e.fim[1], anguloFim(e) + 90 + 180 + (i ? -8 : 8), -s, 1); p.p(trecho(e, 0, 0.86, 22)); d(p.f, linhaLisa(trecho(e, 0.24, 0.84, 10))) })
    const ab = Math.max(0, pisca(0)) * (1 - ac * 0.15), y0 = lerp(66, -58, ab); por(semente, -olhar[0] * 42, -14 - olhar[1] * 20); d(palp, `M-146 -120H146V${f(y0)}Q0 ${f(y0 + 24)} -146 ${f(y0)}Z`)
    por(boca, 0, 84, 0, 0.9 + ac * 0.12, 0.85 + ac * 0.3)
  }
}
