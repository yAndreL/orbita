import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { angulosDoLacre, pesoDoAnel, girarNaDobra, PLAQUETA_MAX } from '../src/motion/lacre-math.js'

const man = JSON.parse(readFileSync('public/modelos/tampa.json', 'utf8'))
const bin = readFileSync('public/modelos/tampa.bin')
const buf = bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength)
const vertices = (nome) => { const p = man.partes[nome]; return new Float32Array(buf, p.pos[0], p.pos[1] * 3) }
const m = man.aba

/** O ponto [x, z] está dentro do bocal? */
function noBocal(x, z) {
  let dentro = false
  const c = man.contorno
  for (let i = 0, j = c.length - 1; i < c.length; j = i++) {
    if ((c[i][1] > z) !== (c[j][1] > z) && x < ((c[j][0] - c[i][0]) * (z - c[i][1])) / (c[j][1] - c[i][1]) + c[i][0]) dentro = !dentro
  }
  return dentro
}

describe('lacre', () => {
  it('a plaqueta vai sempre à frente da ponta do anel', () => {
    for (let t = 0.02; t <= 1.2; t += 0.02) {
      const a = angulosDoLacre(t)
      expect(a.plaqueta).toBeGreaterThan(a.anel)
      expect(a.plaqueta).toBeLessThanOrEqual(PLAQUETA_MAX)
    }
  })
  it('a mola não deita o anel para a frente nem o empurra para baixo da tampa', () => {
    expect(angulosDoLacre(1.4).anel).toBeLessThan(1.3)
    expect(angulosDoLacre(-0.3).anel).toBe(0)
  })
  it('o rebite e a lingueta não se mexem; o anel e a ponta, sim', () => {
    expect(pesoDoAnel(0, -0.018, m)).toBe(0)
    expect(pesoDoAnel(0.02, -0.04, m)).toBe(0)
    expect(pesoDoAnel(0, -0.2, m)).toBe(1)
    expect(pesoDoAnel(0.03, -0.08, m)).toBe(1) // o arco do anel, logo acima da lingueta
    expect(pesoDoAnel(0.09, 0, m)).toBe(1)
    expect(pesoDoAnel(0, 0.08, m)).toBe(1)
  })
  it('em nenhum momento da abertura o metal do lacre atravessa a tampa', () => {
    const v = vertices('aba'), painel = man.yAbertura
    for (let t = 0; t <= 1.1; t += 0.1) {
      const { anel } = angulosDoLacre(t)
      let pior = 0
      for (let i = 0; i < v.length; i += 3) {
        const x = v[i], w = pesoDoAnel(x, v[i + 2], m)
        const [y, z] = girarNaDobra(v[i + 1] + m.sobe, v[i + 2] + m.avanco, painel, m.dobra + m.avanco, anel * w)
        if (y < painel && !noBocal(x, z)) pior = Math.max(pior, painel - y)
      }
      expect(pior, `abertura ${t.toFixed(1)}`).toBeLessThan(0.0012) // menos que a espessura da chapa
    }
  })
  it('o bocal tem contorno liso, sem dentes', () => {
    const c = man.contorno
    for (let i = 0; i < c.length; i++) {
      const [a, b, d] = [c.at(i - 1), c[i], c[(i + 1) % c.length]]
      const cruz = (b[0] - a[0]) * (d[1] - b[1]) - (b[1] - a[1]) * (d[0] - b[0])
      expect(cruz).toBeGreaterThan(-1e-6) // sempre virando para o mesmo lado: convexo
    }
  })
})
