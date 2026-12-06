/**
 * bichos.js — o Zuzu e o Tito animados como em programa de animação: em vez de girar peças
 * inteiras, cada quadro recalcula o desenho (braço que curva, mão que acena atrasada, antenas
 * e pernas em mola, corpo que amassa e estica, piscadas fora de sincronia, pupilas no mouse).
 * Devolve objetos com play() e pause(), como os outros laços do hero.
 */
import gsap from 'gsap'
import { membro, linha, haste, mola, pontaDe, medir, naOrbita } from './bichos-math.js'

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
    const w = (2 * Math.PI) / 4.2, u = Math.sin(w * t) // volta de 4,2 s (Lottie da MANA: 4 a 6,3 s)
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
    const w2 = 2 * Math.PI * 1.2, ac = p.aceno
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
  return { quadro, extras: [aceno], raiz: svg }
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
    const w = (2 * Math.PI) / 4.6
    const y = -12 * Math.sin(w * t), vy = -12 * w * Math.cos(w * t)
    const gira = 4 * Math.sin(w * 0.8 * t + 1)
    const vGira = (gira - girAntes) / Math.max(dt, 1e-3); girAntes = gira
    todo.setAttribute('transform', `translate(0 ${arred(y)}) rotate(${arred(gira)} 150 190)`)

    // braço: sobe e balança, o cotovelo dobra atrasado; a luva vai na ponta
    const w2 = 2 * Math.PI * 1.15, ac = p.aceno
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
  return { quadro, extras: [aceno], raiz: svg }
}


const num = (el, nome) => (el.dataset[nome] || '').split(' ').map(Number)

/**
 * Personagem genérico: lê as marcas do SVG (data-* e classes b-*) e anima com o ritmo da MANA.
 * b-todo corpo · b-braco + b-mao aceno · b-olho/b-pupila · b-boca · b-mola-g mola · b-gira giro
 * contínuo · b-balanca balanço com atraso (data-fase) · b-brilho estrela · b-orbita satélites.
 */
