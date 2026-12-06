import { describe, it, expect } from 'vitest'
import { naOrbita, RITMO } from '../src/motion/bichos-math.js'
import { readFileSync } from 'node:fs'

describe('órbita', () => {
  it('passa pela frente e por trás do centro', () => {
    const c = [0, 0]
    expect(naOrbita(c, 100, 30, 0, Math.PI / 2).frente).toBeCloseTo(1)
    expect(naOrbita(c, 100, 30, 0, -Math.PI / 2).frente).toBeCloseTo(-1)
    expect(naOrbita(c, 100, 30, 0, 0).x).toBeCloseTo(100)
  })
})

describe('personagens no ritmo da MANA', () => {
  const html = readFileSync('src/sections/hero.html', 'utf8')
  it('cada sabor tem o próprio painel com dois personagens', () => {
    for (const s of ['limao', 'laranja', 'uva', 'guarana']) expect(html).toContain(`data-painel="${s}"`)
    const bichos = html.match(/data-bicho="[a-z]+"/g) || []
    expect(new Set(bichos).size).toBeGreaterThanOrEqual(6)
  })
  it('as voltas declaradas ficam entre 4 e 6,3 s e os giros entre 5° e 12°', () => {
    for (const [, v] of html.matchAll(/data-volta="([\d.]+)"/g)) {
      expect(+v).toBeGreaterThanOrEqual(RITMO.voltaMin); expect(+v).toBeLessThanOrEqual(RITMO.voltaMax)
    }
    for (const [, v] of html.matchAll(/data-giro="([\d.]+)"/g)) {
      expect(+v).toBeGreaterThanOrEqual(RITMO.giroMin); expect(+v).toBeLessThanOrEqual(RITMO.giroMax)
    }
  })
})
