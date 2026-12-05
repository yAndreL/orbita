import { describe, it, expect } from 'vitest'
import { lerRota, TELAS } from '../src/motion/rotas-math.js'
import { intensidadeGenie } from '../src/motion/genie-math.js'
import { validarPedido } from '../src/motion/form-math.js'

describe('lerRota', () => {
  it('conhece as quatro telas', () => {
    expect(TELAS).toEqual(['inicio', 'sabores', 'missao', 'onde'])
  })
  it('hash vazio é o início', () => {
    for (const h of ['', '#', '#/']) expect(lerRota(h)).toBe('inicio')
  })
  it('lê a tela do hash', () => {
    expect(lerRota('#/sabores')).toBe('sabores')
    expect(lerRota('#/missao')).toBe('missao')
    expect(lerRota('#/onde')).toBe('onde')
  })
  it('aceita barras extras e maiúsculas', () => {
    expect(lerRota('#/Sabores/')).toBe('sabores')
    expect(lerRota('#//onde')).toBe('onde')
  })
  it('hash desconhecido volta ao início', () => {
    expect(lerRota('#/marte')).toBe('inicio')
  })
})

describe('intensidadeGenie', () => {
  it('parado é zero', () => expect(intensidadeGenie(0)).toBe(0))
  it('cresce com a velocidade e satura em 1', () => {
    expect(intensidadeGenie(10)).toBeGreaterThan(0)
    expect(intensidadeGenie(10)).toBeLessThan(intensidadeGenie(30))
    expect(intensidadeGenie(500)).toBe(1)
  })
  it('a direção não muda a intensidade', () => {
    expect(intensidadeGenie(-20)).toBe(intensidadeGenie(20))
  })
})

describe('validarPedido', () => {
  it('pede a cidade', () => {
    expect(validarPedido({ cidade: '  ', email: 'a@b.co' }).erros.cidade).toBeTruthy()
  })
  it('recusa e-mail inválido', () => {
    expect(validarPedido({ cidade: 'Recife', email: 'nao-e-email' }).erros.email).toBeTruthy()
  })
  it('aceita pedido válido, limpando espaços', () => {
    const r = validarPedido({ cidade: '  Recife ', email: ' ana@exemplo.com ' })
    expect(r.ok).toBe(true)
    expect(r.dados).toEqual({ cidade: 'Recife', email: 'ana@exemplo.com' })
  })
})
