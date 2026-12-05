import { describe, it, expect } from 'vitest'
import { progressoCarga, PESOS } from '../src/motion/abertura-math.js'

describe('progressoCarga', () => {
  it('os pesos somam 100', () => {
    expect(Object.values(PESOS).reduce((a, b) => a + b, 0)).toBe(100)
  })
  it('nada pronto é 0 e tudo pronto é 100', () => {
    expect(progressoCarga({})).toBe(0)
    expect(progressoCarga({ fontes: true, rotulos: true, cena: true })).toBe(100)
  })
  it('soma só o que terminou', () => {
    expect(progressoCarga({ fontes: true })).toBe(30)
    expect(progressoCarga({ fontes: true, cena: true })).toBe(70)
  })
  it('ignora tarefas desconhecidas', () => {
    expect(progressoCarga({ fontes: true, outra: true })).toBe(30)
  })
})
