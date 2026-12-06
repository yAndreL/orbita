/**
 * bichos.js — o Zuzu e o Tito animados como em programa de animação: em vez de girar peças
 * inteiras, cada quadro recalcula o desenho (braço que curva, mão que acena atrasada, antenas
 * e pernas em mola, corpo que amassa e estica, piscadas fora de sincronia, pupilas no mouse).
 * Devolve objetos com play() e pause(), como os outros laços do hero.
 */
import gsap from 'gsap'
import { membro, linha, haste, mola, pontaDe, medir } from './bichos-math.js'

const GRAU = 180 / Math.PI
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const arred = (n) => Math.round(n * 100) / 100

/** Piscadas: devolve a abertura (0 fechado, 1 aberto) de cada olho no tempo t, com atraso entre eles. */
function piscador(atrasos) {
  let proxima = 1 + Math.random() * 2, dupla = false
  return (t) => {
    if (t > proxima + 0.6) { proxima = t + 2 + Math.random() * 3; dupla = Math.random() < 0.3 }
    return atrasos.map((a) => {
      const fase = (i) => { const x = (t - proxima - a - i * 0.28) / 0.17; return x > 0 && x < 1 ? Math.sin(Math.PI * x) : 0 }
      return Math.max(0.08, 1 - Math.max(fase(0), dupla ? fase(1) : 0))
    })
  }
}

function montarZuzu(olhar) {
  const svg = $('.arte--zuzu .zuzu')
  if (!svg) return null
  const todo = $('.zuzu__todo', svg), sombra = $('.zuzu__sombra', svg)
  const hastes = $$('.zuzu__haste', svg), bolinhas = $$('.zuzu__bolinha', svg)
  const braco = $('.zuzu__braco', svg), palma = $('.zuzu__palma', svg), boca = $('.zuzu__boca', svg)
  const olhos = $$('.zuzu__olho', svg).map((g) => ({ g, c: g.dataset.centro.split(' ').map(Number), pupila: $('.zuzu__pupila', g) }))
  const antenas = [
    { base: [150, 40], c1: [140, 10], c2: [128, -14], ponta: [112, -34], bola: [108, -40] },
    { base: [196, 40], c1: [204, 8], c2: [220, -14], ponta: [240, -26], bola: [246, -30] },
  ].map((a) => ({ ...a, x: { x: 0, v: 0 }, y: { x: 0, v: 0 } }))
  const ombro = [251, 189], { ang: ang0, len } = medir(ombro, [304, 113])
  const p = { aceno: 0 }
  const pisca = piscador([0, 0.035, 0.07])
  const pupila = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 } }
  let inclinaAntes = 0

  const aceno = gsap.timeline({ repeat: -1, repeatDelay: 2.4, paused: true, delay: 0.8 })
    .to(p, { aceno: 1, duration: 0.45, ease: 'back.out(1.6)' })
    .to(p, { aceno: 0, duration: 0.6, ease: 'power2.inOut' }, '+=1.6')

  function quadro(t, dt) {
    const w = (2 * Math.PI) / 2.6, u = Math.sin(w * t)
    // corpo: sobe e desce; embaixo amassa, em cima estica; inclina como gelatina (mais ao acenar)
    const y = -7 * u, vy = -7 * w * Math.cos(w * t)
    const sy = 1 + 0.028 * u, sx = 1 - 0.6 * (sy - 1)
    const inclina = 2.4 * Math.sin(w * 0.5 * t + 0.8) - p.aceno * 3
    const vInclina = (inclina - inclinaAntes) / Math.max(dt, 1e-3); inclinaAntes = inclina
    todo.setAttribute('transform', `translate(0 ${arred(y)}) translate(160 344) skewX(${arred(inclina)}) scale(${arred(sx)} ${arred(sy)}) translate(-160 -344)`)
    sombra.setAttribute('rx', arred(96 * (1 - 0.06 * u)))
    sombra.setAttribute('opacity', arred(0.12 * (1 - 0.25 * u)))

    // antenas: molas que ficam para trás do movimento do corpo e tremem ao acenar
    antenas.forEach((a, i) => {
      const alvoX = vInclina * 1.1 + 4 * Math.sin(t * 2.1 + i * 1.7) + p.aceno * 3 * Math.sin(t * 9 + i)
      const alvoY = -vy * 0.12
      a.x = mola(a.x, alvoX, dt, 70, 6); a.y = mola(a.y, alvoY, dt, 70, 6)
      const d = [a.x.x, a.y.x]
      hastes[i].setAttribute('d', haste(a.base, a.c1, a.c2, a.ponta, d))
      bolinhas[i].setAttribute('cx', arred(a.bola[0] + d[0] * 1.05))
      bolinhas[i].setAttribute('cy', arred(a.bola[1] + d[1] * 1.05))
    })

    // braço e mão: o braço sobe e oscila, a mão acompanha atrasada, o antebraço curva
    const w2 = 2 * Math.PI * 1.9, ac = p.aceno
    const ang = ang0 - ac * 0.25 + ac * 0.3 * Math.sin(w2 * t) + 0.04 * Math.sin(t * 1.3)
    const curva = 0.02 + ac * 0.12 * Math.sin(w2 * t - 0.5)
    const comp = len * (1 + 0.04 * ac)
    braco.setAttribute('d', membro(ombro, ang, comp, curva, 24, 21))
    const ponta = pontaDe(ombro, ang, comp)
    const mao = ang - Math.atan(3 * curva) + ac * 0.45 * Math.sin(w2 * t - 1.1) + 0.06 * Math.sin(t * 1.3 - 0.8)
    palma.setAttribute('transform', `translate(${arred(ponta[0])} ${arred(ponta[1])}) rotate(${arred((mao - ang0) * GRAU)}) translate(-304 -113)`)
    boca.setAttribute('transform', `translate(167 152) scale(1 ${arred(1 + 0.3 * ac)}) translate(-167 -152)`)

    // olhos: piscam fora de sincronia; pupilas seguem o mouse (ou olham em volta)
    const abre = pisca(t)
    const alvo = olhar(svg, t)
    Object.assign(pupila, { x: mola(pupila.x, alvo[0] * 4.5, dt, 60, 10), y: mola(pupila.y, alvo[1] * 4.5, dt, 60, 10) })
    olhos.forEach((o, i) => {
      o.g.setAttribute('transform', `translate(${o.c[0]} ${o.c[1]}) scale(1 ${arred(abre[i])}) translate(${-o.c[0]} ${-o.c[1]})`)
      o.pupila.setAttribute('transform', `translate(${arred(pupila.x.x)} ${arred(pupila.y.x)})`)
    })
  }
  return { quadro, extras: [aceno] }
}

