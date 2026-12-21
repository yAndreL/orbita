/** Laranja: Sol dança de patins, de macacão boca de sino; Jupi é Júpiter bamboleando o próprio anel. */
import { TINTA, f, lerp, rad, onda, el, forma, traco, por, d, Mola, trecho, anguloFim, aoLado, linhaLisa, brilho, estrela, novoId, olho, vol, arte, membro, peca, calca, luva, punhoFechado, tenis, CREME, ROSA, AMARELO } from './traco.js'

const LARANJA = '#FF7A2F', TIJOLO = '#D8431F', AZUL = '#3E63E8', ROSA2 = '#E0418A'
const CORPO_SOL = AMARELO, OCRE = '#F0AE1E'

const patins = (pai) => arte(el('g', {}, pai), `<path §c fill="${ROSA}" d="M-33 -30C-34 6 -40 20 -40 44H88C92 28 78 18 60 12C44 6 34 -8 32 -30Z"/><path §l d="M62 44C60 32 66 24 76 22"/><path fill="none" stroke="${TINTA}" stroke-width="13" stroke-linecap="round" d="M24 6L42 -2M38 19L54 9"/><path fill="none" stroke="${CREME}" stroke-width="6" stroke-linecap="round" d="M24 6L42 -2M38 19L54 9"/>
  <rect §c x="-46" y="38" width="140" height="17" rx="8" fill="${CREME}"/><g class="rodas"></g>`).parentNode

