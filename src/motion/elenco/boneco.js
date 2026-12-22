/**
 * boneco.js — recorte com esqueleto: pega um desenho (peças de cor chapada, de trás para a frente) e o dobra como
 * mangueira. Cada ponto das curvas segue um ou dois ossos; a peça presa a um osso só gira inteira (mais barato).
 *
 * desenho: { cores: { nome: '#hex' }, pecas: [[nome, cor, d, risco?], ...] } (desenhos/*.json, feitos por tools/elenco/; `risco` é a
 *          espessura, quando a peça é uma linha em vez de uma massa)
 * esqueleto: {
 *   ossos:    nome → [pai, [x, y]]
 *   membros:  nome → { eixo, ossos, juntas, folga }
 *   pele:     peça → 'osso' | ['membro', ...]   (sem entrada: segue o osso 'corpo')
 *   recortes: peça → peça que a recorta          (a pupila dentro do olho)
 *   cores:    peça → cor (troca pontual, quando a original sumiria no fundo do sabor)
 *   quadro(t, dt, c) → { pose: { osso: { g, dx, dy, sx, sy } }, mods: { peça: matriz }, ondas: { peça: (x, y) => [dx, dy] } }
 * }
 */
import { lerCaminho, escreverCaminho, mundo, preparar, pesos, vezes, IGUAL } from './boneco-math.js'

const NS = 'http://www.w3.org/2000/svg'
const el = (tag, at, pai) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); pai?.appendChild(e); return e }
let serie = 0

export function boneco(pai, desenho, esq) {
  const membros = Object.fromEntries(Object.entries(esq.membros ?? {}).map(([k, m]) => [k, preparar(m)]))
  const pecas = desenho.pecas.map(([nome, cor, d, risco]) => {
    const pele = esq.pele?.[nome] ?? 'corpo', mole = Array.isArray(pele)
    const p = { nome, fill: esq.cores?.[nome] ?? desenho.cores[cor], osso: mole ? null : pele, d, risco }
    if (mole || esq.ondulam?.includes(nome)) {
      const { cmd, pts } = lerCaminho(d), n = pts.length / 2
      Object.assign(p, { cmd, pts, novo: new Float64Array(pts.length), a: [], b: [], w: new Float64Array(n) })
      const lista = mole ? pele.map((k) => membros[k]) : null
      for (let i = 0; i < n; i++) { const [a, b, w] = lista ? pesos(lista, pts[2 * i], pts[2 * i + 1]) : [pele, pele, 0]; p.a.push(a); p.b.push(b); p.w[i] = w }
    }
    return p
  })
  const por = Object.fromEntries(pecas.map((p) => [p.nome, p]))
  for (const p of pecas) {
    let casa = pai
    const molde = esq.recortes?.[p.nome]
    if (molde) {
      const id = `corte-${++serie}`, q = por[molde]
      ;(q.copias ??= []).push(el('path', { d: q.d }, el('clipPath', { id }, pai)))
      casa = el('g', { 'clip-path': `url(#${id})` }, pai)
    }
    p.el = el('path', p.risco ? { fill: 'none', stroke: p.fill, 'stroke-width': p.risco, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: p.d } : { fill: p.fill, d: p.d }, casa)
  }

  return function quadro(t, dt, c) {
    const { pose, mods = {}, ondas = {} } = esq.quadro(t, dt, c), M = mundo(esq.ossos, pose)
    for (const p of pecas) {
      const mod = mods[p.nome]
      let attr, valor
      if (!p.cmd) {
        const m = mod ? vezes(M[p.osso], mod) : M[p.osso]
        attr = 'transform'; valor = m === IGUAL ? '' : `matrix(${m.map((v) => Math.round(v * 1e4) / 1e4).join(' ')})`
      } else {
        const { pts, novo } = p, onda = ondas[p.nome]
        for (let i = 0; i < pts.length; i += 2) {
          let x = pts[i], y = pts[i + 1]
          if (mod) { const x0 = x; x = mod[0] * x0 + mod[2] * y + mod[4]; y = mod[1] * x0 + mod[3] * y + mod[5] }
          if (onda) { const [dx, dy] = onda(x, y); x += dx; y += dy }
          const k = i / 2, a = M[p.a[k]], w = p.w[k]
          let nx = a[0] * x + a[2] * y + a[4], ny = a[1] * x + a[3] * y + a[5]
          if (w > 0) { const b = M[p.b[k]]; nx += (b[0] * x + b[2] * y + b[4] - nx) * w; ny += (b[1] * x + b[3] * y + b[5] - ny) * w }
          novo[i] = nx; novo[i + 1] = ny
        }
        attr = 'd'; valor = escreverCaminho(p.cmd, novo)
      }
      p.el.setAttribute(attr, valor)
      p.copias?.forEach((e) => e.setAttribute(attr, valor))
    }
  }
}
