/** Uva: Cacho canta com um black power de bagos; Lua cochila sentada no balanço. */
import { TINTA, f, lerp, rad, onda, el, forma, traco, por, d, Mola, trecho, anguloFim, linhaLisa, brilho, novoId, olho, vol, arte, membro, tubo, peca, calca, luva, punhoFechado, tenis, CREME, ROSA, AMARELO } from './traco.js'

const PELE = '#F6A66B', PELE2 = '#DE8248', UVA = '#6A3FD0', UVA2 = '#4A27A3', FOLHA = '#4C9A2E', OCRE = '#E9B92A', AZUL = '#3E63E8'
const bago = (x, y, r, cor) => `<circle §c cx="${x}" cy="${y}" r="${r}" fill="${cor}"/><path d="M${x - r * 0.5} ${y - r * 0.14}Q${x - r * 0.44} ${y - r * 0.5} ${x - r * 0.08} ${y - r * 0.56}" fill="none" stroke="#B79BF5" stroke-width="6.5" stroke-linecap="round"/>`

export function cacho(svg) {
  const notas = [0, 1, 2].map((i) => arte(svg, i % 2 ? `<path d="M0 0V-46M34 -8V-54" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/><path d="M0 -46L34 -54V-40L0 -32Z" fill="${TINTA}"/><ellipse cx="-9" cy="2" rx="13" ry="10" fill="${TINTA}"/><ellipse cx="25" cy="-6" rx="13" ry="10" fill="${TINTA}"/>` : `<path §c fill="${i ? CREME : AMARELO}" d="${brilho(0, 0, 28)}"/>`))
  const cabo = [traco(svg, TINTA, 9)]
  const cena = el('g', {}, svg)
  const pernas = [0, 1].map(() => peca(cena, CREME, () => 50, { barra: false })), pes = [0, 1].map(() => tenis(cena, { cor: ROSA, faixa: CREME }))
  const manga = (u) => lerp(64, 50, u)
  const calcas = vol(cena, AMARELO), vinco = traco(cena, TINTA, 4.5)
  const cabeloAtras = el('g', {}, cena), bracoE = peca(cena, AMARELO, manga), maoE = luva(cena, PELE, { punho: CREME, lado: -1 })
  const tronco = el('g', {}, cena)
  arte(tronco, `<rect §c x="-30" y="-222" width="60" height="70" rx="16" fill="${PELE2}"/><path §c fill="${CREME}" d="M-44 -184H44L50 0H-50Z"/><path §l d="M-14 -150Q0 -138 14 -150M-16 -120Q0 -108 16 -120M-16 -90Q0 -78 16 -90"/>
    <path §c fill="${AMARELO}" d="M-40 -184C-72 -180 -92 -170 -94 -142C-96 -96 -76 -60 -78 16C-56 26 -28 28 -4 26L-2 -58Z"/><path §c fill="${AMARELO}" d="M40 -184C72 -180 92 -170 94 -142C96 -96 76 -60 78 16C56 26 28 28 -4 26L-2 -58Z"/>
    <path §c fill="${ROSA}" d="M-36 -190L-70 -176L-66 -132L-46 -130L-54 -114L-2 -56Z"/><path §c fill="${ROSA}" d="M36 -190L70 -176L66 -132L46 -130L54 -114L-2 -56Z"/><circle §c cx="8" cy="-26" r="7" fill="${CREME}"/><circle §c cx="8" cy="2" r="7" fill="${CREME}"/><path §l d="M-62 -44H-36M36 -44H62"/><path §c fill="${ROSA}" d="M40 -60L58 -64L60 -46H40Z"/>`)
  const cabeca = el('g', {}, cena), atras = [[-126, 56, 38], [128, 52, 38], [-146, 2, 42], [146, -4, 42], [-140, -58, 44], [140, -62, 44], [-108, -112, 46], [106, -116, 46], [-58, -148, 46], [56, -152, 46], [0, -166, 46], [-84, -56, 50], [84, -58, 50], [-36, -96, 50], [38, -98, 50]]
  arte(cabeloAtras, atras.map(([x, y, r], i) => bago(x, y, r, i < 11 ? UVA2 : UVA)).join(''))
  arte(cabeca, `<ellipse §c cx="-80" cy="24" rx="17" ry="23" fill="${PELE2}"/><ellipse §c cx="80" cy="24" rx="17" ry="23" fill="${PELE2}"/><circle §c cx="-84" cy="54" r="9" fill="${AMARELO}"/><circle §c cx="84" cy="54" r="9" fill="${AMARELO}"/><path §c fill="${PELE}" d="M-80 -20C-80 -80 80 -80 80 -20V24C80 78 46 112 0 112C-46 112 -80 78 -80 24Z"/><ellipse cx="-54" cy="44" rx="17" ry="11" fill="${ROSA}"/><ellipse cx="54" cy="44" rx="17" ry="11" fill="${ROSA}"/><path §l d="M-6 22Q2 32 10 22"/>`)
  const olhos = [0, 1].map((i) => olho(cabeca, { r: 23, ry: 26, pele: UVA, contorno: 5, meia: 0.3, giro: i ? 5 : -5 })), sobr = traco(cabeca, TINTA, 10)
  const boca = el('g', {}, cabeca), idb = novoId('canto'), BOCA = 'M-32 -8C-14 -16 16 -16 34 -8C38 24 22 44 0 44C-22 44 -36 24 -32 -8Z'
  arte(boca, `<clipPath id="${idb}"><path d="${BOCA}"/></clipPath><path fill="${TINTA}" d="${BOCA}"/><g clip-path="url(#${idb})"><path fill="#fff" d="M-40 -20H40V-1C16 4 -16 4 -40 -1Z"/><ellipse cy="42" rx="24" ry="15" fill="${ROSA}"/></g><path §c fill="none" d="${BOCA}"/>`)
  const franja = arte(cabeca, [[-66, -52, 34], [66, -54, 34], [-24, -66, 36], [24, -68, 36]].map(([x, y, r]) => bago(x, y, r, UVA)).join(''))
  const folhas = arte(cabeca, `<path d="M2 -196C0 -216 6 -232 20 -240" fill="none" stroke="${TINTA}" stroke-width="20" stroke-linecap="round"/><path d="M2 -196C0 -216 6 -232 20 -240" fill="none" stroke="#7A5230" stroke-width="9" stroke-linecap="round"/><path §c fill="${FOLHA}" d="M0 -198C-22 -240 -72 -244 -104 -222C-84 -190 -40 -178 0 -198Z"/><path §l d="M-16 -204C-38 -216 -58 -220 -78 -218"/><path §c fill="#67B83F" d="M8 -200C22 -232 62 -236 88 -218C72 -190 36 -182 8 -200Z"/>`)
  const bracoD = peca(cena, AMARELO, manga)
  const mic = arte(cena, `<path §c fill="${TINTA}" d="M-13 -26H13L10 62H-10Z"/><rect §c x="-18" y="-36" width="36" height="17" rx="6" fill="${AMARELO}"/><circle §c cy="-58" r="28" fill="#D9DEEA"/><path §l d="M-25 -66Q0 -54 25 -66M-27 -50Q0 -38 27 -50M-9 -84Q-16 -58 -9 -32M9 -84Q16 -58 9 -32"/>`)
  const maoD = punhoFechado(cena, PELE, { punho: CREME, lado: -1 })
  const pende = new Mola(0, 34, 5), cabM = new Mola(0, 50, 5)

  return (t, dt, { olhar, ac, pisca }) => {
    const bat = onda(t, 1.7), v = pende.passo(bat, dt), quica = Math.abs(onda(t, 1.7, 0.5)) * 7
    const H = [282 + v * 9, 588 + quica], incl = -v * 3 - ac * 6, co = Math.cos(rad(incl)), si = Math.sin(rad(incl)), noT = (x, y) => [H[0] + x * co - y * si, H[1] + x * si + y * co]
    const es = [[172, 786], [398, 786]].map((p, i) => membro([H[0] + (i ? 36 : -36), H[1] + 18], p, 100, 98, i ? -1 : 1, 60))
    es.forEach((e, i) => { pernas[i](trecho(e, 0.8, 1, 5)); por(pes[i], e.fim[0], e.fim[1], 0, i ? 1 : -1, 1) })
    const b = es.map((e) => trecho(e, 0, 0.94, 20)); d(calcas, calca(b[0], b[1], (u) => lerp(84, 74, u), [noT(-76, 4), noT(76, 4)], [H[0], H[1] + 82]))
    d(vinco, b.map((e) => linhaLisa(trecho(e, 0.34, 0.92, 6))).join(''))
    por(tronco, H[0], H[1], incl)
    const canta = 0.55 + 0.25 * onda(t, 0.85) + ac * 0.5
    const eE = membro(noT(-72, -140), [H[0] - 206 + bat * 8, H[1] - 178 - bat * 16 - ac * 56], 92, 88, -1, 50); bracoE(eE); por(maoE, ...eE.fim, anguloFim(eE))
    const K = noT(-6, -298), gc = -4 + v * 4 - ac * 9; por(cabeca, ...K, gc)
    const ca = cabM.passo(gc + bat * 3, dt); por(cabeloAtras, ...K, ca, 1 + ac * 0.03); por(franja, 0, 0, (ca - gc) * 0.4); por(folhas, 0, 0, (ca - gc) * 1.4)
    // microfone sempre na frente da boca, o punho vai atrás dele
    const cg = Math.cos(rad(gc)), sg = Math.sin(rad(gc)), naC = (x, y) => [K[0] + x * cg - y * sg, K[1] + x * sg + y * cg], m = naC(108, 128 - ac * 6), gm = -46 + gc
    por(mic, ...m, gm)
    const eD = membro(noT(74, -138), [m[0] + 32, m[1] + 30], 92, 88, 1, 46); bracoD(eD); const am = -137 + gc * 0.6, r = rad(am); por(maoD, m[0] - Math.cos(r) * 32, m[1] - Math.sin(r) * 32, am)
    const fio = [m[0] + 44, m[1] + 42]; d(cabo[0], `M${f(fio[0])} ${f(fio[1])}C${f(fio[0] + 90)} ${f(fio[1] + 120)} ${f(500 + v * 24)} 640 ${f(474 + v * 10)} 960V2400`)
    olhos[0].ver(-34, -4, olhar, pisca(0) * (1 - ac * 0.75)); olhos[1].ver(36, -4, olhar, pisca(0) * (1 - ac * 0.75))
    d(sobr, `M-60 ${f(-42 - ac * 6)}Q-38 ${f(-56 - ac * 8)} -14 ${f(-42 + ac * 4)}M16 ${f(-42 + ac * 4)}Q40 ${f(-56 - ac * 8)} 62 ${f(-42 - ac * 6)}`)
    por(boca, 2, 56, 0, 0.92 + ac * 0.14, 0.6 + canta * 0.5)
    notas.forEach((n, i) => { const q = (t * 0.22 + i / 3) % 1; por(n, 452 + i * 26 + onda(t, 2.4, i) * 14, 300 - q * 250, onda(t, 2.2, i) * 12, 0.5 + 0.5 * Math.sin(q * Math.PI)); n.setAttribute('opacity', f(Math.min(1, Math.sin(q * Math.PI) * 3))) })
  }
}