export function sol(svg) {
  // globo de espelhos
  const globo = el('g', {}, svg)
  const idg = novoId('globo'), R = 60
  arte(globo, `<path d="M0 ${-R}V-1400" stroke="${TINTA}" stroke-width="6"/><rect §c x="-13" y="${-R - 14}" width="26" height="18" rx="5" fill="${AMARELO}"/><clipPath id="${idg}"><circle r="${R}"/></clipPath><circle r="${R}" fill="#CFE6FF"/>`)
  const facetas = el('g', { 'clip-path': `url(#${idg})` }, globo), claras = forma(facetas, '#fff'), rosas = forma(facetas, '#FF9CC6'), grade = traco(facetas, TINTA, 3.5)
  arte(globo, `<g clip-path="url(#${idg})"><path fill="${TINTA}" opacity=".18" d="M50 -60C40 20 0 56 -50 52L0 80H80V-60Z"/></g><circle §c r="${R}" fill="none"/>`)
  const luzes = [[392, 70, 15], [540, 208, 17], [92, 520, 20], [520, 566, 24]].map(([x, y, r], i) => ({ g: arte(svg, `<path §c fill="${[CREME, AMARELO, CREME, ROSA][i]}" d="${brilho(0, 0, r + 6)}"/>`), x, y, i }))

  const cena = el('g', {}, svg), coroa = el('g', {}, cena)
  const pes = [0, 1].map(() => { const g = patins(cena), eixo = [-26, 8, 42, 76].map((x) => ({ x, g: arte(g, `<circle §c r="17" fill="${AMARELO}"/><circle r="6" fill="${TINTA}"/><path d="M0 -11V-6" stroke="${TINTA}" stroke-width="4" stroke-linecap="round"/>`) })); return { g, eixo } })
  const BRANCO = CREME, larg = (u) => lerp(48, 42, u)
  const bracoE = peca(cena, BRANCO, (u) => lerp(60, 48, u))
  const bracoD = peca(cena, BRANCO, (u) => lerp(60, 48, u)), maoD = luva(cena, CORPO_SOL, { punho: ROSA })
  const calcaP = vol(cena, BRANCO), nesgas = [0, 1].map(() => vol(cena, ROSA)), nesgas2 = [0, 1].map(() => vol(cena, AMARELO))
  const tronco = el('g', {}, cena)
  arte(tronco, `<path §c fill="${BRANCO}" d="M-40 -176C-72 -172 -92 -160 -92 -132C-92 -90 -66 -66 -64 0C-30 8 30 8 64 0C66 -66 92 -90 92 -132C92 -160 72 -172 40 -176Z"/><path §c fill="${CORPO_SOL}" d="M-34 -178L0 -72L34 -178Z"/><path fill="${OCRE}" d="M-26 -172L0 -150L26 -172Z"/>
    <path §c fill="${ROSA}" d="M-30 -184L-74 -172L-60 -112L-40 -118L0 -66Z"/><path §c fill="${ROSA}" d="M30 -184L74 -172L60 -112L40 -118L0 -66Z"/><path fill="${LARANJA}" d="${brilho(-50, -58, 11)}${brilho(50, -58, 11)}"/>
    <path §c fill="${AMARELO}" d="M-67 -10C-30 0 30 0 67 -10L69 14C30 24 -30 24 -69 14Z"/><path §c fill="${LARANJA}" d="${estrela(26)}" transform="translate(0 6)"/>`)
  const maoE = luva(cena, CORPO_SOL, { punho: ROSA, lado: 1 }), cabeca = el('g', {}, cena)
  const raios = Array.from({ length: 12 }, (_, i) => ({ g: arte(coroa, i % 2 ? `<path §c fill="${TIJOLO}" d="M-25 -84C-24 -116 -14 -138 8 -152C6 -132 16 -112 25 -84Z"/>` : `<path §c fill="${LARANJA}" d="M-29 -84C-26 -122 -12 -152 14 -174C10 -146 20 -118 29 -84Z"/>`), m: new Mola(0, 60, 5), i }))
  const idc = novoId('sol')
  arte(cabeca, `<clipPath id="${idc}"><circle r="103"/></clipPath><circle r="103" fill="${CORPO_SOL}"/><g clip-path="url(#${idc})"><path fill="${OCRE}" d="M96 -70C100 40 30 104 -70 84L0 130H130V-60Z"/><path d="M-78 -34C-68 -60 -48 -78 -24 -84" fill="none" stroke="#FFF0A8" stroke-width="13" stroke-linecap="round"/></g><circle §c r="103" fill="none"/>
    <ellipse cx="-62" cy="34" rx="18" ry="12" fill="${LARANJA}"/><ellipse cx="64" cy="34" rx="18" ry="12" fill="${LARANJA}"/>`)
  const oculos = arte(cabeca, `<path §c fill="${TINTA}" d="M-88 -34C-60 -42 -32 -40 -10 -32H10C32 -40 60 -42 88 -34C90 10 74 26 46 26C22 26 10 8 6 -10H-6C-10 8 -22 26 -46 26C-74 26 -90 10 -88 -34Z"/><path d="M-70 -20L-50 -22L-60 14L-72 6ZM-40 -22L-30 -22L-44 14H-52ZM22 -20L42 -22L32 14L20 4ZM52 -22L62 -22L48 14H40Z" fill="${ROSA}"/>`), sobr = traco(cabeca, TINTA, 9)
  const idb = novoId('riso'), RISO = 'M-46 0C-18 12 22 12 50 -6C48 30 28 46 2 46C-24 46 -42 28 -46 0Z', boca = el('g', {}, cabeca)
  arte(boca, `<clipPath id="${idb}"><path d="${RISO}"/></clipPath><path fill="${TINTA}" d="${RISO}"/><g clip-path="url(#${idb})"><ellipse cx="6" cy="48" rx="26" ry="17" fill="${ROSA}"/><path fill="#fff" d="M-50 -10C-18 8 22 8 54 -16V8C24 24 -20 24 -50 12Z"/></g><path §c fill="none" d="${RISO}"/>`)
  const pesoC = new Mola(0, 45, 8)

  return (t, dt, { olhar, ac }) => {
    // globo girando: os meridianos andam
    const gx = 474 + onda(t, 5) * 5; por(globo, gx, 128, onda(t, 5) * 1.5)
    let g = '', c = '', r = ''
    const lat = [-0.95, -0.55, -0.18, 0.18, 0.55, 0.95].map((v) => Math.sin(v) * R * 1.08)
    lat.forEach((y) => { const w = Math.sqrt(Math.max(0, R * R - y * y)); g += `M${f(-w)} ${f(y - 2)}Q0 ${f(y + 9)} ${f(w)} ${f(y - 2)}` })
    const n = 8, gi = (t * 0.35) % 1, X = (k, y) => Math.sin(((k + gi) / n - 0.5) * Math.PI) * Math.sqrt(Math.max(0, R * R - y * y)), Q = Math.floor(t * 0.35)
    for (let k = 0; k < n; k++) {
      g += 'M' + lat.map((y) => `${f(X(k, y))} ${f(y + 3)}`).join('L')
      for (let j = 0; j < 5; j++) { const h = ((k - Q + 800) * 7 + j * 5) % 9; if (h > 2) continue; const a = `M${f(X(k, lat[j]))} ${f(lat[j] + 3)}L${f(X(k + 1, lat[j]))} ${f(lat[j] + 3)}L${f(X(k + 1, lat[j + 1]))} ${f(lat[j + 1] + 3)}L${f(X(k, lat[j + 1]))} ${f(lat[j + 1] + 3)}Z`; if (h) c += a; else r += a }
    }
    d(grade, g); d(claras, c || 'M0 0'); d(rosas, r || 'M0 0')
    luzes.forEach((q) => { const s = 0.72 + 0.28 * onda(t, 1.6, q.i * 1.7); por(q.g, q.x, q.y, 0, s) })

    // dança: o quadril vai de um lado para o outro e os joelhos marcam o tempo
    const bat = onda(t, 1.5), quica = Math.abs(onda(t, 1.5, 0.4)), q = pesoC.passo(bat, dt)
    const H = [272 + q * 15, 574 + quica * 9 - ac * 6], incl = -q * 5 + ac * 2
    const co = Math.cos(rad(incl)), si = Math.sin(rad(incl)), noT = (x, y) => [H[0] + x * co - y * si, H[1] + x * si + y * co]
    const A = [[184 + onda(t, 3, 1) * 5, 782], [392 + ac * 20, 772 - ac * 26]], ang = [0, -4 - ac * 16], ver = [-1, 1]
    const l = (u) => (u < 0.42 ? lerp(84, 70, u / 0.42) : lerp(70, 128, (u - 0.42) / 0.58))
    const es = A.map((p, i) => membro([H[0] + (i ? 31 : -31), H[1] + 16], p, 101, 100, i ? -1 : 1, 50))
    es.forEach((e, i) => {
      por(pes[i].g, e.fim[0], e.fim[1], ang[i], ver[i], 1); pes[i].eixo.forEach((w) => por(w.g, w.x, 66, t * 160 * (i ? 1 : -1)))
      const ab = trecho(e, 0.46, 0.985, 8), k = (w0, w1) => { const L = [], D = []; ab.forEach((_, j) => { const u = j / 8, w = lerp(0, 1, u); L.push(aoLado(ab, u, w0 * w)); D.push(aoLado(ab, u, w1 * w)) }); return linhaLisa(L) + 'L' + linhaLisa(D.reverse()).slice(1) + 'Z' }
      d(nesgas[i], k(-30, 30)); d(nesgas2[i], k(-13, 13))
    })
    d(calcaP, calca(es[0], es[1], l, [noT(-66, 4), noT(66, 4)], [H[0], H[1] + 78]))
    por(tronco, H[0], H[1], incl)
    // mão na cintura e o dedo do disco apontando para o globo
    const sE = noT(-72, -138), sD = noT(72, -138)
    const eE = membro(sE, noT(-108, -20), 98, 88, 1, 46); bracoE(eE); por(maoE, ...eE.fim, anguloFim(eE) + 4, 0.86)
    const baixo = [H[0] + 196, H[1] - 40], alto = [H[0] + 208, H[1] - 296], sob = Math.min(1.08, 0.5 + 0.42 * onda(t, 3, 0.6) + ac * 0.6), alvo = [lerp(baixo[0], alto[0], sob) + Math.sin(sob * Math.PI) * 24, lerp(baixo[1], alto[1], sob)]
    const eD = membro(sD, alvo, 98, 96, 1, 50); bracoD(eD); por(maoD, ...eD.fim, anguloFim(eD))
    const K = noT(-2 - q * 4, -268); por(cabeca, ...K, -q * 5 + onda(t, 3) * 2)
    por(coroa, ...K, onda(t, 9) * 12)
    raios.forEach((w) => { const v = w.m.passo(onda(t, 1.5, w.i * 0.52) * 6, dt), s = 0.95 + 0.07 * onda(t, 1.5, w.i * 1.1) + ac * 0.07; por(w.g, 0, 0, w.i * 30 + v * 0.6, 1, s) })
    por(oculos, olhar[0] * 5, olhar[1] * 3 - ac * 4); d(sobr, `M${f(-76 + olhar[0] * 4)} ${f(-56 - ac * 8)}Q-50 ${f(-74 - ac * 10)} -24 ${f(-60 - ac * 8)}M${f(26 + olhar[0] * 4)} ${f(-60 - ac * 8)}Q52 ${f(-74 - ac * 10)} 78 ${f(-56 - ac * 8)}`)
    por(boca, olhar[0] * 3, 40, 0, 1, 0.9 + ac * 0.2)
  }
}

