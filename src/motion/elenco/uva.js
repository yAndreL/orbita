/** Uva: Cacho canta com um black power de bagos; Lua cochila sentada no balanço. */
import { TINTA, f, lerp, rad, onda, el, forma, por, d, Mola, trecho, anguloFim, aoLado, linhaLisa, brilho, novoId, membro, tubo, LINHA, risco, peca, curva, arte, reflexo, mao, punho, PE, sapato, olho, sorriso, rabisco, BRANCO } from './traco.js'

const AMARELO = '#FFD84F', OCRE = '#F0A92B', PINK = '#EB2F66', PINK2 = '#B71A4B', UVA = '#4A2A9C', UVA2 = '#6A45C9', LILAS = '#B99CFA', PELE = '#D98A52', VERDE = '#2E8B4A', CEU = '#8CC4FA', AZUL = '#4F7FE8', LUZ = '#FFE38F'

export function cacho(svg) {
  const soltas = [0, 1, 2].map((i) => arte(svg, i % 2 ? `<path d="M0 0V-52M40 -8V-60" stroke="${TINTA}" stroke-width="5" stroke-linecap="round"/><path d="M0 -52L40 -60V-46L0 -38Z" fill="${TINTA}"/><ellipse cx="-11" cy="2" rx="14" ry="10" transform="rotate(-14)" fill="${TINTA}"/><ellipse cx="29" cy="-4" rx="14" ry="10" transform="rotate(-14 29 -4)" fill="${TINTA}"/>` : `<path fill="${BRANCO}" d="${brilho(0, 0, 30)}"/>`))
  const cena = el('g', { transform: 'translate(28 90) scale(.9)' }, svg), cabo = risco(cena, TINTA, '', 6)
  const LP = (u) => lerp(138, 100, u), LB = (u) => lerp(96, 76, u)
  const cabelo = el('g', {}, cena)
  const B = [[-150, 66, 52], [150, 60, 52], [-176, -6, 56], [174, -12, 56], [-150, -84, 60], [150, -90, 60], [-92, -148, 62], [94, -152, 62], [0, -176, 64], [-70, -60, 74], [74, -62, 74], [0, -86, 84], [-108, 10, 60], [110, 6, 60]]
  arte(cabelo, `${B.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${UVA}"/>`).join('')}${[[-176, -6, 40, 200], [174, -12, 40, -20], [-150, -84, 42, 215], [150, -90, 42, -40], [-92, -148, 44, 240], [94, -152, 44, -62], [0, -176, 44, -90], [-54, -92, 46, 235], [58, -96, 46, -55], [-150, 66, 34, 160], [150, 60, 34, 20]].map(([x, y, r, g]) => { const a = rad(g - 52), b = rad(g + 52); return `<path fill="none" stroke="${LILAS}" stroke-width="${LINHA}" stroke-linecap="round" d="M${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}A${r} ${r} 0 0 1 ${f(x + Math.cos(b) * r)} ${f(y + Math.sin(b) * r)}"/>` }).join('')}${reflexo(-120, -178, 42, 0.8)}
    <path §l stroke-dasharray="70 12 24 10 200" d="M212 -88C230 -60 236 -20 234 16"/>`)
  const folhas = arte(cabelo, `<path d="M0 -232C-4 -256 4 -272 20 -282" fill="none" stroke="#7A4B28" stroke-width="13" stroke-linecap="round"/><path fill="${VERDE}" d="M-2 -238C-28 -290 -92 -294 -132 -264C-106 -224 -50 -212 -2 -238Z"/><path §b d="M-20 -244C-50 -258 -78 -264 -106 -262M-52 -258L-62 -276M-66 -262L-60 -244"/><path fill="#58B04A" d="M8 -238C28 -278 80 -284 112 -258C88 -226 44 -218 8 -238Z"/><path §l stroke-dasharray="50 10 100" d="M22 -234C52 -222 86 -232 112 -254"/>`)
  const bracoE = peca(cena, AMARELO, LB, { linhas: [{ lado: -1, de: 0.1, ate: 0.95, dentro: -4, desvio: 9, vaos: '110 12 28 10 160' }] }), maoE = mao(cena, PELE, { lado: -1, larg: 66 }), punE = peca(cena, BRANCO, () => 80, { a: '|' })
  const pernas = [0, 1].map((i) => ({ p: peca(cena, AMARELO, LP, { linhas: [{ lado: i ? -1 : 1, de: 0.1, ate: 0.94, dentro: -5, desvio: 12, vaos: '140 13 30 12 200' }] }), s: sapato(cena, BRANCO, { larg: 102, brilha: false }) }))
  const LT = (u) => lerp(196, 190, u) - 22 * Math.sin(u * Math.PI)
  const tronco = peca(cena, AMARELO, LT, { b: 'o' }), lado = risco(cena, TINTA, '90 13 26 11 200')
  const roupa = arte(cena, `<path fill="${BRANCO}" d="M-40 -16L2 146L46 -16Z"/><path §l d="M-14 18Q3 32 20 18M-9 48Q3 60 16 48M-4 78Q4 87 11 78"/><path fill="${PINK}" d="M-38 -34L-100 -4L-72 78L-46 54L4 154L-16 18Z"/><path fill="${PINK}" d="M42 -34L102 -8L78 74L52 52L4 154L24 18Z"/><path §l stroke-dasharray="60 11 24 9 120" d="M-94 4L-68 86L-44 64L-2 146"/><path §l d="M4 160V214"/><circle cx="24" cy="176" r="7" fill="${PINK}"/><circle cx="25" cy="204" r="7" fill="${PINK}"/>${rabisco.mola(-58, 126, 0.8, OCRE, 14)}${rabisco.mola(72, 122, 0.8, OCRE, -20)}${rabisco.astro(-40, 176, 11, PINK)}${rabisco.mola(66, 190, 0.7, OCRE, 30)}${rabisco.astro(-78, 74, 9, OCRE)}`)
  const cab = el('g', {}, cena)
  arte(cab, `<circle cx="-84" cy="24" r="21" fill="${PELE}"/><circle cx="86" cy="22" r="21" fill="${PELE}"/><circle cx="-88" cy="52" r="10" fill="${AMARELO}"/><circle cx="90" cy="50" r="10" fill="${AMARELO}"/><path fill="${PELE}" d="M-84 -30C-80 -84 82 -84 86 -30V26C86 84 48 112 0 112C-48 112 -84 84 -84 26Z"/><path §l stroke-dasharray="90 12 24 10 200" d="M93 20C92 84 56 118 8 119"/><ellipse cx="-56" cy="42" rx="17" ry="11" fill="${PINK}" opacity=".5"/><ellipse cx="60" cy="40" rx="17" ry="11" fill="${PINK}" opacity=".5"/><path §l d="M-68 36C-65 47 -54 51 -45 45M72 34C70 45 59 49 50 43"/><path §l d="M-4 -8C-9 8 -13 22 0 24C11 25 13 14 7 10"/>`)
  const olhos = [0, 1].map(() => olho(cab, { r: 25, tampa: UVA2 })), sobr = risco(cab, TINTA, '', 5), boca = el('g', {}, cab), idb = novoId('canto'), BOCA = 'M-36 -6C-16 -16 18 -16 38 -6C42 30 26 50 1 50C-24 50 -40 30 -36 -6Z'
  arte(boca, `<clipPath id="${idb}"><path d="${BOCA}"/></clipPath><path fill="${PINK2}" d="${BOCA}"/><g clip-path="url(#${idb})"><path fill="#fff" d="M-44 -20H46V4C18 10 -18 10 -44 4Z"/><ellipse cx="2" cy="50" rx="27" ry="17" fill="${PINK}"/></g><path §l stroke-dasharray="70 11 200" d="M-42 0C-44 34 -26 57 2 56"/>`)
  const topete = arte(cab, `<circle cx="-62" cy="-62" r="42" fill="${UVA2}"/><circle cx="66" cy="-64" r="42" fill="${UVA2}"/><circle cx="0" cy="-74" r="46" fill="${UVA2}"/>${[[-62, -62, 28, 230], [66, -64, 28, -50], [0, -74, 31, -90]].map(([x, y, r, g]) => { const a = rad(g - 55), b = rad(g + 55); return `<path fill="none" stroke="${LILAS}" stroke-width="${LINHA}" stroke-linecap="round" d="M${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}A${r} ${r} 0 0 1 ${f(x + Math.cos(b) * r)} ${f(y + Math.sin(b) * r)}"/>` }).join('')}`)
  const bracoD = peca(cena, AMARELO, LB, { linhas: [{ lado: 1, de: 0, ate: 0.9, dentro: 0, desvio: 3, vaos: '110 12 28 10 160' }, { lado: -1, de: 0.02, ate: 0.24, dentro: 0, desvio: 8 }] })
  const mic = arte(cena, `<path d="M0 -20V74" stroke="${TINTA}" stroke-width="24" stroke-linecap="round"/><path d="M-15 -26H15" stroke="${PINK}" stroke-width="13" stroke-linecap="round"/><circle cy="-58" r="33" fill="${CEU}"/><path §b d="M-30 -70Q0 -56 30 -70M-33 -54Q0 -38 33 -54M-12 -89Q-20 -58 -12 -28M12 -89Q20 -58 12 -28"/><path §l stroke-dasharray="46 10 90" d="M-37 -46C-32 -28 -18 -20 -2 -20"/>`), punD = peca(cena, BRANCO, () => 80, { a: '|' }), maoD = punho(cena, PELE, { lado: 1, larg: 66 })
  const pende = new Mola(0, 34, 5), cabM = new Mola(0, 50, 5)

  return (t, dt, { olhar, ac, pisca }) => {
    const bat = onda(t, 1.7), v = pende.passo(bat, dt), quica = Math.abs(onda(t, 1.7, 0.5)) * 7
    const H = [292 + v * 10, 604 + quica], T = [H[0] - 8 - v * 12 - ac * 22, H[1] - 186], esp = curva(T, [(T[0] + H[0]) / 2 - v * 8, (T[1] + H[1]) / 2], H, 22)
    ;[[-1, 128], [1, 456]].forEach(([s, x], i) => { const e = membro([H[0] + s * 44, H[1] + 24], [x, 878 - PE], 126, 112, -s, 84); pernas[i].p(e); por(pernas[i].s, e.fim[0], e.fim[1], (anguloFim(e) - 90) * 0.4, s, 1) })
    tronco(esp); d(lado, linhaLisa(Array.from({ length: 11 }, (_, i) => aoLado(esp, 0.1 + i * 0.075, -LT(0.1 + i * 0.075) / 2 - 5 + i * 0.8))))
    const inc = (Math.atan2(H[1] - T[1], H[0] - T[0]) * 180) / Math.PI - 90; por(roupa, T[0], T[1] - 60, inc)
    const eE = membro([T[0] - 62, T[1] + 12], [T[0] - 204 + bat * 8, T[1] - 62 - bat * 18 - ac * 54], 116, 108, -1, 66); bracoE(eE); punE(trecho(eE, 0.86, 1, 3)); por(maoE, ...eE.fim, anguloFim(eE))
    const K = [T[0] + 2 - ac * 6, T[1] - 146], gc = -4 + v * 4 - ac * 9; por(cab, ...K, gc)
    const ca = cabM.passo(gc + bat * 3, dt); por(cabelo, K[0], K[1] - 8, ca, 1 + ac * 0.03); por(topete, 0, 0, (ca - gc) * 0.4); por(folhas, 0, 0, (ca - gc) * 0.8)
    const cg = Math.cos(rad(gc)), sg = Math.sin(rad(gc)), M = [K[0] + 96 * cg - (134 - ac * 6) * sg, K[1] + 96 * sg + (134 - ac * 6) * cg], gm = -32 + gc; por(mic, ...M, gm)
    const am = gm - 90, r = rad(am), pul = [M[0] - Math.cos(r) * 28, M[1] - Math.sin(r) * 28], eD = membro([T[0] + 74, T[1] + 88], [pul[0] + 8, pul[1] + 10], 106, 104, 1, 60); bracoD(trecho(eD, 0, 0.97, 22)); punD(trecho(eD, 0.86, 1, 3)); por(maoD, ...pul, am)
    const g2 = rad(gm), fi = [M[0] - Math.sin(g2) * 80, M[1] + Math.cos(g2) * 80]; d(cabo, `M${f(fi[0])} ${f(fi[1])}C${f(fi[0] + 74)} ${f(fi[1] + 100)} ${f(560 + v * 20)} 700 ${f(520 + v * 10)} 960V2400`)
    const canta = 0.5 + 0.25 * onda(t, 0.85) + ac * 0.5, ab = pisca(0) * (1 - ac); olhos[0].ver(-36, -18, olhar, ab, 0.36); olhos[1].ver(40, -18, olhar, ab, 0.36)
    d(sobr, `M-64 ${f(-50 - ac * 6)}Q-40 ${f(-62 - ac * 8)} -16 ${f(-50 + ac * 5)}M18 ${f(-50 + ac * 5)}Q44 ${f(-62 - ac * 8)} 68 ${f(-50 - ac * 6)}`)
    por(boca, 2, 52, 0, 0.92 + ac * 0.14, 0.56 + canta * 0.5)
    soltas.forEach((n, i) => { const q = (t * 0.2 + i / 3) % 1; por(n, 500 + i * 26 + onda(t, 2.4, i) * 14, 330 - q * 250, onda(t, 2.2, i) * 12, 0.55 + 0.45 * Math.sin(q * Math.PI)); n.setAttribute('opacity', f(Math.min(1, Math.sin(q * Math.PI) * 3))) })
  }
}

export function lua(svg) {
  const PIV = [440, -760]
  const est = [[232, 128, 26], [676, 690, 26], [190, 716, 20]].map(([x, y, r], i) => ({ g: arte(svg, `<path fill="${BRANCO}" d="${brilho(0, 0, r)}"/>`), x, y, i }))
  const NUVEM = 'M-150 34C-150 -4 -112 -18 -84 -6C-78 -52 -16 -62 8 -26C34 -48 78 -34 78 0C116 -10 150 6 150 34Z', nuv = [arte(svg, `<path fill="${BRANCO}" d="${NUVEM}"/><path §l stroke-dasharray="70 13 24 10 200" d="M-86 -14C-78 -60 -16 -68 10 -34C34 -56 82 -42 86 -10"/>`), arte(svg, `<path fill="${CEU}" d="${NUVEM}"/><path §b stroke-dasharray="60 11 200" d="M-60 16C-40 4 -20 6 -6 18"/>`)]
  const cena = el('g', {}, svg)
  arte(cena, `<path d="M186 -900V600M668 -900V600" stroke="${BRANCO}" stroke-width="9"/><path §l stroke-dasharray="160 18 60 14 240 20" d="M195 -300V590M677 -300V590"/>`)
  const LB = () => 58, bracoE = peca(cena, LUZ, LB, { b: 'o' }), bracoD = peca(cena, LUZ, LB, { b: 'o', linhas: [{ lado: 1, de: 0.2, ate: 0.95, dentro: -5, desvio: 8, vaos: '70 11 200' }] })
  arte(cena, `<path fill="${PINK}" d="M146 584H708V624H146Z"/><path §b stroke-dasharray="110 16 40 14 200" d="M162 596H650"/><path §l stroke-dasharray="190 15 60 14 260" d="M150 631H704"/><circle cx="186" cy="604" r="8" fill="${AMARELO}"/><circle cx="668" cy="604" r="8" fill="${AMARELO}"/>`)
  const id = novoId('lua'), LUA = 'M500 176C402 134 296 170 246 262C190 368 226 520 342 578C424 616 524 598 584 536C600 518 588 498 566 501C478 510 414 446 412 362C410 286 446 226 504 206C522 199 520 184 500 176Z'
  const corpo = arte(cena, `<clipPath id="${id}"><path d="${LUA}"/></clipPath><path fill="${LUZ}" d="${LUA}"/><g clip-path="url(#${id})"><path fill="${CEU}" d="M200 520C330 500 470 510 620 470V660H200Z"/><path d="M214 552C340 532 470 542 620 506M224 584C340 566 470 574 600 548" stroke="#fff" stroke-width="13" fill="none"/></g>
    <path §l stroke-dasharray="190 16 44 13 230" d="M352 166C292 182 252 214 232 262C186 366 214 494 300 556"/><path §l stroke-dasharray="80 12 200" d="M424 330C410 410 446 474 512 494"/><path §l d="M256 440C256 424 282 424 282 440S256 456 256 440ZM300 478C300 468 317 468 317 478S300 488 300 478ZM420 480C420 466 442 466 442 480S420 494 420 480Z"/>${reflexo(276, 268, 24, 0.95)}`)
  const rosto = el('g', {}, corpo), cil = risco(rosto, TINTA, '', 5), olhos = [0, 1].map(() => olho(rosto, { r: 25, tampa: OCRE }))
  arte(rosto, `<path §l d="M316 356C308 374 304 390 320 392C332 393 335 381 328 377"/><ellipse cx="264" cy="394" rx="19" ry="13" fill="${PINK}" opacity=".5"/><ellipse cx="380" cy="398" rx="19" ry="13" fill="${PINK}" opacity=".5"/><path §l d="M250 390C252 401 264 405 274 399M392 392C390 404 378 408 368 402"/>`)
  const boca = sorriso(rosto, PINK, { larg: 58, grossa: 18 })
  // touca: um cone só, com faixas retas, que cai para o lado
  const WT = (u) => lerp(172, 36, Math.pow(u, 0.8)), touca = peca(cena, AZUL, WT, { a: '|' }), faixas = [0, 1, 2].map(() => forma(cena, BRANCO)), dobra = risco(cena, TINTA, '130 13 30 11 200')
  const pom = arte(cena, `<circle r="35" fill="${BRANCO}"/><path §l stroke-dasharray="6 9" d="M-18 -10C-8 -22 12 -22 20 -8"/><path §l stroke-dasharray="50 10 100" d="M40 -4C40 22 18 40 -6 40"/>`), barra = arte(cena, `<path fill="${BRANCO}" d="M-114 -26C-40 -40 40 -40 114 -26C126 -10 126 12 114 26C40 12 -40 12 -114 26C-126 12 -126 -10 -114 -26Z"/><path §l stroke-dasharray="9 10" d="M-96 0C-40 -13 40 -13 96 0"/>`)
  const LP = (u) => lerp(104, 90, u), pernas = [0, 1].map((i) => ({ p: peca(cena, CEU, LP, { linhas: [{ lado: i ? -1 : 1, de: 0.12, ate: 0.95, dentro: -5, desvio: 10, vaos: '80 12 24 10 120' }] }), l: [0, 1, 2].map(() => peca(cena, BRANCO, () => 96, { a: '|' })), j: risco(cena, TINTA, '64 11 40 9 120') })), pant = [0, 1].map(() => { const g = sapato(cena, PINK, { larg: 94 }); arte(g, `<circle cx="66" cy="10" r="19" fill="${BRANCO}"/><path §l stroke-dasharray="5 7" d="M56 4C62 -3 72 -3 77 5"/>`); return g })
  const mE = punho(cena, LUZ, { lado: 1, larg: 58 }), mD = punho(cena, LUZ, { lado: -1, larg: 58 })
  const zs = [0, 1, 2].map(() => arte(svg, `<path d="M-15 -18H15L-15 18H15" fill="none" stroke="${BRANCO}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`))
  const px = new Mola(610, 26, 3.4), py = new Mola(150, 26, 3.4), pe = [new Mola(0, 22, 3), new Mola(0, 22, 3)]
  let antes = 0

  return (t, dt, { olhar, ac }) => {
    const a = onda(t, 4.6) * (2 + ac * 1.1), vel = (a - antes) / Math.max(dt, 0.001); antes = a
    cena.setAttribute('transform', `translate(22 46) scale(.95) rotate(${f(a * 100) / 100} ${PIV[0]} ${PIV[1]})`)
    est.forEach((e) => por(e.g, e.x, e.y + onda(t, 3.7, e.i * 2) * 7, 0, 0.85 + 0.15 * onda(t, 2, e.i * 2))); por(nuv[0], 612 + onda(t, 11) * 14, 850); por(nuv[1], 236 + onda(t, 9, 1) * 12, 862, 0, 0.62)
    const x = px.passo(616 - vel * 5, dt), y = py.passo(176 + Math.abs(vel) * 1.4 - ac * 56, dt), P0 = [398, 196], P1 = [372, 84], P2 = [520, 40], P3 = [x, y], e = Array.from({ length: 19 }, (_, i) => { const u = i / 18, w = 1 - u; return [0, 1].map((k) => w * w * w * P0[k] + 3 * w * w * u * P1[k] + 3 * w * u * u * P2[k] + u * u * u * P3[k]) })
    touca(e); faixas.forEach((l, i) => { const u0 = 0.26 + i * 0.23, u1 = u0 + 0.1; d(l, tubo(trecho(e, u0, u1, 4), (u) => WT(lerp(u0, u1, u)) + 1, { a: '|' })) })
    d(dobra, linhaLisa(Array.from({ length: 13 }, (_, i) => aoLado(e, 0.1 + i * 0.068, -WT(0.1 + i * 0.068) / 2 - 5)))); por(pom, x + 4, y + 16); por(barra, 394, 208, -14)
    // dorme; no gesto, acorda e olha
    const ac2 = ac > 0.4 ? Math.min(1, (ac - 0.4) * 2.2) : 0; olhos.forEach((o, i) => { o.g.setAttribute('opacity', 1); o.ver(i ? 366 : 286, 344, olhar, Math.max(0.23, ac2), 0.24); if (!ac2) o.g.setAttribute('opacity', 0) })
    d(cil, ac2 ? 'M0 0' : 'M260 342Q286 368 312 344M268 356L259 368M285 362V377M303 356L311 367M342 346Q366 370 392 344M350 359L342 371M367 364V379M384 358L393 369'); cil.setAttribute('opacity', ac2 ? 0 : 1)
    boca.por(324, 424, 3, 0.1 + 0.15 * onda(t, 4.6) + ac * 0.7)
    ;[338, 458].forEach((q, i) => {
      const g = pe[i].passo(-a * 5 - vel * 0.6 + onda(t, 2.3, i * 2.4) * 7, dt), r = rad(90 - g * 0.8 + (i ? -4 : 4)), c = [[q, 578], [q, 626], [q + Math.cos(r) * 54, 626 + Math.sin(r) * 54], [q + Math.cos(r) * 128, 626 + Math.sin(r) * 128]]
      const p = Array.from({ length: 15 }, (_, k) => { const u = k / 14, w = 1 - u; return [0, 1].map((j) => w * w * w * c[0][j] + 3 * w * w * u * c[1][j] + 3 * w * u * u * c[2][j] + u * u * u * c[3][j]) })
      pernas[i].p(p); d(pernas[i].j, `M${q - 57} 604C${q - 60} 548 ${q - 34} 520 ${q} 520C${q + 34} 520 ${q + 58} 546 ${q + 56} 590`); pernas[i].l.forEach((l, k) => l(trecho(p, 0.34 + k * 0.22, 0.42 + k * 0.22, 3))); por(pant[i], p[14][0], p[14][1], anguloFim(p) - 90, i ? 1 : -1, 1)
    })
    const sb = -ac * 10, aE = -112, aD = -46, wE = [186 - Math.cos(rad(aE)) * 28, 408 + sb - Math.sin(rad(aE)) * 28], wD = [668 - Math.cos(rad(aD)) * 28, 424 + sb - Math.sin(rad(aD)) * 28], eE = membro([300, 486], wE, 66, 60, 1, 40), eD = membro([500, 512], wD, 98, 92, -1, 60); bracoE(eE); bracoD(eD); por(mE, ...wE, aE); por(mD, ...wD, aD)
    zs.forEach((z, i) => { const q = (t * 0.26 + i / 3) % 1; por(z, 462 + q * 84 + onda(t, 2, i) * 5, 432 - q * 190, -10 + q * 16, 0.5 + q * 0.7); z.setAttribute('opacity', f((1 - ac2) * Math.min(1, Math.sin(q * Math.PI) * 2.5))) })
  }
}
