import { describe, it, expect } from 'vitest'
import { progressoCarga, PESOS, letrasVisiveis } from '../src/motion/abertura-math.js'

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

describe('letrasVisiveis', () => {
  it('nenhuma letra em 0% e todas em 100%', () => {
    expect(letrasVisiveis(0, 24)).toBe(0)
    expect(letrasVisiveis(100, 24)).toBe(24)
  })
  it('arredonda para cima', () => {
    expect(letrasVisiveis(1, 24)).toBe(1)
    expect(letrasVisiveis(50, 24)).toBe(12)
    expect(letrasVisiveis(51, 24)).toBe(13)
  })
  it('fica dentro dos limites', () => {
    expect(letrasVisiveis(-5, 24)).toBe(0)
    expect(letrasVisiveis(140, 24)).toBe(24)
  })
})
