/**
 * hero.js — o hero preso conta uma história com a rolagem (uma linha do tempo do GSAP presa ao
 * scroll): as ilustrações saem voando, o fundo sobe com a borda curva, a pergunta aparece, a lata
 * abre, os cartões atravessam a tela, a frase em arco passa e a lata afunda. O progresso de cada
 * etapa vai para `historia`, que lata.js usa para posicionar a lata.
 * Também anima as ilustrações em laço (piscar, acenar, balançar) enquanto o hero está no topo.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { posicaoCartao } from './cartoes-math.js'
import { espacoCartoes } from './lata-math.js'
import { digitar } from './digitar.js'
import { montarBichos } from './bichos.js'

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

function lacos() {
  const t = []
  const laco = (alvo, vars) => { const tw = gsap.to(alvo, { repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true, ...vars }); t.push(tw); return tw }

  // Zuzu e Tito: esqueletos que deformam o desenho a cada quadro (bichos.js)
  t.push(...montarBichos())

  // flores balançam no caule (cada uma no seu tempo) e a cabeça balança um pouco mais
  $$('.arte--flor').forEach((f, i) => {
    laco($('.flor', f), { rotation: i % 2 ? -6 : 6, duration: 2 + i * 0.5, startAt: { rotation: i % 2 ? 4 : -4 } })
    laco($('.flor__cabeca', f), { rotation: i % 2 ? 9 : -9, duration: 1.4 + i * 0.3 })
  })

  // fruta do sabor balança na estrela que gira devagar
  laco('.fruta__item', { rotation: 9, duration: 1.3, startAt: { rotation: -7 } })
  t.push(gsap.to('.fruta__estouro', { rotation: 360, duration: 24, ease: 'none', repeat: -1, paused: true }))

  // planeta boia na frente do sol; escotilha com estrelas passando
  laco('.planetinha__corpo', { y: -12, duration: 2.8 })
  t.push(gsap.to('.planetinha__sol', { rotation: -360, duration: 30, ease: 'none', repeat: -1, paused: true }))
  t.push(gsap.fromTo('.escotilha__ceu', { y: 0 }, { y: -300, duration: 14, ease: 'none', repeat: -1, paused: true }))
  return t
}

export function montarHero({ reduzido, varrer = () => {} }) {
  const hero = $('.hero')
  const historia = { progresso: 0, desce: 0, tampa: 0, cartoes: 0, afunda: 0, ativo: true }
  const gatilhos = []

  const animacoes = reduzido ? [] : lacos()
  let tocando = false
  const tocar = (sim) => { if (sim !== tocando) { tocando = sim; animacoes.forEach((a) => (sim ? a.play() : a.pause())) } }

  const listaCartoes = $$('.cartao')
  const posicionarCartoes = () => listaCartoes.forEach((el, i) => gsap.set(el, { x: posicaoCartao(i, historia.cartoes, listaCartoes.length) * innerWidth * espacoCartoes(innerWidth) }))
  posicionarCartoes()
  const pergunta = $('.hero__pergunta h2')
  const arco = $('.hero__arco')
  // 1 unidade = 1 tela de rolagem. As 3 primeiras telas seguem a abertura da MANA (números do código deles).
  const limpeza = { cobre: 0, descobre: 0 }
  const tl = gsap.timeline({ defaults: { ease: 'none' } })
  tl.to('.hero__metade--esq', { xPercent: -50, yPercent: -80, rotation: -20, duration: 3 }, 0)
    .to('.hero__metade--dir', { xPercent: 50, yPercent: -80, rotation: 20, duration: 3 }, 0)
    .to(historia, { desce: 1, duration: 3 }, 0) // o easing (power1.inOut) é aplicado em lata.js
    .to('.hero__controles', { opacity: 0, y: 60, duration: 0.25, ease: 'power4.in' }, 0.9)
    .to('.hero__fundo', { yPercent: -118, duration: 0.8 }, 2.2)
    .fromTo('.hero__pergunta', { opacity: 0, y: () => innerHeight * 0.55 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 2.4)
    .call(() => digitar(pergunta), null, 2.5)
    .to(historia, { tampa: 1, duration: 0.45, ease: 'elastic.out(1, 0.75)' }, 3.3)
    .to('.hero__pergunta', { rotation: -9, xPercent: -70, opacity: 0, duration: 1.1, ease: 'power2.in' }, 4.0)
    .to(historia, { cartoes: 1, duration: 4.4, onUpdate: posicionarCartoes }, 4.0)
    .fromTo(arco, { x: () => innerWidth * 1.05 }, { x: () => -arco.getBoundingClientRect().width * 0.95, duration: 2.4 }, 7.6)
    .to(historia, { afunda: 1, duration: 1.2, ease: 'power1.in' }, 9.2)
    // depois da frase em arco, o foguete cruza e o rastro cobre a tela (como as bolhas da MANA);
    // ele se desfaz quando a seção seguinte entra (gatilho abaixo)
    .to(limpeza, { cobre: 1, duration: 1.0, onUpdate: () => varrer(limpeza.cobre + limpeza.descobre) }, 9.6)

  gatilhos.push(ScrollTrigger.create({
    trigger: hero, start: 'top top', end: 'bottom bottom',
    animation: tl, scrub: reduzido ? true : 0.6, invalidateOnRefresh: true,
    onUpdate: (st) => { historia.progresso = st.progress; tocar(st.progress < 0.28) },
    onToggle: (st) => { historia.ativo = st.isActive || st.progress < 1 },
  }))
  tocar(true)
  gatilhos.push(ScrollTrigger.create({
    trigger: '.janelas', start: 'top bottom', end: 'top 25%', scrub: true,
    onUpdate: (st) => { limpeza.descobre = st.progress; varrer(limpeza.cobre + limpeza.descobre) },
  }))

  // entrada depois do carregamento, como a MANA: as metades chegam de fora girando e caem no lugar com mola
  const alvosEntrada = ['.hero__fundo', '.hero__entra', '.hero__controles']
  function esconder() {
    gsap.set('.hero__fundo', { yPercent: -100 })
    gsap.set('.hero__metade--esq .hero__entra', { xPercent: -100, rotation: -40 })
    gsap.set('.hero__metade--dir .hero__entra', { xPercent: 100, rotation: 40 })
    gsap.set('.hero__controles', { opacity: 0, y: 30 })
  }
  function entrada() {
    return gsap.timeline()
      .to('.hero__fundo', { yPercent: 0, duration: 0.9, ease: 'power3.out' })
      .to('.hero__metade--esq .hero__entra', { xPercent: 0, rotation: 0, duration: 1.2, ease: 'elastic.out(0.8, 0.75)' }, 0.8)
      .to('.hero__metade--dir .hero__entra', { xPercent: 0, rotation: 0, duration: 1.2, ease: 'elastic.out(0.8, 0.75)' }, 0.9)
      .to('.hero__controles', { opacity: 1, y: 0, duration: 0.6, ease: 'elastic.out(1.1, 0.75)' }, 1.1)
      .add(() => gsap.set(alvosEntrada, { clearProps: 'opacity,transform' }))
  }

  /** Troca a fruta e o texto da pílula quando o sabor muda. */
  const frutas = $$('.fruta__item')
  const pilula = $('.hero__pilula span')
  let frutaAtual = 0
  frutas[0].classList.add('ativa')
  // roda de painéis (MANA): o painel atual sai girando em volta de um centro 3 telas abaixo e uma
  // cópia com a fruta nova entra a 45° pelo outro lado; antecipa 15° (power2.in 0,4 s) e completa
  // com mola (elastic.out(0.34, 0.26) 1,2 s). No fim a cópia some e o painel original volta ao lugar.
  const roda = $('.hero__arte'), painel = $('.hero__painel')
  let giro = null
  if (location.search.includes('depurar')) Object.defineProperty(window, '__giro', { get: () => giro, configurable: true }) // só para inspecionar
  function girarRoda(i, dir) {
    giro?.progress(1)
    // a cópia é uma foto do painel no instante do clique: ela é quem sai girando. O painel de verdade
    // (com os personagens animados) já ganha a fruta nova e entra pelo outro lado; no fim não há troca,
    // então nada pisca.
    const saindo = painel.cloneNode(true)
    saindo.classList.add('hero__painel--copia')
    roda.insertBefore(saindo, painel)
    trocarFruta(i, true)
    gsap.set(painel, { rotation: 45 * dir })
    giro = gsap.timeline({ onComplete: () => { gsap.set([roda, painel], { rotation: 0 }); saindo.remove(); giro = null } })
      .to(roda, { rotation: -15 * dir, duration: 0.4, ease: 'power2.in' })
      .to(roda, { rotation: -45 * dir, duration: 1.2, ease: 'elastic.out(0.34, 0.26)' })
  }
  function trocarFruta(i, seco) {
    if (i === frutaAtual) return
    const sai = frutas[frutaAtual], entra = frutas[i]
    frutaAtual = i
    if (seco || reduzido) { sai.classList.remove('ativa'); entra.classList.add('ativa'); gsap.set([sai, entra], { clearProps: 'scale' }); return }
    gsap.to(sai, { scale: 0, duration: 0.22, ease: 'power2.in', onComplete: () => { sai.classList.remove('ativa'); gsap.set(sai, { scale: 1 }) } })
    entra.classList.add('ativa')
    gsap.fromTo(entra, { scale: 0 }, { scale: 1, duration: 0.5, delay: 0.15, ease: 'back.out(2.2)' })
  }
  function trocarSabor(i, nome, dir = 1) {
    if (i === frutaAtual) return
    // no topo do hero, a roda gira; mais abaixo (painel já saindo) só a fruta troca
    if (!reduzido && historia.progresso < 0.12) girarRoda(i, dir)
    else trocarFruta(i)
    if (reduzido) { pilula.textContent = nome; return }
    gsap.timeline()
      .to(pilula, { yPercent: -120, opacity: 0, duration: 0.16, ease: 'power2.in' })
      .add(() => { pilula.textContent = nome })
      .fromTo(pilula, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.26, ease: 'power3.out' })
  }

  return { historia, gatilhos, esconder, entrada, trocarSabor }
}
