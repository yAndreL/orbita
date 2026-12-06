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

import { faixasDoRotulo } from '../src/motion/lata-math.js'

describe('faixasDoRotulo', () => {
  it('divide a volta no número de faixas pedido', () => {
    expect(faixasDoRotulo(0, 36, 4)).toHaveLength(36)
  })
  it('cada faixa segue saborDaFatia pelo seu centro', () => {
    const f = faixasDoRotulo(190, 36, 4)
    expect(f[18].sabor).toBe(1)  // faixa de 180° a 190°, de frente
    expect(f[0].sabor).toBe(2)   // faixa de 0°, de costas: já mostra o próximo
  })
  it('a origem no rótulo começa meia faixa antes do centro e fica entre 0 e 1', () => {
    const f = faixasDoRotulo(0, 36, 4)
    // faixa 0 cobre 0°–10°, centro em 5°: centro no rótulo = 0,5 + 5/360
    expect(f[0].origem).toBeCloseTo(0.5)
    for (const x of faixasDoRotulo(275, 36, 4)) { expect(x.origem).toBeGreaterThanOrEqual(0); expect(x.origem).toBeLessThan(1) }
  })
})

import { saborDoCarrossel } from '../src/motion/lata-math.js'

describe('saborDoCarrossel', () => {
  it('dá a volta nos quatro sabores', () => {
    expect([0, 1, 2, 3, 4, 5].map((n) => saborDoCarrossel(n, 4))).toEqual([0, 1, 2, 3, 0, 1])
  })
  it('funciona para trás (negativos)', () => {
    expect([-1, -2, -4, -5].map((n) => saborDoCarrossel(n, 4))).toEqual([3, 2, 0, 3])
  })
  it('com saborDaFatia num total enorme, o laço segue trocando só de costas', () => {
    // n = 5 (laranja) de frente em 900°: a fatia da frente mostra 5 → laranja
    expect(saborDoCarrossel(saborDaFatia(900, 180, 1e6), 4)).toBe(1)
  })
})

import { deslocamentoTextura } from '../src/motion/lata-math.js'

describe('deslocamentoTextura', () => {
  it('desloca o rótulo do sabor do mesmo jeito que as faixas', () => {
    for (let s = 0; s < 6; s++) {
      for (let a = 0; a < 360; a += 30) {
        const pelaTextura = ((a / 360 + deslocamentoTextura(s)) % 1 + 1) % 1
        expect(pelaTextura).toBeCloseTo(deslocamentoRotulo(a, s))
      }
    }
  })
  it('fica entre 0 e 1', () => {
    for (let s = -3; s < 8; s++) { const d = deslocamentoTextura(s); expect(d).toBeGreaterThanOrEqual(0); expect(d).toBeLessThan(1) }
  })
})

import { enquadramento, espacoCartoes } from '../src/motion/lata-math.js'
import { posicaoCartao } from '../src/motion/cartoes-math.js'

describe('enquadramento no celular', () => {
  const telas = [[360, 740], [390, 844], [430, 932]]
  it('a lata do hero cabe na largura e na altura', () => {
    for (const [W, H] of telas) {
      const e = enquadramento(W, H)
      expect(e.heroAlt).toBeLessThanOrEqual(H * 0.48)
      expect(e.heroAlt).toBeLessThanOrEqual(W * 1.1)
    }
  })
  it('nos cards, o topo da lata fica visível entre 60% e 100% da tela', () => {
    for (const [W, H] of telas) {
      const e = enquadramento(W, H)
      const alt = e.desceAlt * e.cartoesEscala
      const topo = e.desceY + e.cartoesDy - alt / 2
      expect(topo).toBeGreaterThan(H * 0.6)
      expect(topo).toBeLessThan(H)
    }
  })
  it('no computador, parada, a lata ocupa ~3/4 da altura', () => {
    const e = enquadramento(1440, 900)
    expect(e.heroAlt).toBeCloseTo(900 * 0.74)
  })
})

describe('cards no celular', () => {
  it('nenhum card aparece na borda com o hero parado', () => {
    for (const W of [360, 390, 430]) {
      const esquerda = 0.13 * W + posicaoCartao(0, 0, 5) * W * espacoCartoes(W)
      expect(esquerda).toBeGreaterThanOrEqual(W)
    }
  })
})