function montarTito() {
  const svg = $('.arte--tito .tito')
  if (!svg) return null
  const todo = $('.tito__todo', svg)
  const linhaBraco = $('.tito__braco-linha', svg), luva = $('.tito__luva', svg)
  const pernas = $$('.tito__perna', svg), botas = $$('.tito__bota', svg)
  const olhos = $$('.tito__olho', svg), estrela = $('.tito__estrela', svg), brilho = $('.tito__brilho', svg)
  const ombro = [104, 176], { ang: ang0, len } = medir(ombro, [64, 112])
  const membros = [[[128, 250], [108, 304]], [[172, 250], [192, 304]]].map(([o, pt]) => ({ o, pt, ...medir(o, pt), s: { x: 0, v: 0 } }))
  const p = { aceno: 0 }
  const pisca = piscador([0, 0.02])
  let girAntes = 0

  const aceno = gsap.timeline({ repeat: -1, repeatDelay: 2.8, paused: true, delay: 2 })
    .to(p, { aceno: 1, duration: 0.4, ease: 'back.out(1.7)' })
    .to(p, { aceno: 0, duration: 0.55, ease: 'power2.inOut' }, '+=1.4')

  function quadro(t, dt) {
    // flutua: sobe e desce e gira de leve em volta do corpo
    const w = (2 * Math.PI) / 2.8
    const y = -12 * Math.sin(w * t), vy = -12 * w * Math.cos(w * t)
    const gira = 4 * Math.sin(w * 0.8 * t + 1)
    const vGira = (gira - girAntes) / Math.max(dt, 1e-3); girAntes = gira
    todo.setAttribute('transform', `translate(0 ${arred(y)}) rotate(${arred(gira)} 150 190)`)

    // braço: sobe e balança, o cotovelo dobra atrasado; a luva vai na ponta
    const w2 = 2 * Math.PI * 1.8, ac = p.aceno
    const ang = ang0 + ac * 0.2 + ac * 0.3 * Math.sin(w2 * t) + 0.05 * Math.sin(t * 1.4)
    const curva = -0.06 - ac * 0.16 * Math.sin(w2 * t - 0.8)
    linhaBraco.setAttribute('d', linha(ombro, ang, len, curva))
    const fim = ang + Math.atan(3 * curva)
    const ponta = pontaDe(ombro, ang, len)
    luva.setAttribute('cx', arred(ponta[0] + Math.cos(fim) * 10))
    luva.setAttribute('cy', arred(ponta[1] + Math.sin(fim) * 10))

    // pernas: molas que ficam para trás da subida e do giro; as botas acompanham a ponta
    membros.forEach((m, i) => {
      // balanço pequeno: as pernas pendem e só acompanham o corpo com um leve atraso
      const alvo = vGira * 0.005 + vy * 0.0012 + 0.035 * Math.sin(t * 1.6 + i * 1.3)
      m.s = mola(m.s, alvo, dt, 50, 5)
      const a = m.ang + m.s.x
      pernas[i].setAttribute('d', linha(m.o, a, m.len, (i ? -0.06 : 0.06) + m.s.x * 0.5)) // joelho levemente dobrado para fora
      const pt = pontaDe(m.o, a, m.len)
      botas[i].setAttribute('transform', `translate(${arred(pt[0])} ${arred(pt[1])}) rotate(${arred(m.s.x * GRAU)}) translate(${-m.pt[0]} ${-m.pt[1]})`)
    })

    const abre = pisca(t)
    olhos.forEach((o, i) => o.setAttribute('ry', arred(8.5 * abre[i])))
    const cintila = Math.pow(Math.max(0, Math.sin(t * 2.6)), 6)
    estrela.setAttribute('transform', `rotate(${arred(t * 25)} 163 5) translate(163 5) scale(${arred(1 + 0.35 * cintila)}) translate(-163 -5)`)
    const passa = ((t * 0.35) % 1) * 1.6 - 0.3 // o brilho atravessa o visor de vez em quando
    brilho.setAttribute('transform', `translate(${arred(passa > 0 && passa < 1 ? passa * 34 : 0)} ${arred(passa > 0 && passa < 1 ? passa * 10 : 0)})`)
    brilho.setAttribute('opacity', passa > 0 && passa < 1 ? arred(0.8 * Math.sin(Math.PI * passa) + 0.2) : 0.8)
  }
  return { quadro, extras: [aceno] }
}

