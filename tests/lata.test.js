import { describe, it, expect } from 'vitest'
import { saborDaFatia, saborAtual, deslocamentoRotulo } from '../src/motion/lata-math.js'

describe('saborAtual', () => {
  it('fica de frente a cada 180°', () => {
    expect(saborAtual(0, 4)).toBe(0)
    expect(saborAtual(180, 4)).toBe(1)
    expect(saborAtual(360, 4)).toBe(2)
    expect(saborAtual(540, 4)).toBe(3)
  })
  it('arredonda e limita', () => {
    expect(saborAtual(89, 4)).toBe(0)
    expect(saborAtual(91, 4)).toBe(1)
    expect(saborAtual(-40, 4)).toBe(0)
    expect(saborAtual(900, 4)).toBe(3)
  })
})

describe('saborDaFatia', () => {
  it('a fatia da frente mostra o sabor atual', () => {
    expect(saborDaFatia(0, 0, 4)).toBe(0)
    expect(saborDaFatia(180, 180, 4)).toBe(1)
    expect(saborDaFatia(360, 0, 4)).toBe(2)
  })
  it('a fatia de costas já mostra o próximo sabor', () => {
    expect(saborDaFatia(0, 180, 4)).toBe(1)
    expect(saborDaFatia(180, 0, 4)).toBe(2)
  })
  it('só troca de sabor quando está de costas', () => {
    // fatia a 0°: troca quando o ângulo passa por 180° (ela está atrás)
    expect(saborDaFatia(179, 0, 4)).toBe(0)
    expect(saborDaFatia(181, 0, 4)).toBe(2)
    // perto de quando fica de frente, nunca muda
    for (let t = -60; t <= 60; t += 10) expect(saborDaFatia(360 + t, 0, 4)).toBe(2)
  })
  it('respeita os limites', () => {
    expect(saborDaFatia(-170, 180, 4)).toBe(0)
    expect(saborDaFatia(720, 180, 4)).toBe(3)
  })
})

describe('deslocamentoRotulo', () => {
  it('centraliza a frente de cada sabor no meio do rótulo', () => {
    // fatia na frente (0°) do sabor 0 aponta para o meio do rótulo
    expect(deslocamentoRotulo(0, 0)).toBeCloseTo(0.5)
    // a fatia a 180° mostrando o sabor 1 também aponta para o meio
    expect(deslocamentoRotulo(180, 1)).toBeCloseTo(0.5)
    expect(deslocamentoRotulo(90, 0)).toBeCloseTo(0.75)
  })
  it('fica sempre entre 0 e 1', () => {
    for (let a = 0; a < 360; a += 15) for (let s = 0; s < 4; s++) {
      const d = deslocamentoRotulo(a, s)
      expect(d).toBeGreaterThanOrEqual(0)
      expect(d).toBeLessThan(1)
    }
  })
})