export function lua(svg) {
  const LUZ = '#FFE59A', SOMBRA = '#F0C552', CEU = '#BFE3FF', PIV = [445, -760]
  const est = [[204, 470, 24, AMARELO], [668, 612, 24, CREME], [208, 700, 18, ROSA]].map(([x, y, r, c], i) => ({ g: arte(svg, `<path §c fill="${c}" d="${brilho(0, 0, r)}"/>`), x, y, i }))
  const nuvem = (cor) => `<path §c fill="${cor}" d="M-112 40C-146 40 -152 -4 -116 -10C-116 -52 -60 -64 -40 -34C-22 -72 44 -66 48 -20C86 -36 122 -8 110 18C130 34 116 40 100 40Z"/>`
  const n1 = arte(svg, nuvem(CEU)), n2 = arte(svg, nuvem(CREME))
  const cena = el('g', {}, svg)
  arte(cena, `<path d="M262 -900V600M628 -900V600" stroke="${TINTA}" stroke-width="19"/><path d="M262 -900V600M628 -900V600" stroke="${CREME}" stroke-width="8"/>`)
  const bracoD = peca(cena, LUZ, (u) => lerp(50, 42, u), { barra: false }), bracoE = peca(cena, LUZ, (u) => lerp(50, 42, u), { barra: false })
  arte(cena, `<path fill="${TINTA}" d="M228 630H662V646H228Z" opacity="0"/><rect §c x="226" y="572" width="438" height="36" rx="12" fill="${UVA}"/><path d="M250 584H420M446 584H490" stroke="#9B7BEF" stroke-width="7" stroke-linecap="round"/><circle §c cx="262" cy="590" r="8" fill="${AMARELO}"/><circle §c cx="628" cy="590" r="8" fill="${AMARELO}"/>`)
  // corpo: a lua crescente inteira
  const id = novoId('lua'), LUA = 'M496 228C424 196 336 222 296 300C250 392 282 520 380 566C440 592 516 578 562 530C574 517 566 502 550 504C480 510 430 460 428 392C426 336 456 284 498 256C510 248 508 234 496 228Z'
  const corpo = arte(cena, `<clipPath id="${id}"><path d="${LUA}"/></clipPath><path fill="${LUZ}" d="${LUA}"/><g clip-path="url(#${id})"><path fill="${SOMBRA}" d="M270 470C310 552 440 590 580 500V640H250Z"/><circle cx="478" cy="548" r="13" fill="#D9A93A"/><circle cx="330" cy="500" r="16" fill="${SOMBRA}"/><circle cx="446" cy="516" r="9" fill="#D9A93A"/><path d="M306 344C314 318 328 298 346 282" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/></g><path §c fill="none" d="${LUA}"/><ellipse cx="312" cy="428" rx="17" ry="12" fill="${ROSA}"/><ellipse cx="404" cy="440" rx="17" ry="12" fill="${ROSA}"/>`)
  const palp = traco(corpo, TINTA, 8), boca = el('g', {}, corpo); arte(boca, `<path §c fill="${TINTA}" d="M-15 0C-15 -12 15 -12 15 0C15 20 -15 20 -15 0Z"/><path d="M-8 11Q0 5 8 11Q0 17 -8 11Z" fill="${ROSA}"/>`)
  const olhos = [0, 1].map(() => olho(corpo, { r: 21, ry: 24, pele: SOMBRA, contorno: 5, meia: 0.2 }))
  // touca: cone que cai para o lado, com pompom
  const touca = peca(cena, AZUL, (u) => lerp(150, 34, Math.pow(u, 0.8)), { reta: true }), listras = [0, 1, 2].map(() => ({ c: forma(cena, ROSA), l: traco(cena, TINTA, 5) })), WT = (u) => lerp(150, 34, Math.pow(u, 0.8))
  const pom = arte(cena, `<circle §c r="29" fill="${CREME}"/><path §l d="M-10 -6Q-2 -14 8 -9M-8 9Q2 14 11 6"/>`)
  arte(cena, `<rect §c x="-98" y="-23" width="196" height="46" rx="23" fill="${CREME}" transform="translate(424 246) rotate(-9)"/>`)
  // pernas caem na frente do banco
  const pernas = [0, 1].map(() => ({ m: peca(cena, CREME, (u) => lerp(54, 48, u), { barra: false }), l: [0, 1, 2].map(() => peca(cena, ROSA, () => 53, { reta: true })), c: peca(cena, AZUL, (u) => lerp(68, 64, u)) }))
  const pant = [0, 1].map(() => arte(cena, `<path §c fill="${AZUL}" d="M-34 -14C-38 14 -44 26 -44 42H84C92 14 66 -2 34 -14C14 -20 -14 -20 -34 -14Z"/><rect §c x="-50" y="36" width="140" height="19" rx="9" fill="${CREME}"/><circle §c cx="58" cy="4" r="15" fill="${ROSA}"/>`))
  const mE = punhoFechado(cena, LUZ, { punho: AZUL }), mD = punhoFechado(cena, LUZ, { punho: AZUL, lado: -1 })
  const zs = [0, 1, 2].map(() => arte(svg, `<path d="M-15 -18H15L-15 18H15" fill="none" stroke="${CREME}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><path d="M-15 -18H15L-15 18H15" fill="none" stroke="${TINTA}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`))
  const px = new Mola(560, 26, 3.4), py = new Mola(200, 26, 3.4), pe = [new Mola(0, 22, 3), new Mola(0, 22, 3)]
  let antes = 0

  return (t, dt, { olhar, ac }) => {
    const a = onda(t, 4.6) * (2 + ac * 1.1), vel = (a - antes) / Math.max(dt, 0.001); antes = a
    cena.setAttribute('transform', `rotate(${f(a * 100) / 100} ${PIV[0]} ${PIV[1]})`)
    est.forEach((e) => por(e.g, e.x, e.y + onda(t, 3.7, e.i * 2) * 7, 0, 0.85 + 0.15 * onda(t, 2, e.i * 2)))
    por(n1, 592 + onda(t, 11) * 14, 828); por(n2, 262 + onda(t, 9, 1) * 12, 846, 0, 0.62)
    // touca
    const x = px.passo(600 - vel * 5, dt), y = py.passo(186 + Math.abs(vel) * 1.4 - ac * 50, dt), e = Array.from({ length: 15 }, (_, i) => { const u = i / 14, w = 1 - u; return [w * w * w * 424 + 3 * w * w * u * 408 + 3 * w * u * u * 520 + u * u * u * x, w * w * w * 244 + 3 * w * w * u * 118 + 3 * w * u * u * 70 + u * u * u * y] })
    touca(e); por(pom, x, y + 12)
    listras.forEach((l, i) => { const u0 = 0.27 + i * 0.23, u1 = u0 + 0.1, r = tubo(trecho(e, u0, u1, 4), (u) => WT(lerp(u0, u1, u)), { reta: true }); d(l.c, r.cheio); d(l.l, r.linha) })
    // rosto: dorme; no gesto, acorda e olha
    const acorda = ac > 0.4 ? Math.min(1, (ac - 0.4) * 2.2) : 0
    olhos.forEach((o, i) => { o.g.setAttribute('opacity', acorda ? 1 : 0); o.ver(i ? 392 : 328, i ? 386 : 380, olhar, acorda) })
    d(palp, acorda ? 'M0 0' : 'M306 382Q326 402 348 384M314 394L306 404M328 398V411M341 394L349 404M372 390Q392 410 412 390M379 401L372 411M392 406V418M405 401L413 411'); palp.setAttribute('opacity', acorda ? 0 : 1)
    por(boca, 358, 432, 4, 0.8 + 0.25 * onda(t, 4.6) + ac * 0.3)
    ;[382, 480].forEach((q, i) => {
      const g = pe[i].passo(-a * 5 - vel * 0.6 + onda(t, 2.3, i * 2.4) * 7, dt), r = rad(90 - g * 0.8), c = [[q, 566], [q, 612], [q + Math.cos(r) * 60, 612 + Math.sin(r) * 60], [q + Math.cos(r) * 128, 612 + Math.sin(r) * 128]]
      const p = Array.from({ length: 13 }, (_, k) => { const u = k / 12, w = 1 - u; return [0, 1].map((j) => w * w * w * c[0][j] + 3 * w * w * u * c[1][j] + 3 * w * u * u * c[2][j] + u * u * u * c[3][j]) })
      pernas[i].m(p); pernas[i].l.forEach((l, k) => l(trecho(p, 0.46 + k * 0.17, 0.545 + k * 0.17, 3))); pernas[i].c(trecho(p, 0, 0.38, 6)); por(pant[i], p[12][0], p[12][1], anguloFim(p) - 90, i ? 1 : -1, 1)
    })
    const eE = membro([344, 452], [270, 412 - ac * 10], 60, 56, 1, 40), eD = membro([500, 520], [604, 430 - ac * 10], 84, 78, -1, 44)
    bracoE(eE); bracoD(eD); por(mE, 268, 408 - ac * 10, -98, 1, 1); por(mD, 596, 424 - ac * 10, 0)
    zs.forEach((z, i) => { const q = (t * 0.26 + i / 3) % 1; por(z, 222 - q * 30 + onda(t, 2, i) * 5, 330 - q * 180, -10 + q * 16, 0.45 + q * 0.6); z.setAttribute('opacity', f((1 - acorda) * Math.min(1, Math.sin(q * Math.PI) * 2.5))) })
  }
}