export function jupi(svg) {
  const PELE = '#FFC9A3', R = 176, RX = 260, RY = 66, ANEL = 30
  const fatia = arte(svg, `<circle §c r="62" fill="${LARANJA}"/><circle r="50" fill="${CREME}"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path transform="rotate(${i * 60})" fill="#FF9A3D" d="M0 -8L17 -38C10 -46 -10 -46 -17 -38Z"/>`).join('')}`)
  const est = arte(svg, `<path §c fill="${CREME}" d="${brilho(666, 690, 26)}"/><path §c fill="${ROSA}" d="${brilho(196, 356, 22)}"/>`)
  const cena = el('g', {}, svg)
  const anelTras = el('g', {}, cena)
  const anel = (g, so) => { const a = so > 0 ? `M${RX} 0A${RX} ${RY} 0 0 1 ${-RX} 0` : `M${-RX} 0A${RX} ${RY} 0 0 1 ${RX} 0`; arte(g, `<path d="${a}" fill="none" stroke="${TINTA}" stroke-width="${ANEL + 12}" stroke-linecap="butt"/><path d="${a}" fill="none" stroke="${so > 0 ? AMARELO : OCRE}" stroke-width="${ANEL}"/><path d="${a}" fill="none" stroke="${so > 0 ? ROSA : ROSA2}" stroke-width="9"/>`) }
  anel(anelTras, -1)
  const pernas = [0, 1].map(() => peca(cena, PELE, (u) => lerp(56, 46, u), { barra: false })), meias = [0, 1].map(() => ({ m: peca(cena, CREME, () => 54, { barra: false, reta: true }), a: peca(cena, AZUL, () => 54, { reta: true }) })), pes = [0, 1].map(() => tenis(cena, { cor: AZUL, faixa: ROSA }))
  const bracos = [0, 1].map(() => peca(cena, PELE, (u) => lerp(52, 40, u), { barra: false })), luas = [0, 1].map((i) => arte(cena, `<path d="M0 46V-60" stroke="${TINTA}" stroke-width="19" stroke-linecap="round"/><path d="M0 46V-60" stroke="${CREME}" stroke-width="8" stroke-linecap="round"/><g transform="translate(0 -94) scale(.92)"><circle §c r="42" fill="${i ? CREME : AMARELO}"/><circle cx="-13" cy="-9" r="10" fill="${i ? '#E6D3B8' : OCRE}"/><circle cx="15" cy="9" r="8" fill="${i ? '#E6D3B8' : OCRE}"/><circle cx="9" cy="-19" r="5" fill="${i ? '#E6D3B8' : OCRE}"/></g>`)), maos = [0, 1].map((i) => punhoFechado(cena, ROSA, { punho: AZUL, lado: i ? -1 : 1 }))
  const corpo = el('g', {}, cena), id = novoId('jupi')
  arte(corpo, `<clipPath id="${id}"><circle r="${R}"/></clipPath><circle r="${R}" fill="${PELE}"/>`)
  const dentro = el('g', { 'clip-path': `url(#${id})` }, corpo), faixas = [[-74, 40, '#F08A5B'], [8, 26, CREME], [66, 40, TIJOLO], [128, 60, '#A62F14']].map(([y, h, c]) => ({ y, h, p: forma(dentro, c) }))
  arte(dentro, `<path fill="${TINTA}" opacity=".14" d="M128 -140C190 10 90 170 -90 158L0 220H220V-140Z"/><path fill="${AZUL}" d="M-190 -112C-90 -150 90 -150 190 -112V-230H-190Z" opacity="0"/><path §c fill="${AZUL}" d="M-196 -98C-90 -142 90 -142 196 -98V-138C90 -186 -90 -186 -196 -138Z"/><path d="M-190 -118C-90 -162 90 -162 190 -118" fill="none" stroke="${CREME}" stroke-width="9"/><path d="M-150 -40C-146 -56 -140 -68 -132 -80" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".8"/>`)
  arte(corpo, `<circle §c r="${R}" fill="none"/><ellipse cx="-98" cy="22" rx="24" ry="15" fill="${ROSA}"/><ellipse cx="104" cy="22" rx="24" ry="15" fill="${ROSA}"/>`)
  const olhos = [0, 1].map((i) => olho(corpo, { r: 33, ry: 38, pele: TIJOLO, contorno: 5, meia: 0.3, giro: i ? 4 : -4 })), sobr = traco(corpo, TINTA, 10)
  const boca = el('g', {}, corpo), idb = novoId('mancha')
  arte(boca, `<clipPath id="${idb}"><ellipse rx="44" ry="24"/></clipPath><ellipse §c rx="70" ry="44" fill="#FF4B33"/><path d="M-46 -24C-36 -32 -24 -34 -14 -34" fill="none" stroke="#FFA08F" stroke-width="8" stroke-linecap="round"/><ellipse rx="44" ry="24" fill="#5A0F1E"/><g clip-path="url(#${idb})"><path d="M-46 -30H46V-10C20 -4 -20 -4 -46 -10Z" fill="#fff"/><ellipse cx="4" cy="26" rx="26" ry="13" fill="${ROSA}"/></g><ellipse rx="44" ry="24" fill="none" stroke="${TINTA}" stroke-width="5"/>`)
  const anelFrente = el('g', {}, cena); anel(anelFrente, 1); arte(anelFrente, `<path d="M-222 28C-196 42 -170 50 -140 56" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`)
  const atras = new Mola(0, 40, 6)

  return (t, dt, { olhar, ac, pisca }) => {
    const volta = 1.7, w = (t / volta) * Math.PI * 2, bx = Math.cos(w), by = Math.sin(w), sobe = -ac * 14
    por(est, 0, onda(t, 3.3) * 7); por(fatia, 218, 712 + onda(t, 3) * 8, t * 14 % 360)
    // o corpo faz um círculo e o anel responde do lado oposto
    const C = [426 + bx * 12, 392 + by * 6 + sobe], g = atras.passo(-bx * 4, dt); por(corpo, C[0], C[1], g)
    const N = [426 - bx * 26, 456 + by * 8 + sobe * 0.5], ga = -7 + by * 5; por(anelTras, ...N, ga); por(anelFrente, ...N, ga)
    faixas.forEach(({ y, h, p }, i) => { const k = onda(t, 5, i) * 9, z = 14 * (i % 2 ? 1 : -1); d(p, `M-200 ${f(y + k)}C-110 ${f(y - 22 + z - k)} 80 ${f(y + 24 + z + k)} 200 ${f(y - k)}V${f(y + h + k)}C90 ${f(y + h + 26 - k)} -100 ${f(y + h - 16 + k)} -200 ${f(y + h - k)}Z`) })
    ;[-1, 1].forEach((s, i) => {
      const q = [C[0] + s * 66, C[1] + 146], pe = [426 + s * 106, 784 - (s * by > 0.6 ? (s * by - 0.6) * 24 : 0)], e = membro(q, pe, 116, 116, -s, 54); pernas[i](e); meias[i].m(trecho(e, 0.56, 1, 8)); meias[i].a(trecho(e, 0.63, 0.72, 3)); por(pes[i], e.fim[0], e.fim[1], 0, s, 1)
      const o = [C[0] + s * 148, C[1] - 70], bate = onda(t, volta / 2, i * Math.PI) * 12, al = [C[0] + s * (186 + ac * 6), C[1] - 170 - ac * 14 + bate * 0.4], b = membro(o, al, 86, 80, s, 46); bracos[i](b)
      const am = -90 - s * (6 - bate * 0.9); por(maos[i], ...b.fim, am); const r = rad(am), px = [b.fim[0] + Math.cos(r) * 32, b.fim[1] + Math.sin(r) * 32]; por(luas[i], px[0], px[1], s * 26 + bate * 1.2)
    })
    olhos[0].ver(-46, -40, olhar, pisca(0)); olhos[1].ver(50, -40, olhar, pisca(0))
    d(sobr, `M-82 ${f(-96 - ac * 8)}Q-52 ${f(-112 - ac * 10)} -22 ${f(-98 - ac * 8)}M24 ${f(-98 - ac * 8)}Q54 ${f(-112 - ac * 10)} 84 ${f(-96 - ac * 8)}`)
    por(boca, 4 + olhar[0] * 3, 58, -4, 1 - ac * 0.06, 0.86 + ac * 0.34 + 0.06 * onda(t, volta))
  }
}
