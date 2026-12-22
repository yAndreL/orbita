import { describe, it, expect, beforeAll } from 'vitest'
import { readFileSync } from 'node:fs'
import { Mola, lerCaminho, escreverCaminho, emVolta, vezes, aplicar, mundo, preparar, projetar, pesos, IGUAL } from '../src/motion/elenco/boneco-math.js'
import * as esqueletos from '../src/motion/elenco/esqueletos.js'
import * as frutas from '../src/motion/elenco/frutas.js'

const desenho = (n) => JSON.parse(readFileSync(`src/motion/elenco/desenhos/${n}.json`, 'utf8'))
const BICHOS = ['tito', 'faisca', 'pires', 'lua', 'bambo', 'zuzu']
const parado = { olhar: [0, 0], ac: 0, pisca: () => 1 }

describe('contas do esqueleto', () => {
  it('ler e escrever um caminho não muda o desenho', () => {
    const { cmd, pts } = lerCaminho('M1 2C3 4 5 6 7.5 -8L-.5 9Z')
    expect(cmd).toEqual(['M', 'C', 'L', 'Z']); expect([...pts]).toEqual([1, 2, 3, 4, 5, 6, 7.5, -8, -0.5, 9])
    expect([...lerCaminho(escreverCaminho(cmd, pts)).pts]).toEqual([...pts])
  })
  it('girar em volta de um ponto não tira esse ponto do lugar', () => {
    const [x, y] = aplicar(emVolta([40, 70], { g: 33, sx: 1.2, sy: 0.7 }), 40, 70)
    expect(x).toBeCloseTo(40); expect(y).toBeCloseTo(70)
    expect(aplicar(emVolta([0, 0], { g: 90 }), 10, 0)[1]).toBeCloseTo(10) // positivo gira no sentido do relógio, como no SVG
  })
  it('o filho soma o movimento do pai', () => {
    const m = mundo({ a: [null, [0, 0]], b: ['a', [100, 0]] }, { a: { g: 90 }, b: { g: 90 } }), p = aplicar(m.b, 200, 0)
    expect(p[0]).toBeCloseTo(-100); expect(p[1]).toBeCloseTo(100)
    expect(vezes(IGUAL, IGUAL)).toEqual(IGUAL)
  })
  it('o peso passa de um osso para o outro sem degrau', () => {
    const m = preparar({ eixo: [[0, 0], [100, 0], [200, 0]], ossos: ['a', 'b'], juntas: [1], folga: [40] })
    expect(pesos([m], 10, 5)).toEqual(['a', 'b', 0]); expect(pesos([m], 100, 5)[2]).toBeCloseTo(0.5); expect(pesos([m], 190, 5)).toEqual(['b', 'b', 0])
    let antes = 0
    for (let x = 60; x <= 140; x++) { const [, , w] = pesos([m], x, 0), v = x > 140 ? 1 : w; expect(v).toBeGreaterThanOrEqual(antes); expect(v - antes).toBeLessThan(0.03); antes = v }
    expect(projetar(m, 50, 30)).toEqual({ dist: 30, onde: 50 })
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

describe('esqueletos', () => {
  const todos = [...BICHOS.map((n) => [n, desenho(n), esqueletos[n]()]), ...Object.keys(frutas).filter((k) => k !== 'massa').map((n) => { const f = frutas[n](); return [n, f.desenho, f.esq] })]
  it('todo nome usado existe: peças, ossos, membros, recortes e cores', () => {
    for (const [n, d, e] of todos) {
      const pecas = new Set(d.pecas.map((p) => p[0])), ossos = Object.keys(e.ossos)
      ossos.forEach((o, i) => { const pai = e.ossos[o][0]; if (pai) expect(ossos.indexOf(pai), `${n}: pai de ${o}`).toBeLessThan(i); expect(pai === null || ossos.includes(pai), `${n}: ${o}`).toBe(true) })
      for (const [k, m] of Object.entries(e.membros ?? {})) { m.ossos.forEach((o) => expect(ossos, `${n}.${k}`).toContain(o)); expect(m.juntas).toHaveLength(m.ossos.length - 1); expect(m.folga).toHaveLength(m.juntas.length) }
      for (const [p, v] of Object.entries(e.pele ?? {})) { expect(pecas, n).toContain(p); (Array.isArray(v) ? v : []).forEach((m) => expect(Object.keys(e.membros), `${n}.${p}`).toContain(m)); if (!Array.isArray(v)) expect(ossos, `${n}.${p}`).toContain(v) }
      for (const [a, b] of Object.entries(e.recortes ?? {})) { expect(pecas, n).toContain(a); expect(pecas, n).toContain(b) }
      for (const p of Object.keys(e.cores ?? {})) expect(pecas, n).toContain(p)
      for (const [, cor] of d.pecas) expect(d.cores[cor], `${n}: cor ${cor}`).toMatch(/^#[0-9A-F]{6}$/i)
      const q = e.quadro(1.3, 0.016, { ...parado, ac: 1 })
      for (const o of Object.keys(q.pose)) expect(ossos, n).toContain(o)
      for (const p of [...Object.keys(q.mods ?? {}), ...Object.keys(q.ondas ?? {})]) expect(pecas, `${n}: ${p}`).toContain(p)
    }
  })
  it('as juntas ficam dentro do osso: os trechos de mistura não se atropelam', () => {
    for (const [n, , e] of todos) for (const [k, m] of Object.entries(e.membros ?? {})) {
      const p = preparar(m)
      p.juntas.forEach((s, i) => { expect(s - p.folga[i], `${n}.${k}`).toBeGreaterThanOrEqual(i ? p.juntas[i - 1] + p.folga[i - 1] - 30 : -60) })
    }
  })
})

describe('personagens', () => {
  // DOM mínimo: basta para desenhar e ler os atributos
  class No {
    constructor(tag) { this.tag = tag; this.at = {}; this.childNodes = [] }
    setAttribute(k, v) { if (/NaN|undefined|Infinity/.test(String(v))) throw new Error(`${this.tag} ${k}="${String(v).slice(0, 80)}"`); this.at[k] = String(v) }
    appendChild(n) { this.childNodes.push(n); return n }
    todos() { return [this, ...this.childNodes.flatMap((n) => n.todos())] }
  }
  let ELENCO, PARES, boneco
  beforeAll(async () => { globalThis.document = { createElementNS: (_, t) => new No(t) }; ({ ELENCO, PARES } = await import('../src/motion/elenco/index.js')); ({ boneco } = await import('../src/motion/elenco/boneco.js')) })

  it('todo personagem do HTML existe, e as seis ilustrações do André estão no site', () => {
    const html = readFileSync('src/sections/hero.html', 'utf8'), nomes = [...html.matchAll(/data-bicho="([a-z]+)"/g)].map((m) => m[1])
    nomes.forEach((n) => expect(ELENCO[n], n).toBeTypeOf('function'))
    expect(Object.values(PARES).flat()).toEqual(nomes)
    BICHOS.forEach((n) => expect(nomes).toContain(n))
    for (const velho of ['sol', 'jupi', 'cacho', 'rover', 'olhudo']) expect(nomes).not.toContain(velho)
  })
  it('sem nenhum quadro (movimento reduzido), o desenho é o original', () => {
    for (const n of BICHOS) {
      const svg = new No('svg'); boneco(svg, desenho(n), esqueletos[n]())
      const pintados = svg.todos().filter((x) => x.tag === 'path' && x.at.fill)
      expect(pintados.map((x) => x.at.d)).toEqual(desenho(n).pecas.map((p) => p[2]))
      expect(pintados.some((x) => x.at.transform)).toBe(false)
    }
  })
  it('com os ângulos em zero, a pele não deforma nada', () => {
    for (const n of BICHOS) {
      const svg = new No('svg'), esq = esqueletos[n](), q = boneco(svg, desenho(n), { ...esq, quadro: () => ({ pose: {} }) }); q(0, 0.016, parado)
      const pintados = svg.todos().filter((x) => x.tag === 'path' && x.at.fill)
      desenho(n).pecas.forEach(([nome, , d], i) => { const a = lerCaminho(d).pts, b = lerCaminho(pintados[i].at.d).pts; a.forEach((v, k) => { if (Math.abs(v - b[k]) > 0.11) throw new Error(`${n}.${nome}`) }) })
    }
  })
  it('desenham 40 s seguidos, com gesto e piscada, sem nenhum número inválido', () => {
    for (const [nome, montar] of Object.entries(ELENCO)) {
      const quadro = montar(new No('svg'))
      for (let t = 0; t < 40; t += 0.05) expect(() => quadro(t, 0.05, { olhar: [Math.sin(t), Math.cos(t)], ac: Math.max(0, Math.sin(t * 0.8)), pisca: () => Math.abs(Math.sin(t * 3)) }), nome).not.toThrow()
    }
  })
  it('ninguém se desmancha: nenhum ponto anda mais que um palmo do desenho', () => {
    for (const n of BICHOS) {
      const svg = new No('svg'), q = boneco(svg, desenho(n), esqueletos[n]()), d = desenho(n)
      for (let t = 0; t < 12; t += 0.35) {
        q(t, 0.05, { olhar: [1, -1], ac: Math.max(0, Math.sin(t)), pisca: () => 1 })
        const pintados = svg.todos().filter((x) => x.tag === 'path' && x.at.fill)
        d.pecas.forEach(([nome, , orig], i) => {
          const m = (pintados[i].at.transform ?? '').match(/-?[\d.e-]+/g)?.map(Number) ?? IGUAL, a = lerCaminho(orig).pts, b = lerCaminho(pintados[i].at.d).pts
          for (let k = 0; k < a.length; k += 2) { const [x, y] = aplicar(m, b[k], b[k + 1]), dist = Math.hypot(x - a[k], y - a[k + 1]); if (dist > 330) throw new Error(`${n}.${nome} andou ${Math.round(dist)} em t=${t}`) }
        })
      }
    }
  })
})
