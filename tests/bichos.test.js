import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { piscador, direcao } from '../src/motion/bichos-math.js'

describe('piscador', () => {
  it('fica aberto quase o tempo todo e fecha de vez em quando', () => {
    const pisca = piscador(() => 0.5)
    let fechado = 0, n = 0
    for (let t = 0; t < 30; t += 1 / 60) { const a = pisca(t); expect(a).toBeGreaterThanOrEqual(0); expect(a).toBeLessThanOrEqual(1); n++; if (a < 0.5) fechado++ }
    expect(fechado).toBeGreaterThan(0)
    expect(fechado / n).toBeLessThan(0.08)
  })
  it('os olhos não fecham exatamente juntos', () => {
    const pisca = piscador(() => 0.5)
    let diferente = false
    for (let t = 0; t < 10; t += 1 / 60) if (Math.abs(pisca(t, 0) - pisca(t, 2)) > 0.05) diferente = true
    expect(diferente).toBe(true)
  })
})

describe('direção do olhar', () => {
  it('nunca passa de 1, por mais longe que o mouse esteja', () => {
    expect(Math.hypot(...direcao(5000, -3000))).toBeCloseTo(1)
    expect(Math.hypot(...direcao(26, 0))).toBeCloseTo(0.1)
    expect(direcao(0, 0)).toEqual([0, 0])
  })
})

describe('elenco', () => {
  const html = readFileSync('src/sections/hero.html', 'utf8')
  it('cada sabor tem o próprio painel com dois personagens, todos diferentes', () => {
    for (const s of ['limao', 'laranja', 'uva', 'guarana']) expect(html).toContain(`data-painel="${s}"`)
    const bichos = [...html.matchAll(/data-bicho="([a-z]+)"/g)].map((m) => m[1])
    expect(bichos).toHaveLength(8)
    expect(new Set(bichos).size).toBe(8)
  })
})
