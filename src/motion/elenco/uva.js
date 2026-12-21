/** Uva: Cacho canta com um black power de uvas e Lua balança de pijama com um ioiô de estrela. Quadro: 720 × 900. */
import { el, grupo, forma, traco, por, d, f, lerp, mix, rad, onda, limitar, Mola, doisOssos, espinha, trecho, anguloFim, aoLado, fita, manga, listras, liso, linhaLisa, brilho, estouro, estrela, olho, luva, tenis, TINTA, CREME, ROSA, AMARELO } from './traco.js'

const ROXO = '#3E2385', ROXO2 = '#5A35B8', ROXO3 = '#7650DB', FOLHA = '#4E9A32', FOLHA2 = '#2E6B22', PELE = '#FFA46B', PELE2 = '#E8834A', CEU = '#BFE3FF'

export function cacho(quadro) {
  const svg = el('g', { transform: 'translate(22 92) scale(.9)' }, quadro) // o cabelo passa por baixo do logo
  const ondas = [0, 1, 2].map(() => traco(svg, CREME, 10)), notas = [0, 1, 2, 3].map((i) => forma(svg, [AMARELO, ROSA, CREME, AMARELO][i], brilho(0, 0, 26)))
  const cabo = traco(svg, TINTA, 9)
  const tudo = el('g', {}, svg)
  const pernas = [0, 1].map((i) => ({ p: forma(tudo, i ? AMARELO : '#E5B62C'), v: traco(tudo, TINTA, 4), b: tenis(tudo, { cor: i ? ROSA : '#D93B80', faixa: CREME, sola: CREME, k: 0.98 }) }))
  const bracoT = forma(tudo, '#E5B62C'), maoT = luva(tudo, PELE2, CREME)
  const quadril = forma(tudo, AMARELO), tronco = forma(tudo, AMARELO), camisa = forma(tudo, CREME), jabo = [0, 1, 2].map((i) => forma(tudo, i % 2 ? CREME : '#F6DFC0')), lapela = [forma(tudo, ROSA), forma(tudo, ROSA)], rabisco = Array.from({ length: 7 }, () => traco(tudo, TINTA, 5)), botao = [0, 1].map(() => el('circle', { r: 9, fill: TINTA }, tudo)), pesc = forma(tudo, PELE2)
  // cabelo: bagos em três camadas; cada um tem a própria mola
  const cab = el('g', {}, tudo), atras = el('g', {}, cab), rosto = el('g', {}, cab), frente = el('g', {}, cab), bagos = []
  const bago = (pai, x, y, r, cor, clara) => { const g = grupo(pai, `<circle r="${r}" fill="${cor}"/><path fill="${clara}" d="M${-r * 0.62} ${-r * 0.1}A${r * 0.64} ${r * 0.64} 0 0 1 ${r * 0.1} ${-r * 0.63}Q${-r * 0.36} ${-r * 0.42} ${-r * 0.62} ${-r * 0.1}Z"/>`); bagos.push({ g, x, y, m: new Mola(0, 70, 5.5), n: new Mola(0, 70, 5.5), i: bagos.length }) }
  for (let i = 0; i < 15; i++) { const a = rad(-205 + i * (230 / 14)); bago(atras, Math.cos(a) * 178, -46 + Math.sin(a) * 156, 47, ROXO, ROXO2) }
  for (let i = 0; i < 11; i++) { const a = rad(-196 + i * (212 / 10)); bago(atras, Math.cos(a) * 126, -48 + Math.sin(a) * 112, 48, ROXO2, ROXO3) }
  grupo(rosto, `<path fill="${PELE}" d="M-100 -20C-106 -86 -60 -116 2 -116C66 -116 104 -80 100 -14C96 64 58 116 4 118C-56 118 -94 62 -100 -20Z"/><path fill="${PELE2}" d="M100 -14C96 64 58 116 4 118C-14 118 -28 113 -41 104C30 98 72 44 74 -70C94 -58 102 -40 100 -14Z"/><ellipse cx="-66" cy="34" rx="19" ry="12" fill="${ROSA}"/><ellipse cx="70" cy="34" rx="19" ry="12" fill="${ROSA}"/>`)
  const boca = forma(rosto, TINTA), lingua = forma(rosto, ROSA), dentes = forma(rosto, CREME);
  grupo(rosto, `<path fill="${TINTA}" fill-opacity=".14" d="M-6 6Q4 22 16 8Q8 32 -4 22Z"/><circle cx="-44" cy="62" r="4.5" fill="${TINTA}"/>`)
  const olhos = [-42, 44].map((x) => ({ x, o: olho(rosto, { r: 29, rx: 26, ry: 31, pele: ROXO3, meia: 0.36 }) })), sobr = [0, 1].map(() => traco(rosto, ROXO, 11))
  const brincos = [-100, 104].map((x) => ({ x, g: grupo(rosto, `<path d="${brilho(0, 26, 22)}" fill="${AMARELO}"/>`), m: new Mola(0, 40, 3) }))
  ;[[-92, -92, 40], [-40, -122, 44], [22, -128, 44], [80, -100, 42]].forEach(([x, y, r], i) => bago(frente, x, y, r, i % 2 ? ROXO2 : ROXO3, i % 2 ? ROXO3 : '#A98BF0'))
  const folha = grupo(frente, `<path fill="${FOLHA2}" d="M0 0C-30 -50 -100 -58 -138 -22C-112 -20 -104 -8 -110 14C-70 26 -28 24 0 0Z"/><path fill="${FOLHA}" d="M0 0C14 -56 74 -84 122 -58C100 -48 96 -34 108 -12C70 14 30 18 0 0Z"/><path d="M-8 -2Q-56 -22 -104 -16M8 -6Q50 -34 92 -42" stroke="${CREME}" stroke-width="4" fill="none" stroke-linecap="round"/>`), gav = traco(frente, FOLHA2, 8)
  const bracoF = forma(tudo, AMARELO), punho = forma(tudo, CREME), mic = grupo(tudo, `<path fill="${TINTA}" d="M-14 0L-9 92Q0 100 9 92L14 0Z"/><circle cy="-20" r="31" fill="${ROSA}"/><path d="M-27 -32Q0 -22 27 -32M-31 -18Q0 -8 31 -18M-26 -4Q0 6 26 -4M-10 -50Q-16 -20 -8 10M10 -50Q16 -20 8 10" stroke="${CREME}" stroke-width="3.5" fill="none"/><rect x="-20" y="-1" width="40" height="13" rx="6" fill="${AMARELO}"/>`), maoF = luva(tudo, PELE, CREME)
  const l1 = new Mola(0, 36, 4), cb = new Mola(0, 20, 2.6)
  let antes = null
  return (t, dt, c) => {
    const o = onda(t, 4.6), o2 = onda(t, 2.3, 0.5), p = c.ac
    const q = [262 + o * 14, 612 - p * 8 + o2 * 6], om = [q[0] - 14 + o * 20 - p * 26, q[1] - 206 + o2 * 5], lag = l1.passo(-o * 14 - p * 12, dt), ca = [om[0] + 4 + lag * 0.9, om[1] - 142 + o2 * 5]
    const pes = [[96, 868], [448, 862 - Math.max(0, onda(t, 1.15)) * 12]]
    pernas.forEach((k, i) => { const s = i ? 1 : -1, a = [q[0] + s * 34, q[1] + 10], r = doisOssos(a, [pes[i][0], pes[i][1] - 44], 136, 134, i ? -1 : 1), e = espinha(a, r.junta, r.fim), lw = (u) => lerp(98, 82, Math.min(1, u * 2)) + Math.max(0, u - 0.6) ** 2 * 330; d(k.p, manga(e, lw)); d(k.v, linhaLisa([0.1, 0.4, 0.7, 0.98].map((u) => aoLado(e, u, 6)))); por(k.b, pes[i][0], pes[i][1] - 40, i ? -Math.max(0, onda(t, 1.15)) * 9 : -4, s, 1) })
    d(quadril, liso([[q[0] - 78, q[1] - 40], [q[0], q[1] - 50], [q[0] + 78, q[1] - 40], [q[0] + 84, q[1] + 34], [q[0], q[1] + 66], [q[0] - 84, q[1] + 34]]))
    const et = espinha([q[0], q[1] + 10], [lerp(q[0], om[0], 0.5) + 24 + p * 18, lerp(q[1], om[1], 0.5)], om, 14, 0.62), lt = (u) => lerp(152, 190, u) - Math.sin(u * Math.PI) * 26
    d(tronco, fita([...et, [om[0], om[1] - 18]], lt)); const v = aoLado(et, 0.42, 6); d(camisa, `M${f(om[0] - 46)} ${f(om[1] - 26)}L${f(v[0])} ${f(v[1])}L${f(om[0] + 50)} ${f(om[1] - 26)}Z`)
    jabo.forEach((e, i) => { const w = [42, 34, 24][i], y = om[1] - 4 + i * 28, x = om[0] + 2 + lag * -0.2 * i + i * 3; d(e, `M${f(x - w)} ${f(y - 12)}Q${f(x)} ${f(y - 22)} ${f(x + w)} ${f(y - 12)}Q${f(x + w * 1.1)} ${f(y + 16)} ${f(x + w * 0.5)} ${f(y + 12)}Q${f(x + w * 0.25)} ${f(y + 26)} ${f(x)} ${f(y + 14)}Q${f(x - w * 0.25)} ${f(y + 26)} ${f(x - w * 0.5)} ${f(y + 12)}Q${f(x - w * 1.1)} ${f(y + 16)} ${f(x - w)} ${f(y - 12)}Z`) })
    lapela.forEach((e, i) => { const s = i ? 1 : -1; d(e, `M${f(om[0] + s * 38)} ${f(om[1] - 42)}L${f(om[0] + s * 96)} ${f(om[1] - 4)}L${f(om[0] + s * 66)} ${f(om[1] + 16)}L${f(om[0] + s * 78)} ${f(om[1] + 34)}L${f(v[0] + s * 4)} ${f(v[1] + 4)}Q${f(om[0] + s * 52)} ${f(om[1] + 30)} ${f(om[0] + s * 38)} ${f(om[1] - 42)}Z`) })
    rabisco.forEach((e, i) => { const w = aoLado(et, [0.2, 0.3, 0.52, 0.66, 0.24, 0.5, 0.7][i], [-46, 10, -64, -70, 52, 62, 72][i]); d(e, `M${f(w[0] - 12)} ${f(w[1])}q6 -12 12 0t12 0`) }); botao.forEach((b, i) => { const w = aoLado(et, 0.32 - i * 0.14, 0); b.setAttribute('cx', f(w[0])); b.setAttribute('cy', f(w[1])) })
    d(pesc, fita([[om[0], om[1] + 2], mix(om, ca, 0.5), ca], () => 58))
    const gira = -6 + lag * 0.5 - p * 6; por(cab, ca[0], ca[1], gira)
    const mov = antes ? [(ca[0] - antes[0]) / dt, (ca[1] - antes[1]) / dt] : [0, 0]; antes = ca
    bagos.forEach((b) => { const k = 1 + Math.hypot(b.x, b.y) / 220, x = b.m.passo(limitar(-mov[0] * 0.16, -14, 14) * k + onda(t, 1.7, b.i * 0.9) * 2, dt), y = b.n.passo(limitar(-mov[1] * 0.16, -12, 12) * k + onda(t, 1.4, b.i * 1.3) * 2, dt); por(b.g, b.x + x, b.y + y, 0, 1 + 0.03 * onda(t, 1.15, b.i * 0.5)) })
    por(folha, -6 + bagos[27].m.x, -160 + bagos[27].n.x, 8 + lag * 0.5 + onda(t, 2.6) * 6); const gx = -8 + bagos[27].m.x; d(gav, `M${f(gx)} -164C${f(gx - 4)} -204 ${f(gx + 34 + lag * 0.6)} -222 ${f(gx + 36 + lag)} -196C${f(gx + 36 + lag)} -178 ${f(gx + 8 + lag)} -180 ${f(gx + 14 + lag)} -200C${f(gx + 20 + lag)} -230 ${f(gx + 58 + lag * 1.4)} -244 ${f(gx + 74 + lag * 1.5)} -228`)
    const canta = 0.5 + 0.5 * Math.abs(onda(t, 1.15) * 0.7 + onda(t, 0.62) * 0.3), ab = 22 + canta * 20 + p * 22
    const ov = (rx, ry, y) => liso(Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return [2 + Math.cos(a) * rx, y + Math.sin(a) * ry * (Math.sin(a) > 0 ? 1.1 : 0.8)] })); d(boca, ov(48 + p * 6, ab, 60)); d(lingua, `M-30 ${f(62 + ab * 0.55)}Q2 ${f(56 + ab * 0.2)} 34 ${f(62 + ab * 0.55)}Q22 ${f(59 + ab)} 2 ${f(59 + ab)}Q-18 ${f(59 + ab)} -30 ${f(62 + ab * 0.55)}Z`); d(dentes, `M-34 ${f(60 - ab * 0.5)}Q2 ${f(58 - ab * 0.88)} 38 ${f(60 - ab * 0.5)}L33 ${f(64 - ab * 0.28)}Q2 ${f(58 - ab * 0.42)} -29 ${f(64 - ab * 0.28)}Z`)
    olhos.forEach((k, i) => k.o.ver(k.x + c.olhar[0] * 4, -14, c.olhar, c.pisca(i) * (1 - p * 0.95))); sobr.forEach((s, i) => { const x = i ? 46 : -44, y = -62 - p * 12 - canta * 5; d(s, `M${x - 28} ${f(y + (i ? -2 : 8))}Q${x} ${f(y - 14)} ${x + 28} ${f(y + (i ? 8 : -2))}`) }); brincos.forEach((b) => por(b.g, b.x, 14, b.m.passo(-gira - lag * 1.5, dt)))
    // microfone colado na boca; o outro braço chama a plateia
    const bo = [ca[0] + 30 + Math.sin(rad(-gira)) * 60, ca[1] + 86], mm = [bo[0] + 78, bo[1] + 74], bf = doisOssos([om[0] + 76, om[1] + 20], mm, 118, 112, 1), ef = espinha([om[0] + 66, om[1] + 16], bf.junta, bf.fim); d(bracoF, fita(ef, (u) => lerp(72, 58, u))); d(punho, manga(trecho(ef, 0.84, 0.97, 3), () => 68)); const gm = -46 + p * 8; por(mic, bo[0] + 26, bo[1] + 4, gm); por(maoF, bo[0] + 26 - Math.sin(rad(gm)) * 58 + 8, bo[1] + 4 + Math.cos(rad(gm)) * 58 + 18, -112)
    const at = [38 - o * 18, 520 + o2 * 22 - p * 110], bt = doisOssos([om[0] - 78, om[1] + 24], at, 104, 100, 1), eb = espinha([om[0] - 66, om[1] + 16], bt.junta, bt.fim); d(bracoT, fita(eb, (u) => lerp(72, 56, u))); por(maoT, bt.fim[0], bt.fim[1], anguloFim(eb) + o2 * 10)
    const fm = [bo[0] + 26 - Math.sin(rad(gm)) * 94, bo[1] + 4 + Math.cos(rad(gm)) * 94], z = cb.passo(o * 40 + p * 30, dt); d(cabo, `M${f(fm[0])} ${f(fm[1])}C${f(fm[0] + 110 + z)} ${f(fm[1] + 190)} ${f(590 - z)} 640 520 760S500 880 560 960`)
    ondas.forEach((e, i) => { const u = (t * 0.7 + i / 3) % 1, r = 70 + u * 130, k = canta * (1 - u), P = Array.from({ length: 9 }, (_, j) => { const a = rad(lerp(-62, 2, j / 8)); return [ca[0] + 96 + Math.cos(a) * r, ca[1] - 16 + Math.sin(a) * r] }); d(e, linhaLisa(P)); e.setAttribute('stroke-width', f(Math.max(0.1, 14 * k))) })
    notas.forEach((n, i) => { const u = (t * 0.24 + i / 4) % 1; por(n, 476 + u * 60 + Math.sin(u * 7 + i) * 18, 330 - u * 270, u * 90, Math.sin(u * Math.PI) * (0.8 + (i % 2) * 0.5)) })
  }
}

