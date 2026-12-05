import { describe, it, expect } from 'vitest'
import { posicaoCartao } from '../src/motion/cartoes-math.js'

describe('posicaoCartao', () => {
  const N = 6
  it('no começo, todos estão fora à direita (x ≥ 0,8 da tela)', () => {
    for (let i = 0; i < N; i++) expect(posicaoCartao(i, 0, N)).toBeGreaterThanOrEqual(0.8)
  })
  it('no fim, todos saíram pela esquerda (x ≤ -0,8)', () => {
    for (let i = 0; i < N; i++) expect(posicaoCartao(i, 1, N)).toBeLessThanOrEqual(-0.8 + 1e-9)
  })
  it('um de cada vez: os vizinhos ficam a uma tela de distância', () => {
    for (const p of [0.1, 0.4, 0.7]) expect(posicaoCartao(3, p, N) - posicaoCartao(2, p, N)).toBeCloseTo(1)
  })
  it('cada card passa pelo centro (x = 0) em algum momento', () => {
    for (let i = 0; i < N; i++) {
      const p = (0.8 + i) / (N - 1 + 1.6)
      expect(posicaoCartao(i, p, N)).toBeCloseTo(0)
    }
  })
})
