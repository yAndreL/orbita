/** Laranja: Sol dança de patins e Jupi bamboleia o próprio anel. Quadro de cada metade: 720 × 900. */
import { el, grupo, forma, traco, por, d, f, lerp, mix, rad, onda, Mola, doisOssos, espinha, trecho, anguloFim, aoLado, fita, manga, listras, liso, linhaLisa, brilho, estouro, estrela, olho, luva, novoId, TINTA, CREME, ROSA, AMARELO } from './traco.js'

const FERR = '#C73E1D', AZUL = '#3E63E8', PELE = '#FFD447', PELE2 = '#F5B81F'

export function sol(svg) {
  // globo de espelhos num canto
  const globo = el('g', {}, svg), idg = novoId('gl')
  grupo(globo, `<path d="M0 -400V-70" stroke="${TINTA}" stroke-width="6"/><circle r="72" fill="${ROSA}"/><clipPath id="${idg}"><circle r="72"/></clipPath>`)
  const linhas = el('g', { 'clip-path': `url(#${idg})` }, globo), merid = Array.from({ length: 7 }, () => traco(linhas, CREME, 4))
  traco(linhas, CREME, 4, 'M-72 -36Q0 -24 72 -36M-72 0Q0 14 72 0M-72 34Q0 48 72 34'); const luzes = [0, 1, 2, 3].map(() => forma(globo, '#fff', brilho(0, 0, 24)))
  const tudo = el('g', {}, svg)
  const bracoT = forma(tudo, PELE2), mangaT = forma(tudo, '#2A3275'), maoT = luva(tudo, ROSA, CREME)
  const patim = (pai, cor) => { const g = grupo(pai, `<path fill="${cor}" d="M-46 -84C-26 -94 14 -94 28 -84C30 -58 42 -46 68 -36C94 -26 104 -14 102 6H-46C-56 -20 -54 -58 -46 -84Z"/><rect x="-56" y="2" width="164" height="16" rx="8" fill="${TINTA}"/><path d="M26 -66L46 -76M34 -52L56 -62M50 -40L70 -50" stroke="${TINTA}" stroke-width="5.5" stroke-linecap="round"/><path fill="${AMARELO}" d="M-51 -58C-30 -50 -10 -30 -6 6H-26C-30 -16 -40 -28 -54 -32Z"/>`); const rodas = [-32, 6, 48, 86].map((x) => { const r = el('g', {}, g); r.innerHTML = `<circle r="17" fill="${ROSA}"/><circle r="7" fill="${CREME}"/><path d="M0 -14V-9M0 14V9M-14 0H-9M14 0H9" stroke="${CREME}" stroke-width="4" stroke-linecap="round"/>`; return { r, x } }); return { g, gira: (a) => rodas.forEach((q) => por(q.r, q.x, 28, a)) } }
  const pernas = [0, 1].map((i) => { const p = { p: forma(tudo, i ? TINTA : '#2A3275'), l: forma(tudo, i ? ROSA : '#D93B80'), l2: forma(tudo, i ? AMARELO : PELE2) }; p.pe = patim(tudo, CREME); return p })
  const quadril = forma(tudo, TINTA), tronco = forma(tudo, TINTA), peito = forma(tudo, PELE), gola = [forma(tudo, ROSA), forma(tudo, ROSA)], cinto = forma(tudo, AMARELO), fivela = grupo(tudo, `<path d="${estrela(24)}" fill="${CREME}"/>`), brilhos = Array.from({ length: 6 }, () => forma(tudo, AMARELO, brilho(0, 0, 12)))
  const pesc = forma(tudo, PELE2)
  const raios = el('g', {}, tudo), pontas = Array.from({ length: 13 }, (_, i) => ({ e: forma(raios, i % 2 ? '#FF7A2F' : FERR), m: new Mola(0, 46, 4.2) }))
  const cab = el('g', {}, tudo)
  grupo(cab, `<circle r="112" fill="${PELE}"/><path fill="${PELE2}" d="M66 -90A112 112 0 1 1 -86 72C-20 106 66 74 84 0C92 -34 86 -66 66 -90Z"/><ellipse cx="-66" cy="34" rx="20" ry="13" fill="#FF8A5B"/><ellipse cx="60" cy="34" rx="20" ry="13" fill="#FF8A5B"/>`)
  const boca = forma(cab, TINTA), dente = forma(cab, CREME)
  const oculos = el('g', {}, cab); grupo(oculos, `<path fill="${TINTA}" d="M-92 -38C-60 -50 -22 -44 -10 -32H10C22 -44 60 -50 92 -38C92 0 74 22 48 22C26 22 12 6 6 -14H-6C-12 6 -26 22 -48 22C-74 22 -92 0 -92 -38Z"/>`)
  const refl = [-50, 48].map((x) => { const g = el('g', { transform: `translate(${x} -12)` }, oculos), id = novoId('of'); g.innerHTML = `<clipPath id="${id}"><ellipse rx="34" ry="26"/></clipPath>`; const h = el('g', { 'clip-path': `url(#${id})` }, g); return grupo(h, `<path fill="#FF7A2F" d="M-22 -40H-4L-22 40H-40Z"/><path fill="${ROSA}" d="M4 -40H12L-6 40H-14Z"/>`) })
  const sobr = [traco(cab, TINTA, 8), traco(cab, TINTA, 8)]
  const mangaF = forma(tudo, TINTA), bracoF = forma(tudo, PELE), maoF = luva(tudo, ROSA, CREME)
  tudo.insertBefore(bracoF, mangaF)
  const lag = new Mola(0, 40, 4.6)
  return (t, dt, c) => {
    const b = onda(t, 4.2), b2 = onda(t, 2.1, 0.6), p = c.ac
    const q = [282 + b * 26, 520 + b2 * 9 - p * 10], om = [q[0] - 26 - b * 26, q[1] - 196 + b2 * 4], l = lag.passo(b * 16, dt), ca = [om[0] + 6 - l * 1.4, om[1] - 146 + b2 * 6]
    const patas = [[92 + b * 22 - p * 20, 706 - Math.max(0, b) * 18 - p * 46], [382 + b * 14, 812]]
    pernas.forEach((k, i) => {
      const a = [q[0] + (i ? 34 : -34), q[1] + 4], r = doisOssos(a, [patas[i][0], patas[i][1] - 66], 160, 158, i ? -1 : 1), e = espinha(a, r.junta, r.fim, 18), lw = (u) => lerp(96, 78, Math.min(1, u * 1.7)) + Math.max(0, u - 0.55) ** 2 * 520
      d(k.p, manga(e, lw))
      const faixa = (w0, w1) => { const L = [], R = []; for (let j = 0; j <= 10; j++) { const u = lerp(0.42, 1, j / 10); L.push(aoLado(e, Math.min(0.999, u), -lw(u) / 2 * w0)); R.push(aoLado(e, Math.min(0.999, u), -lw(u) / 2 * w1)) } return linhaLisa(L) + 'L' + linhaLisa(R.reverse()).slice(1) + 'Z' }
      d(k.l, faixa(0.86, 0.5)); d(k.l2, faixa(0.32, 0.02))
      por(k.pe.g, patas[i][0], patas[i][1], (i ? 2 + b2 * 2 : 34 + b * 10 + p * 14), 0.94); k.pe.gira(t * (i ? 90 : 260) + b * 120)
    })
    d(quadril, liso([[q[0] - 78, q[1] - 40], [q[0], q[1] - 54], [q[0] + 78, q[1] - 40], [q[0] + 82, q[1] + 24], [q[0], q[1] + 58], [q[0] - 82, q[1] + 24]]))
    const et = espinha([q[0], q[1] + 6], [lerp(q[0], om[0], 0.5) + 22 + b * 16, lerp(q[1], om[1], 0.5)], om, 14, 0.6), lt = (u) => lerp(136, 168, u) - Math.sin(u * Math.PI) * 26
    d(tronco, fita([...et, [om[0], om[1] - 16]], lt)); d(cinto, manga(trecho(et, 0.2, 0.31, 3), (u) => 126)); const fv = aoLado(et, 0.25, 0); por(fivela, fv[0], fv[1], b * 8)
    const v = aoLado(et, 0.5, 4); d(peito, `M${f(om[0] - 40)} ${f(om[1] - 22)}Q${f(om[0] - 14)} ${f(om[1] + 50)} ${f(v[0])} ${f(v[1])}Q${f(om[0] + 32)} ${f(om[1] + 40)} ${f(om[0] + 42)} ${f(om[1] - 22)}Z`)
    gola.forEach((g, i) => { const s = i ? 1 : -1; d(g, `M${f(om[0] + s * 32)} ${f(om[1] - 38)}L${f(om[0] + s * 104)} ${f(om[1] - 8 + b2 * 3)}L${f(om[0] + s * 58)} ${f(om[1] + 46)}Q${f(om[0] + s * 44)} ${f(om[1] + 10)} ${f(om[0] + s * 32)} ${f(om[1] - 38)}Z`) })
    brilhos.forEach((e, i) => { const w = aoLado(et, [0.42, 0.55, 0.7, 0.4, 0.6, 0.76][i], [-46, -56, -50, 46, 54, 62][i]); por(e, w[0], w[1], 0, 0.55 + 0.6 * Math.max(0, onda(t, 1.7, i * 1.1))) })
    d(pesc, fita([[om[0], om[1] + 4], mix(om, ca, 0.4), ca], () => 56))
    por(raios, ca[0], ca[1]); pontas.forEach((r, i) => { const a = (i / 13) * 360 + t * 7, m = r.m.passo(-b * 16 + onda(t, 1.9, i) * 5, dt), e = [[0, 0]]; let g = a - 90; for (let j = 0; j < 8; j++) { const h = rad(g), z = e[j]; e.push([z[0] + Math.cos(h) * 25, z[1] + Math.sin(h) * 25]); g += (j > 2 ? (m + Math.sin(j * 1.3 + t * 2 + i) * 9) : 0) } d(r.e, fita(e.slice(3), (u) => 60 * (1 - u) + 5)) })
    por(cab, ca[0], ca[1], -4 - l * 0.5 + b2 * 3)
    const ab = 22 + p * 20 + b2 * 4; d(boca, `M-40 44Q4 62 50 38Q46 ${f(56 + ab)} 6 ${f(60 + ab)}Q-32 ${f(58 + ab)} -40 44Z`); d(dente, 'M-32 48Q4 63 43 42L39 54Q6 71 -26 58Z')
    por(oculos, c.olhar[0] * 7, c.olhar[1] * 4 - p * 8); refl.forEach((r) => por(r, onda(t, 5.2) * 14, 0)); sobr.forEach((s, i) => { const x = i ? 50 : -50; d(s, `M${x - 24} ${f(-62 - (i ? p * 14 : 0))}Q${x} ${f(-78 - (i ? p * 14 : 0))} ${x + 24} ${f(-64 - (i ? p * 14 : 0))}`) })
    // aponta para o alto e cruza para baixo, como nas pistas de dança
    const alto = [492 + b2 * 10, 172 - p * 40], baixo = [470 + b * 14, 470], u = 0.5 + 0.5 * Math.cos((t / 4.2) * Math.PI * 2), al = mix(baixo, alto, u * u * (3 - 2 * u)), bf = doisOssos([om[0] + 66, om[1] + 12], al, 132, 128, 1), ef = espinha([om[0] + 58, om[1] + 10], bf.junta, bf.fim)
    d(mangaF, manga(trecho(ef, 0, 0.52, 8), (w) => lerp(70, 92, w * w))); d(bracoF, fita(ef, (w) => lerp(56, 38, w))); por(maoF, bf.fim[0], bf.fim[1], anguloFim(ef))
    const bt = doisOssos([om[0] - 66, om[1] + 14], [q[0] - 118, q[1] - 26], 112, 110, 1), eb = espinha([om[0] - 60, om[1] + 12], bt.junta, bt.fim); d(bracoT, fita(eb, (w) => lerp(54, 38, w))); d(mangaT, manga(trecho(eb, 0, 0.5, 8), (w) => lerp(66, 86, w * w))); por(maoT, bt.fim[0], bt.fim[1], anguloFim(eb))
    por(globo, 578, 128, onda(t, 5.6) * 3); merid.forEach((m, i) => { const a = ((i / 7) * Math.PI + t * 0.7) % Math.PI, x = Math.cos(a) * 72; d(m, `M0 -72Q${f(x * 1.9)} 0 0 72`) }); luzes.forEach((e, i) => por(e, [-88, 84, 58, -56][i], [-28, 46, -74, 78][i], 0, Math.max(0.05, onda(t, 2.2, i * 1.5))))
  }
}