function montarGenerico(svg, olhar) {
  const volta = +svg.dataset.volta || 4.6, flutua = svg.dataset.flutua === '1'
  const [px, py] = num(svg, 'pes')
  const todo = svg.querySelector('.b-todo'), sombra = svg.querySelector('.b-sombra')
  const bracos = [...svg.querySelectorAll('.b-braco')].map((el) => {
    const ombro = num(el, 'ombro'), ponta = num(el, 'ponta'), [w0, w1] = num(el, 'larg')
    return { el, mao: el.nextElementSibling, ombro, ponta, w0, w1, giro: ((+el.dataset.giro || 10) * Math.PI) / 180, ...medir(ombro, ponta) }
  })
  const olhos = [...svg.querySelectorAll('.b-olho')].map((g) => ({ g, c: num(g, 'centro'), pupila: g.querySelector('.b-pupila') }))
  const bocas = [...svg.querySelectorAll('.b-boca')].map((g) => ({ g, c: num(g, 'centro') }))
  const molas = [...svg.querySelectorAll('.b-mola-g')].map((g, i) => {
    const el = g.querySelector('.b-mola')
    return { el, ponta: g.querySelector('.b-mola-ponta'), base: num(el, 'base'), c1: num(el, 'c1'), c2: num(el, 'c2'), p: num(el, 'ponta'), i, x: { x: 0, v: 0 }, y: { x: 0, v: 0 } }
  })
  const giros = [...svg.querySelectorAll('.b-gira')].map((g) => ({ g, c: num(g, 'centro'), vel: +g.dataset.vel || 6 }))
  const balancos = [...svg.querySelectorAll('.b-balanca')].map((g) => ({ g, c: num(g, 'centro'), giro: +g.dataset.giro || 6, volta: +g.dataset.volta || volta, fase: +g.dataset.fase || 0 }))
  const brilhos = [...svg.querySelectorAll('.b-brilho')].map((g) => ({ g, c: num(g, 'centro'), fase: +g.dataset.fase || 0 }))
  const orbitas = [...svg.querySelectorAll('.b-orbita')].map((g) => ({ g, tras: svg.querySelector('.b-orbita-tras'), c: num(g, 'centro'), rx: +g.dataset.rx, ry: +g.dataset.ry, incl: +g.dataset.incl || 0, volta: +g.dataset.volta || 6, sats: [...g.querySelectorAll('.b-satelite')] }))
  const pisca = piscador(olhos.map((_, i) => i * 0.035))
  const pupila = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 } }
  const p = { aceno: 0 }
  let inclinaAntes = 0
  const aceno = gsap.timeline({ repeat: -1, repeatDelay: 2.6 + Math.random() * 1.6, paused: true, delay: 0.6 + Math.random() * 1.5 })
    .to(p, { aceno: 1, duration: 0.5, ease: 'back.out(1.5)' })
    .to(p, { aceno: 0, duration: 0.7, ease: 'power2.inOut' }, '+=1.8')

  function quadro(t, dt) {
    const w = (2 * Math.PI) / volta, u = Math.sin(w * t), ac = p.aceno
    const y = (flutua ? -12 : -6) * u, vy = (flutua ? -12 : -6) * w * Math.cos(w * t)
    const sy = flutua ? 1 : 1 + 0.022 * u, sx = flutua ? 1 : 1 - 0.6 * (sy - 1)
    const inclina = (flutua ? 0 : 2 * Math.sin(w * 0.5 * t + 0.8)) - ac * 2
    const gira = flutua ? 3.5 * Math.sin(w * 0.8 * t + 1) : 0
    const vInclina = (inclina + gira - inclinaAntes) / Math.max(dt, 1e-3); inclinaAntes = inclina + gira
    todo.setAttribute('transform', `translate(0 ${arred(y)}) rotate(${arred(gira)} ${px} ${py - 170}) translate(${px} ${py}) skewX(${arred(inclina)}) scale(${arred(sx)} ${arred(sy)}) translate(${-px} ${-py})`)
    if (sombra) { sombra.setAttribute('rx', arred((+sombra.getAttribute('data-rx0') || (sombra.dataset.rx0 = sombra.getAttribute('rx'))) * (1 - 0.06 * u))) }

    // braço que acena: sobe, oscila ~1 vez por segundo; a mão vem atrasada (sobreposição)
    const wa = 2 * Math.PI * 1.1
    bracos.forEach((b) => {
      const lado = b.ponta[0] < b.ombro[0] ? -1 : 1
      const ang = b.ang - lado * ac * 0.32 + ac * b.giro * 1.6 * Math.sin(wa * t) + 0.03 * Math.sin(w * t)
      const curva = lado * (0.02 + ac * 0.1 * Math.sin(wa * t - 0.5))
      b.el.setAttribute('d', membro(b.ombro, ang, b.len * (1 + 0.04 * ac), curva, b.w0, b.w1))
      const pt = pontaDe(b.ombro, ang, b.len * (1 + 0.04 * ac))
      const mao = ang - Math.atan(3 * curva) + ac * b.giro * 2.2 * Math.sin(wa * t - 1.1) + 0.05 * Math.sin(w * t - 0.8)
      b.mao?.setAttribute('transform', `translate(${arred(pt[0])} ${arred(pt[1])}) rotate(${arred((mao - b.ang) * GRAU)}) translate(${-b.ponta[0]} ${-b.ponta[1]})`)
    })
    bocas.forEach((b) => b.g.setAttribute('transform', `translate(${b.c[0]} ${b.c[1]}) scale(1 ${arred(1 + 0.25 * ac)}) translate(${-b.c[0]} ${-b.c[1]})`))

    // molas: ficam para trás do movimento do corpo e tremem um pouco no aceno
    molas.forEach((m) => {
      m.x = mola(m.x, vInclina * 1.1 + 3 * Math.sin(t * 1.7 + m.i * 1.9) + ac * 2.5 * Math.sin(t * 8 + m.i), dt, 60, 6)
      m.y = mola(m.y, -vy * 0.12, dt, 60, 6)
      const d = [m.x.x, m.y.x]
      m.el.setAttribute('d', haste(m.base, m.c1, m.c2, m.p, d))
      m.ponta?.setAttribute('transform', `translate(${arred(d[0] * 1.05)} ${arred(d[1] * 1.05)})`)
    })
    giros.forEach((g) => g.g.setAttribute('transform', `rotate(${arred((t * g.vel) % 360)} ${g.c[0]} ${g.c[1]})`))
    // balanços com fase: cada parte atrasada em relação à anterior (giros de 5° a 12°, como a MANA)
    balancos.forEach((b) => g2(b.g, `rotate(${arred(b.giro * Math.sin((2 * Math.PI * t) / b.volta - b.fase))} ${b.c[0]} ${b.c[1]})`))
    brilhos.forEach((b) => {
      const k = Math.pow(Math.max(0, Math.sin(t * 1.9 + b.fase)), 6)
      g2(b.g, `translate(${b.c[0]} ${b.c[1]}) scale(${arred(0.8 + 0.4 * k)}) rotate(${arred(k * 20)}) translate(${-b.c[0]} ${-b.c[1]})`)
    })
    orbitas.forEach((o) => o.sats.forEach((s, i) => {
      const q = naOrbita(o.c, o.rx, o.ry, o.incl, (2 * Math.PI * t) / o.volta + i * Math.PI * 0.9)
      const alvo = q.frente >= 0 ? o.g : o.tras
      if (alvo && s.parentNode !== alvo) alvo.appendChild(s)
      s.setAttribute('transform', `translate(${arred(q.x)} ${arred(q.y)}) scale(${arred(0.85 + 0.15 * q.frente)})`)
    }))

    const abre = pisca(t)
    const alvo = olhar(svg, t)
    pupila.x = mola(pupila.x, alvo[0] * 4.5, dt, 60, 10); pupila.y = mola(pupila.y, alvo[1] * 4.5, dt, 60, 10)
    olhos.forEach((o, i) => {
      o.g.setAttribute('transform', `translate(${o.c[0]} ${o.c[1]}) scale(1 ${arred(abre[i])}) translate(${-o.c[0]} ${-o.c[1]})`)
      o.pupila?.setAttribute('transform', `translate(${arred(pupila.x.x)} ${arred(pupila.y.x)})`)
    })
  }
  return { quadro, extras: [aceno], svg }
}
const g2 = (el, tr) => el.setAttribute('transform', tr)

/** Liga os bichos. Com o mouse, as pupilas do Zuzu seguem o ponteiro; no toque, olham em volta. */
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
  const genericos = [...document.querySelectorAll('svg.bicho')].map((svg) => montarGenerico(svg, olhar))
  const bichos = [montarZuzu(olhar), montarTito(), ...genericos].filter(Boolean)
  // só anima quem está no painel visível (o do sabor atual e o que entra na troca)
  const visivel = (b) => { const svg = b.svg || b.raiz; const pai = svg?.closest('.hero__painel'); return !pai || pai.classList.contains('visivel') }
  let ligado = false, antes = 0
  const passo = (t) => {
    const dt = Math.min(0.05, Math.max(0.001, t - antes)); antes = t
    if (ligado) bichos.forEach((b) => { if (visivel(b)) b.quadro(t, dt) })
  }
  gsap.ticker.add(passo)
  const extras = bichos.flatMap((b) => b.extras)
  return [{ play: () => { ligado = true; extras.forEach((e) => e.play()) }, pause: () => { ligado = false; extras.forEach((e) => e.pause()) } }]
}