/** Liga os dois bichos. Com o mouse, as pupilas do Zuzu seguem o ponteiro; no toque, olham em volta. */
export function montarBichos() {
  const ponteiro = { x: null, y: null }
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => { ponteiro.x = e.clientX; ponteiro.y = e.clientY })
  }
  let vaguear = [0, 0], troca = 0
  const olhar = (svg, t) => {
    if (ponteiro.x != null) {
      const r = svg.getBoundingClientRect()
      const dx = ponteiro.x - (r.left + r.width * 0.45), dy = ponteiro.y - (r.top + r.height * 0.4)
      const d = Math.hypot(dx, dy) || 1
      return [dx / d * Math.min(1, d / 200), dy / d * Math.min(1, d / 200)]
    }
    if (t > troca) { troca = t + 1.2 + Math.random() * 2; vaguear = [Math.random() * 2 - 1, Math.random() * 1.4 - 0.7] }
    return vaguear
  }
  const bichos = [montarZuzu(olhar), montarTito()].filter(Boolean)
  let ligado = false, antes = 0
  const passo = (t) => {
    const dt = Math.min(0.05, Math.max(0.001, t - antes)); antes = t
    if (ligado) bichos.forEach((b) => b.quadro(t, dt))
  }
  gsap.ticker.add(passo)
  const extras = bichos.flatMap((b) => b.extras)
  return [{ play: () => { ligado = true; extras.forEach((e) => e.play()) }, pause: () => { ligado = false; extras.forEach((e) => e.pause()) } }]
}