export function jupi(svg) {
  const fatia = el('g', {}, svg); grupo(fatia, `<path fill="${AMARELO}" d="${estouro(124, 12, 0.56, 0.8)}"/>`)
  const gomo = grupo(fatia, `<circle r="80" fill="#E5531F"/><circle r="70" fill="${CREME}"/><g fill="#FF8A2B">${Array.from({ length: 8 }, (_, i) => `<path d="M0 -8L-20 -50Q0 -72 20 -50Z" transform="rotate(${i * 45})"/>`).join('')}</g><path d="M-58 -34Q-48 -50 -32 -58" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`)
  const tudo = el('g', {}, svg)
  const pernas = [0, 1].map((i) => ({ p: forma(tudo, i ? '#F2A9A0' : '#D98B84'), m: forma(tudo, CREME), l: forma(tudo, AZUL), b: null })); pernas.forEach((p) => { p.b = grupo(tudo, `<path fill="${TINTA}" d="M-36 -34C-14 -44 12 -44 24 -34C32 -14 50 -4 74 2C96 8 100 24 96 34H-40C-48 10 -46 -16 -36 -34Z"/><path fill="${ROSA}" d="M-44 28H98C104 42 98 54 88 56H-34C-46 54 -48 42 -44 28Z"/><path d="M20 -22L40 -30M30 -8L52 -18" stroke="${CREME}" stroke-width="6" stroke-linecap="round"/>`) })
  const anelT = [forma(tudo, '#C9A43C'), forma(tudo, '#D93B80')], luaT = el('g', {}, tudo)
  const bracos = [0, 1].map((i) => ({ b: forma(tudo, i ? '#F2A9A0' : '#D98B84'), p: forma(tudo, AZUL), m: grupo(tudo, `<path d="M0 0L46 0" stroke="${TINTA}" stroke-width="12" stroke-linecap="round"/><circle cx="74" r="38" fill="${i ? CREME : AMARELO}"/><circle cx="62" cy="-12" r="8" fill="${TINTA}" fill-opacity=".18"/><circle cx="88" cy="8" r="10" fill="${TINTA}" fill-opacity=".18"/><circle cx="66" cy="16" r="5" fill="${TINTA}" fill-opacity=".18"/>`), l: luva(tudo, ROSA, TINTA, 0.95) }))
  // corpo: Júpiter em ovo, com faixas que escorrem e a mancha virando boca
  const id = novoId('jup'), corpo = el('g', {}, tudo), OVO = 'M-4 -232C96 -236 168 -152 184 -34C200 88 128 176 4 178C-122 180 -192 92 -184 -30C-176 -150 -98 -228 -4 -232Z'
  corpo.innerHTML = `<clipPath id="${id}"><path d="${OVO}"/></clipPath><path fill="#F8CDB4" d="${OVO}"/>`
  const fx = el('g', { 'clip-path': `url(#${id})` }, corpo), faixas = ['#E2714A', CREME, '#C73E1D', '#F2A9A0', '#8A2C1A'].map((c) => forma(fx, c)); forma(fx, '#7A1F12', 'M220 -240C230 60 150 210 -60 200C90 160 170 60 150 -110Z').setAttribute('fill-opacity', '.16')
  const boca = el('g', {}, corpo), beico = forma(boca, '#FF4E3A'), dentro = forma(boca, '#5A0F0A'), lingua = forma(boca, ROSA), dentes = forma(boca, CREME)
  const olhos = [-46, 44].map((x) => ({ x, o: olho(corpo, { r: 30, rx: 27, ry: 36, pele: '#C73E1D', meia: 0.3, pupila: 0.5 }) })), sobr = [0, 1].map(() => traco(corpo, TINTA, 10)); grupo(corpo, `<ellipse cx="-104" cy="-86" rx="22" ry="14" fill="${ROSA}"/><ellipse cx="100" cy="-86" rx="22" ry="14" fill="${ROSA}"/>`)
  const testeira = grupo(corpo, `<path fill="${AZUL}" d="M-112 -196C-60 -226 62 -228 108 -194L126 -166C70 -196 -72 -198 -128 -166Z"/><path fill="${CREME}" d="M-119 -183C-64 -211 66 -213 116 -181L120 -174C68 -205 -68 -204 -123 -174Z"/>`); testeira.setAttribute('clip-path', `url(#${id})`)
  const anelF = [forma(tudo, AMARELO), forma(tudo, ROSA)], brilhoA = traco(tudo, '#fff', 6), luaF = el('g', {}, tudo), luas = [[CREME, 21], ['#FF7A2F', 15]].map(([c, r]) => grupo(luaF, `<circle r="${r}" fill="${c}"/><circle cx="${-r * 0.3}" cy="${-r * 0.3}" r="${r * 0.25}" fill="${TINTA}" fill-opacity=".2"/>`))
  const notas = [0, 1, 2].map(() => grupo(svg, `<path fill="${TINTA}" d="M-14 18a13 10 0 1 0 12 8V-22L20 -28V-14L8 -10V26Z"/>`))
  const inclina = new Mola(0, 34, 3.6)
  return (t, dt, c) => {
    const w = (t / 2.1) * Math.PI * 2, cx = Math.cos(w), sy = Math.sin(w), p = c.ac, B = [430 + cx * 24, 440 + sy * 10], inc = inclina.passo(-cx * 9, dt)
    const elipse = (rx, ry, gl, a0, a1, n = 24) => { const pts = Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n); return [Math.cos(a) * rx, Math.sin(a) * ry] }), g = rad(gl); return pts.map(([x, y]) => [x * Math.cos(g) - y * Math.sin(g), x * Math.sin(g) + y * Math.cos(g)]) }
    por(tudo, B[0], B[1]); por(corpo, 0, 0, inc, 1 + sy * 0.012, 1 - sy * 0.018)
    // o bambolê gira em volta da cintura e empena: a inclinação dá a volta junto com o quadril
    const gl = 7 + Math.sin(w - 0.9) * 11, ry = 58 + Math.cos(w - 0.9) * 16, ox = -cx * 34, oy = 34 + sy * 8, meio = (rx, k, a0) => elipse(rx, ry * k, gl, a0, a0 + Math.PI).map(([x, y]) => [x + ox, y + oy])
    d(anelT[0], manga(meio(262, 1, Math.PI), () => 24)); d(anelF[0], manga(meio(262, 1, 0), (u) => 24 + Math.sin(u * Math.PI) * 9)); d(anelT[1], manga(meio(236, 0.86, Math.PI), () => 10)); d(anelF[1], manga(meio(236, 0.86, 0), () => 12)); d(brilhoA, linhaLisa(trecho(meio(266, 1.02, 0), 0.6, 0.76, 6)))
    luas.forEach((l, i) => { const a = t * (1.5 - i * 0.4) + i * 2.4, q = elipse(262, ry, gl, a, a + 0.01, 1)[0], fr = Math.sin(a) > 0; const alvo = fr ? luaF : luaT; if (l.parentNode !== alvo) alvo.appendChild(l); por(l, q[0] + ox, q[1] + oy, a * 40, 0.86 + 0.2 * Math.sin(a)) })
    faixas.forEach((e, i) => { const y = [-132, -76, 40, 86, 132][i], h = [44, 34, 40, 30, 44][i], T = [], U = []; for (let x = -210; x <= 210; x += 42) { const k = Math.sin(x * 0.021 + t * (0.9 + i * 0.13) + i * 2) * 8, arc = (x * x) / 2600; T.push([x, y + k - arc * (y < 0 ? -0.9 : 0.55) * -1 * (y < 0 ? 1 : -1)]); U.push([x, y + h + Math.sin(x * 0.026 - t * 0.8 + i) * 7 + arc * (y < 0 ? 0.9 : 0.55) * (y < 0 ? 1 : 1)]) } d(e, linhaLisa(T) + 'L' + linhaLisa(U.reverse()).slice(1) + 'Z') })
    const ab = 22 + p * 18 + sy * 3; por(boca, 6 + c.olhar[0] * 6, -40 + c.olhar[1] * 4, -4)
    const ov = (rx, ry2, y) => liso(Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return [Math.cos(a) * rx, y + Math.sin(a) * ry2] })); d(beico, ov(74, ab + 22, 0)); d(dentro, ov(52, ab, 1)); d(lingua, `M-34 ${f(ab * 0.5)}Q0 ${f(ab * 0.05)} 34 ${f(ab * 0.5)}Q18 ${f(ab * 0.96)} 0 ${f(ab * 0.96)}Q-18 ${f(ab * 0.96)} -34 ${f(ab * 0.5)}Z`); d(dentes, `M-38 ${f(-ab * 0.62)}Q0 ${f(-ab * 1.02)} 38 ${f(-ab * 0.62)}L32 ${f(-ab * 0.3)}Q0 ${f(-ab * 0.52)} -32 ${f(-ab * 0.3)}Z`)
    olhos.forEach((q, i) => q.o.ver(q.x + c.olhar[0] * 4, -128, c.olhar, c.pisca(i) * (1 - p * 0.35))); sobr.forEach((s, i) => { const x = i ? 46 : -48, z = -172 - p * 10 + (i ? 4 : 0); d(s, `M${x - 26} ${f(z + (i ? 0 : 8))}Q${x} ${f(z - 14)} ${x + 26} ${f(z + (i ? 8 : 0))}`) })
    // braços para o alto, com luas de maraca
    bracos.forEach((b, i) => { const s = i ? 1 : -1, o = [s * 128 + inc * 2, -118], al = [s * (212 + Math.sin(w * 0.5 + i * 2) * 16) - cx * 10, -244 - Math.sin(w + i * 3) * 24 - p * 20], r = doisOssos(o, al, 92, 88, s), e = espinha([o[0] - s * 16, o[1] + 8], r.junta, r.fim); d(b.b, fita(e, (u) => lerp(58, 40, u))); d(b.p, manga(trecho(e, 0.7, 0.84, 3), () => 50)); const g = anguloFim(e) + Math.sin(t * 15 + i * 2) * (5 + p * 7); por(b.l, r.fim[0], r.fim[1], g); const h = rad(g); por(b.m, r.fim[0] + Math.cos(h) * 30, r.fim[1] + Math.sin(h) * 30, g - s * 44) })
    pernas.forEach((k, i) => { const s = i ? 1 : -1, a = [s * 72 + inc * -1.4, 148], pe = [s * 104 - B[0] + 430, 366 - B[1] + 440 - Math.max(0, Math.sin(w + i * Math.PI)) * 20], r = doisOssos(a, [pe[0] - 4, pe[1] - 26], 112, 110, -s), e = espinha(a, r.junta, r.fim); d(k.p, fita(e, (u) => lerp(74, 54, u))); d(k.m, manga(trecho(e, 0.52, 1, 8), (u) => 62)); const m = trecho(e, 0.52, 1, 10); d(k.l, manga(trecho(m, 0.12, 0.26, 2), () => 63) + manga(trecho(m, 0.38, 0.52, 2), () => 63)); por(k.b, pe[0], pe[1], Math.max(0, Math.sin(w + i * Math.PI)) * -10, s * 0.92, 0.92) })
    notas.forEach((n, i) => { const u = (t * 0.32 + i / 3) % 1; por(n, 214 - u * 60 + Math.sin(u * 8 + i) * 16, 330 - u * 170, Math.sin(u * 7) * 16, Math.sin(u * Math.PI) * (0.9 + i * 0.16)) })
    por(fatia, 652, 688, onda(t, 4.4) * 7, 0.82); por(gomo, 0, 0, t * 14)
  }
}