import { faixasDoRotulo, POR_PASSO, saborNaTroca } from '../src/motion/lata-math.js'

describe('troca de sabor com volta e meia e mola', () => {
  const T = 1e9, PASSO = 180 * POR_PASSO
  it('parado num passo, o rótulo inteiro é do sabor daquele passo', () => {
    for (const n of [0, 1, 2, 7]) {
      for (const f of faixasDoRotulo(n * PASSO, 36, T, (k) => saborNaTroca(k, n - 1, n))) expect(f.sabor).toBe(n)
      for (const f of faixasDoRotulo(n * PASSO, 36, T, (k) => saborNaTroca(k, n + 1, n))) expect(f.sabor).toBe(n)
    }
  })
  it('cada faixa só troca de sabor de costas, mesmo passando do ponto e voltando', () => {
    // vai do passo 0 ao 1 passando 45% do ponto (como a mola), volta até 15% antes e assenta
    const caminho = []
    for (let a = 0; a <= PASSO * 1.45; a += 1) caminho.push(a)
    for (let a = PASSO * 1.45; a >= PASSO * 0.85; a -= 1) caminho.push(a)
    for (let a = PASSO * 0.85; a <= PASSO; a += 1) caminho.push(a)
    const saborDe = (k) => saborNaTroca(k, 0, 1)
    for (let i = 0; i < 36; i++) {
      const fatia = (360 / 36) * (i + 0.5)
      let antes = faixasDoRotulo(caminho[0], 36, T, saborDe)[i].sabor
      for (const a of caminho) {
        const agora = faixasDoRotulo(a, 36, T, saborDe)[i].sabor
        if (agora !== antes) {
          const rel = (((a - fatia) % 360) + 360) % 360 // 0 = de frente, 180 = de costas
          expect(Math.abs(rel - 180)).toBeLessThan(2)
          antes = agora
        }
        expect([0, 1]).toContain(agora)
      }
      expect(antes).toBe(1)
    }
  })
})

describe('troca para trás', () => {
  it('também só troca de costas', () => {
    const PASSO = 180 * POR_PASSO, saborDe = (k) => saborNaTroca(k, 5, 4)
    const caminho = []
    for (let a = 5 * PASSO; a >= 4 * PASSO - PASSO * 0.45; a -= 1) caminho.push(a)
    for (let i = 0; i < 36; i++) {
      const fatia = 10 * (i + 0.5)
      let antes = faixasDoRotulo(caminho[0], 36, 1e9, saborDe)[i].sabor
      expect(antes).toBe(5)
      for (const a of caminho) {
        const agora = faixasDoRotulo(a, 36, 1e9, saborDe)[i].sabor
        if (agora !== antes) { expect(Math.abs((((a - fatia) % 360) + 360) % 360 - 180)).toBeLessThan(2); antes = agora }
      }
      expect(antes).toBe(4)
    }
  })
})

import { poseDescida } from '../src/motion/lata-math.js'
import { Euler, Quaternion, Vector3 } from 'three'

describe('descida da lata como a MANA', () => {
  it('parada, a lata fica em pé e reta', () => {
    expect(poseDescida(0)).toEqual({ inclinaX: 0, giroY: 0, inclinaZ: 0 })
  })
  it('no fim, a pose equivale a 21,6° para a frente com o rótulo de frente', () => {
    const p = poseDescida(1), g = Math.PI / 180
    const q = new Quaternion().setFromEuler(new Euler(p.inclinaX * g, p.giroY * g, p.inclinaZ * g, 'XYZ'))
    const alvo = new Quaternion().setFromEuler(new Euler(21.6 * g, 0, 0, 'XYZ'))
    expect(Math.abs(q.dot(alvo))).toBeCloseTo(1, 4)
    const frente = new Vector3(0, 0, 1).applyQuaternion(q)
    expect(frente.z).toBeGreaterThan(0.9) // o rótulo continua virado para o leitor
  })
  it('no computador a lata termina ~1,3× maior e mais baixa', () => {
    const e = enquadramento(1440, 900)
    expect(e.desceAlt / e.heroAlt).toBeCloseTo(1.3, 1)
    expect(e.desceY).toBeGreaterThan(900)
  })
})