export function lua(svg) {
  const nuv = [0, 1].map((i) => grupo(svg, `<path fill="${i ? CREME : CEU}" d="M-130 40C-160 40 -164 0 -126 -4C-128 -48 -66 -62 -44 -26C-24 -62 44 -54 46 -8C92 -22 124 36 78 42Z"/><path d="M-84 12Q-60 -6 -36 12M10 14Q30 0 48 14" stroke="${TINTA}" stroke-width="4" fill="none" stroke-linecap="round"/>`))
  const estr = Array.from({ length: 6 }, (_, i) => forma(svg, i % 2 ? CREME : AMARELO, brilho(0, 0, 20)))
  const tudo = el('g', {}, svg), corda = [traco(tudo, CREME, 9), traco(tudo, CREME, 9)]
  const pernas = [0, 1].map((i) => ({ t: forma(tudo, i ? '#FFE9A8' : '#EBC965'), p: forma(tudo, i ? CEU : '#8DBBE8'), l: forma(tudo, i ? '#3E63E8' : '#2F4BB8'), b: null })); pernas.forEach((k, i) => { k.b = grupo(tudo, `<path fill="${i ? ROSA : '#D93B80'}" d="M-30 -22C-4 -34 30 -28 60 -14C86 -4 92 18 78 28H-30C-42 14 -42 -8 -30 -22Z"/><path fill="${CREME}" d="M-36 24H82C88 34 82 42 72 42H-28C-38 40 -40 32 -36 24Z"/><circle cx="56" cy="-14" r="17" fill="${CREME}"/>`) })
  const tabua = grupo(tudo, `<rect x="-168" y="-12" width="336" height="28" rx="10" fill="${ROXO}"/><path d="M-140 4H-60M-20 4H30M80 4H140" stroke="${ROXO3}" stroke-width="5" stroke-linecap="round"/>`)
  const bracoT = forma(tudo, '#8DBBE8'), lisT = forma(tudo, '#2F4BB8'), maoT = luva(tudo, '#EBC965', CREME)
  const quad = forma(tudo, CEU), tronco = forma(tudo, CEU), lis = forma(tudo, '#3E63E8'), gola = forma(tudo, CREME), bot = [0, 1, 2].map(() => el('circle', { r: 8, fill: ROSA }, tudo))
  // cabeça: lua crescente de perfil, olhando para a esquerda
  const cab = el('g', {}, tudo)
  const FACE = 'M40 -166C-46 -168 -124 -112 -132 -34C-134 -20 -140 -8 -154 8C-164 20 -158 30 -138 30C-134 36 -142 44 -140 52C-138 58 -132 60 -132 64C-138 72 -132 82 -122 84C-120 124 -76 160 0 164C98 166 168 96 168 0C168 -24 164 -46 156 -66C150 0 104 50 46 50C-20 50 -56 6 -50 -48C-44 -104 -8 -146 40 -166Z'
  grupo(cab, `<path fill="#FFE9A8" d="${FACE}"/><path fill="#EBC965" d="M0 164C98 166 168 96 168 0C168 -24 164 -46 156 -66C154 -40 146 -18 134 -2C132 76 74 134 -16 134C-52 134 -84 122 -108 104C-92 140 -52 162 0 164Z"/><circle cx="-6" cy="106" r="15" fill="#EBC965"/><circle cx="34" cy="86" r="8" fill="#EBC965"/><circle cx="-90" cy="-68" r="9" fill="#EBC965"/><ellipse cx="-92" cy="48" rx="19" ry="13" fill="${ROSA}"/>`)
  const olhoL = traco(cab, TINTA, 8), cil = traco(cab, TINTA, 5), sob = traco(cab, TINTA, 7), boca = traco(cab, TINTA, 6)
  const goT = forma(cab, ROXO), goL = forma(cab, ROSA), goB = forma(cab, CREME), pom = grupo(cab, `<circle r="31" fill="${CREME}"/><path d="M-14 -8Q-4 -18 8 -12M-12 10Q0 18 14 6" stroke="${ROXO3}" stroke-width="4" fill="none" stroke-linecap="round"/>`), px = new Mola(0, 26, 2.6), py = new Mola(0, 26, 2.6)
  const bracoF = forma(tudo, CEU), lisF = forma(tudo, '#3E63E8'), fio = traco(tudo, CREME, 4), ioio = grupo(tudo, `<path d="${estrela(56)}" fill="${AMARELO}"/><circle r="17" fill="${ROSA}"/><circle r="7" fill="${CREME}"/>`), maoF = luva(tudo, '#FFE9A8', CREME)
  const z = [0, 1, 2].map(() => traco(svg, TINTA, 7))
  let ang = 0, vel = 0, gi = 0
  return (t, dt, c) => {
    // balanço: pêndulo preso acima da tela; o corpo inclina junto e as pernas vêm depois
    const p = c.ac, a = 9 * onda(t, 4.8) + p * 5 * onda(t, 4.8), va = (a - ang) / dt; vel = lerp(vel, va, 0.2); ang = a
    const P = [456, -320], L = 962, piv = rad(a), S = [P[0] - Math.sin(piv) * L, P[1] + Math.cos(piv) * L], gir = a
    const loc = (x, y) => { const g = rad(gir); return [S[0] + x * Math.cos(g) - y * Math.sin(g), S[1] + x * Math.sin(g) + y * Math.cos(g)] }
    por(tabua, S[0], S[1], gir); corda.forEach((e, i) => { const b = loc(i ? 146 : -146, 0), k = [P[0] + (i ? 132 : -132), P[1]]; d(e, `M${k[0]} ${k[1]}Q${f((k[0] + b[0]) / 2 + vel * 0.3)} ${f((k[1] + b[1]) / 2)} ${f(b[0])} ${f(b[1])}`) })
    const q = loc(24, -56), om = loc(22 - vel * 0.5, -216), ca = loc(4 - vel * 0.9, -372)
    pernas.forEach((k, i) => { const h = loc(i ? -14 : 26, -40), jo = loc(i ? -128 : -96, -34), cai = vel * (1.1 + i * 0.25) + (i ? 7 : -6), r = rad(gir + 92 - cai * 1.3), fim = [jo[0] + Math.cos(r) * 128, jo[1] + Math.sin(r) * 128], e = espinha(h, jo, fim, 18, 0.98); d(k.t, fita(e, (u) => lerp(60, 34, u))); d(k.p, manga(trecho(e, 0, 0.8, 14), (u) => lerp(94, 78, u))); d(k.l, listras(trecho(e, 0, 0.8, 14), (u) => lerp(94, 78, u), 7, 0.42)); por(k.b, fim[0], fim[1] + 6, gir - cai * 1.1 - 6, -1, 1) })
    const et = espinha([q[0], q[1] + 14], [lerp(q[0], om[0], 0.5) + 22, lerp(q[1], om[1], 0.5)], om, 14, 0.6), lt = (u) => lerp(150, 132, u); const Q = (r1, r2) => liso([[q[0] - r1, q[1] - 26], [q[0], q[1] - 40], [q[0] + r1, q[1] - 26], [q[0] + r1 + 4, q[1] + 26], [q[0], q[1] + r2], [q[0] - r1 - 4, q[1] + 26]]); d(quad, Q(78, 46)); d(tronco, fita([...et, [om[0], om[1] - 16]], lt)); d(lis, listras(trecho(et, 0, 0.94, 12), (u) => lt(u) - 1, 6, 0.42)); bot.forEach((b, i) => { const w = aoLado(et, 0.24 + i * 0.24, 22); b.setAttribute('cx', f(w[0])); b.setAttribute('cy', f(w[1])) })
    d(gola, `M${f(om[0] - 58)} ${f(om[1] - 30)}Q${f(om[0])} ${f(om[1] - 48)} ${f(om[0] + 60)} ${f(om[1] - 28)}Q${f(om[0] + 66)} ${f(om[1] + 14)} ${f(om[0] + 20)} ${f(om[1] + 12)}L${f(om[0] - 4)} ${f(om[1] - 8)}L${f(om[0] - 28)} ${f(om[1] + 14)}Q${f(om[0] - 66)} ${f(om[1] + 10)} ${f(om[0] - 58)} ${f(om[1] - 30)}Z`)
    const gc = gir * 0.4 - vel * 0.4 + onda(t, 2.4) * 2; por(cab, ca[0], ca[1], gc, 0.93)
    const ab = (1 - c.pisca(0)) + (0.72 - p * 0.72); const y0 = -8; d(olhoL, `M-112 ${y0}Q-92 ${f(y0 + 18 * Math.min(1, ab * 1.4) - p * 22)} -66 ${y0 - 2}`); d(cil, `M-104 ${f(y0 + 10 - p * 18)}L-114 ${f(y0 + 22 - p * 38)}M-92 ${f(y0 + 13 - p * 22)}L-96 ${f(y0 + 28 - p * 50)}M-78 ${f(y0 + 9 - p * 16)}L-74 ${f(y0 + 24 - p * 44)}`); d(sob, `M-112 ${f(-42 - p * 10)}Q-88 ${f(-60 - p * 10)} -62 ${f(-46 - p * 6)}`); d(boca, p > 0.4 ? 'M-124 74Q-100 98 -76 78' : 'M-128 70Q-110 78 -96 68')
    const dx = px.passo(-vel * 2.1 + 6, dt), dy = py.passo(Math.abs(vel) * -0.6, dt), T = [176 + dx, -128 + dy], e = espinha([-52, -116], [26 + dx * 0.4, -318], T, 18, 0.9), gw = (u) => lerp(166, 28, Math.pow(u, 0.72)); d(goT, fita(e, gw)); d(goL, listras(trecho(e, 0.16, 0.96, 15), (u) => gw(lerp(0.16, 0.96, u)) - 3, 5, 0.4)); d(goB, fita([[-142, -58], [-104, -98], [-40, -138], [28, -164], [62, -172]], () => 48)); por(pom, T[0], T[1], dx)
    // ioiô: desce, dorme e sobe; a mão puxa um pouco antes
    const u = (t % 3) / 3, des = u < 0.34 ? 1 - (1 - u / 0.34) ** 2 : u < 0.52 ? 1 : 1 - Math.min(1, (u - 0.52) / 0.36) ** 1.7, puxa = Math.max(0, Math.sin((u - 0.44) * 16)) * (u > 0.44 && u < 0.64 ? 1 : 0)
    const al = loc(-196 - vel * 0.4, -214 - puxa * 34 - p * 24), bf = doisOssos([om[0] - 50, om[1] + 14], al, 100, 96, -1), ef = espinha([om[0] - 40, om[1] + 14], bf.junta, bf.fim), mw = (k) => lerp(64, 74, k); d(bracoF, manga(trecho(ef, 0, 0.94, 14), mw)); d(lisF, listras(trecho(ef, 0.08, 0.94, 14), mw, 5, 0.42)); const ga = anguloFim(ef); por(maoF, bf.fim[0], bf.fim[1], ga)
    const md = [bf.fim[0] + Math.cos(rad(ga)) * 40, bf.fim[1] + Math.sin(rad(ga)) * 40], io = [md[0] - vel * des * 1.6, md[1] + 46 + des * 250]; gi += dt * (u < 0.34 ? 900 : u < 0.52 ? 500 : -900) * 0.7; d(fio, `M${f(md[0])} ${f(md[1])}Q${f((md[0] + io[0]) / 2 + vel * 0.6)} ${f((md[1] + io[1]) / 2)} ${f(io[0])} ${f(io[1])}`); por(ioio, io[0], io[1], gi)
    const at = loc(143, -168), bt = doisOssos([om[0] + 54, om[1] + 14], at, 92, 86, 1), eb = espinha([om[0] + 44, om[1] + 14], bt.junta, bt.fim); d(bracoT, manga(trecho(eb, 0, 0.94, 12), (k) => lerp(62, 66, k))); d(lisT, listras(trecho(eb, 0.06, 0.94, 12), (k) => lerp(62, 66, k), 5, 0.42)); por(maoT, at[0] - 2, at[1] + 18, -86, 0.9)
    nuv.forEach((n, i) => por(n, [606, 236][i] + onda(t, 8, i * 2) * 20, [824, 96][i] + onda(t, 5, i) * 6, 0, i ? 0.62 : 1)); estr.forEach((k, i) => por(k, [660, 236, 664, 300, 214, 560][i], [330, 660, 560, 806, 250, 700][i], 0, 0.35 + 0.85 * Math.max(0, onda(t, 2.6, i * 1.2))))
    z.forEach((k, i) => { const w = (t * 0.3 + i / 3) % 1, r = (9 + i * 3) * (0.5 + w) * (1 - p), x = ca[0] - 176 - w * 40 + Math.sin(w * 8) * 10, y = ca[1] + 10 - w * 130; d(k, r > 1 ? `M${f(x - r)} ${f(y - r)}H${f(x + r)}L${f(x - r)} ${f(y + r)}H${f(x + r)}` : ''); k.setAttribute('stroke-opacity', f(Math.sin(w * Math.PI) * (1 - p) * 10) / 10) })
  }
}
