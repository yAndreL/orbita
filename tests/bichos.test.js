import { describe, it, expect } from 'vitest'
import { membro, linha, haste, mola, pontaDe, medir } from '../src/motion/bichos-math.js'

const numeros = (d) => d.match(/-?\d+(\.\d+)?/g).map(Number)

describe('membro', () => {
  it('sem curva, a ponta fica no lugar medido (o braço do Zuzu em repouso)', () => {
    const ombro = [251, 189], ponta = [304, 113]
    const { ang, len } = medir(ombro, ponta)
    const p = pontaDe(ombro, ang, len)
    expect(p[0]).toBeCloseTo(304, 5); expect(p[1]).toBeCloseTo(113, 5)
    const d = membro(ombro, ang, len, 0, 24, 21)
    expect(d.startsWith('M')).toBe(true); expect(d.endsWith('Z')).toBe(true)
    expect(numeros(d).every(Number.isFinite)).toBe(true)
  })
  it('a largura no ombro é w0', () => {
    const d = membro([0, 0], 0, 100, 0, 20, 10)
    const n = numeros(d)
    expect(n[0]).toBeCloseTo(0); expect(Math.abs(n[1])).toBeCloseTo(10)
  })
  it('com curva, o meio sai para o lado e a ponta não muda', () => {
    const reto = numeros(linha([0, 0], 0, 90, 0)), curvo = numeros(linha([0, 0], 0, 90, 0.2))
    expect(curvo[3]).toBeCloseTo(18) // controle 1 deslocado 0,2 × 90 no eixo y
    expect(curvo.slice(-2)).toEqual(reto.slice(-2))
  })
})

describe('haste', () => {
  it('sem desvio, devolve a curva original', () => {
    expect(haste([150, 40], [140, 10], [128, -14], [112, -34], [0, 0])).toBe('M150 40 C140 10 128 -14 112 -34')
  })
  it('a ponta anda o desvio inteiro e a base não sai do lugar', () => {
    const n = numeros(haste([150, 40], [140, 10], [128, -14], [112, -34], [10, -4]))
    expect(n.slice(0, 2)).toEqual([150, 40])
    expect(n.slice(-2)).toEqual([122, -38])
  })
})

describe('mola', () => {
  it('chega no alvo e para', () => {
    let s = { x: 0, v: 0 }
    for (let i = 0; i < 600; i++) s = mola(s, 10, 1 / 60)
    expect(s.x).toBeCloseTo(10, 2); expect(Math.abs(s.v)).toBeLessThan(0.01)
  })
  it('passa um pouco do ponto antes de assentar (é o que dá o atraso fluido)', () => {
    let s = { x: 0, v: 0 }, max = 0
    for (let i = 0; i < 120; i++) { s = mola(s, 10, 1 / 60); max = Math.max(max, s.x) }
    expect(max).toBeGreaterThan(10)
    expect(max).toBeLessThan(16)
  })
})
