import { describe, it, expect, beforeAll } from 'vitest'
import { Mola, doisOssos, osso, membro, trecho, tubo, calca } from '../src/motion/elenco/traco.js'
import { readFileSync } from 'node:fs'

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const numeros = (d) => d.match(/-?\d+(\.\d+)?/g).map(Number)

describe('dois ossos', () => {
  it('a mão chega no alvo e os ossos não mudam de tamanho', () => {
    const { junta, fim } = doisOssos([0, 0], [120, 60], 100, 90)
    expect(dist(fim, [120, 60])).toBeLessThan(0.01)
    expect(dist([0, 0], junta)).toBeCloseTo(100); expect(dist(junta, fim)).toBeCloseTo(90)
  })
  it('alvo longe demais: o membro estica até o limite, sem quebrar', () => {
    const { junta, fim } = doisOssos([0, 0], [900, 0], 100, 90)
    expect(dist([0, 0], fim)).toBeCloseTo(189)
    expect(junta.every(Number.isFinite)).toBe(true)
  })
  it('o lado escolhe para onde a junta dobra', () => {
    expect(doisOssos([0, 0], [120, 0], 100, 90, 1).junta[1]).toBeCloseTo(-doisOssos([0, 0], [120, 0], 100, 90, -1).junta[1])
  })
})

describe('membros com contorno', () => {
  const larg = () => 48
  it('começa e termina no lugar certo: o tornozelo cai no cano do tênis, o pulso no punho', () => {
    const e = membro([0, 0], [60, 150], 110, 100, 1, 40)
    expect(dist(e[0], [0, 0])).toBeLessThan(0.01); expect(dist(e.at(-1), [60, 150])).toBeLessThan(0.01); expect(dist(e.fim, e.at(-1))).toBeLessThan(0.01)
  })
  it('nas dobras que os personagens usam, a junta não fecha mais que o raio pedido (senão a borda de dentro dá um nó)', () => {
    for (let x = 70; x <= 200; x += 10) {
      const e = osso([0, 0], [0, 110], [x, 110 - x * 0.4], 30)
      for (let i = 1; i < e.length - 1; i++) {
        const [a, b, c] = [e[i - 1], e[i], e[i + 1]], area = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2
        if (area > 0.01) expect((dist(a, b) * dist(b, c) * dist(a, c)) / (4 * area), `x=${x}`).toBeGreaterThan(24)
      }
    }
  })
  it('o contorno pode começar aberto na raiz, mas a cor é sempre fechada', () => {
    const e = membro([0, 0], [120, 60], 90, 80), t = tubo(e, larg, { e: 0.2, d: 0.2 }), r = tubo(e, larg, { reta: true })
    for (const q of [t, r]) { expect(q.cheio.endsWith('Z')).toBe(true); expect(numeros(q.cheio).every(Number.isFinite)).toBe(true) }
    expect(numeros(t.linha).length).toBeLessThan(numeros(t.cheio).length)
  })
  it('um trecho do membro fica sobre ele', () => { const e = membro([0, 0], [120, 60], 90, 80), n = e.length - 1; trecho(e, 0, 1, n).forEach((p, i) => expect(dist(p, e[i])).toBeLessThan(0.01)) })
  it('calça: nada sobra acima do cós, mesmo com a perna dobrada para fora', () => {
    const pe = (s, y) => trecho(membro([s * 32, 8], [s * 130, y], 112, 104, -s, 46), 0, 0.5, 14)
    for (let y = 130; y <= 200; y += 10) {
      const ys = numeros(calca(pe(-1, y), pe(1, y), () => 78, [[-69, -22], [69, -22]], [0, 48])).filter((_, i) => i % 2)
      expect(Math.min(...ys), `y=${y}`).toBeGreaterThan(-40)
    }
  })
})

describe('mola', () => {
  it('passa um pouco do ponto e assenta no alvo', () => {
    const m = new Mola(0, 60, 6)
    let max = 0
    for (let i = 0; i < 600; i++) max = Math.max(max, m.passo(10, 1 / 60))
    expect(max).toBeGreaterThan(10); expect(max).toBeLessThan(18); expect(m.x).toBeCloseTo(10, 1)
  })
  it('não explode com um quadro lento', () => {
    const m = new Mola(0, 200, 5)
    for (let i = 0; i < 100; i++) m.passo(10, 0.05)
    expect(Math.abs(m.x)).toBeLessThan(30)
  })
})

describe('personagens', () => {
  // DOM mínimo: basta para desenhar e ler os atributos
  class No {
    constructor(tag) { this.tag = tag; this.at = {}; this.childNodes = []; this.classList = { contains: () => false } }
    setAttribute(k, v) { if (/NaN|undefined|Infinity/.test(String(v))) throw new Error(`${this.tag} ${k}="${v}"`); this.at[k] = String(v) }
    getAttribute(k) { return this.at[k] ?? null }
    appendChild(n) { n.parentNode?.tira(n); this.childNodes.push(n); n.parentNode = this; return n }
    append(...n) { n.forEach((x) => this.appendChild(x)) }
    insertBefore(n, ref) { n.parentNode?.tira(n); this.childNodes.splice(this.childNodes.indexOf(ref), 0, n); n.parentNode = this; return n }
    tira(n) { this.childNodes = this.childNodes.filter((x) => x !== n) }
    get firstChild() { return this.childNodes[0] ?? null }
    get lastElementChild() { return this.childNodes.at(-1) }
    set innerHTML(m) { if (/NaN|undefined/.test(m)) throw new Error('markup: ' + m.slice(0, 120)) }
    querySelector() { return new No('q') }
  }
  let ELENCO, PARES
  beforeAll(async () => { globalThis.document = { createElementNS: (_, t) => new No(t) }; ({ ELENCO, PARES } = await import('../src/motion/elenco/index.js')) })
  it('todo personagem do HTML existe no elenco', () => {
    const html = readFileSync('src/sections/hero.html', 'utf8')
    for (const [, n] of html.matchAll(/data-bicho="([a-z]+)"/g)) expect(ELENCO[n], n).toBeTypeOf('function')
    expect(Object.values(PARES).flat().sort()).toEqual(Object.keys(ELENCO).sort())
  })
  it('desenham 40 s seguidos, com gesto e piscada, sem nenhum número inválido', () => {
    for (const [nome, montar] of Object.entries(ELENCO)) {
      const quadro = montar(new No('svg'))
      for (let t = 0; t < 40; t += 0.05) expect(() => quadro(t, 0.05, { olhar: [Math.sin(t), Math.cos(t)], ac: Math.max(0, Math.sin(t * 0.8)), pisca: () => Math.abs(Math.sin(t * 3)) }), nome).not.toThrow()
    }
  })
})
