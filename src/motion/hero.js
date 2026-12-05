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

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

function lacos() {
  const t = []
  const laco = (alvo, vars) => { const tw = gsap.to(alvo, { repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true, ...vars }); t.push(tw); return tw }

  // Zuzu: pisca, mexe a antena e acena de tempos em tempos
  t.push(gsap.timeline({ repeat: -1, repeatDelay: 2.4, paused: true })
    .to('.zuzu__olhos', { scaleY: 0.08, duration: 0.07, ease: 'power1.in' })
    .to('.zuzu__olhos', { scaleY: 1, duration: 0.1, ease: 'power1.out' })
    .to('.zuzu__olhos', { scaleY: 0.08, duration: 0.07, ease: 'power1.in' }, '+=0.15')
    .to('.zuzu__olhos', { scaleY: 1, duration: 0.1, ease: 'power1.out' }))
  laco('.zuzu__antena', { rotation: 14, duration: 0.9, startAt: { rotation: -10 } })
  t.push(gsap.timeline({ repeat: -1, repeatDelay: 1.2, paused: true })
    .to('.zuzu__mao', { rotation: -22, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 5 }))
  laco('.arte--zuzu .zuzu', { y: -10, duration: 2.6 })

  // flores balançam no caule (cada uma no seu tempo) e a cabeça balança um pouco mais
  $$('.arte--flor').forEach((f, i) => {
    laco($('.flor', f), { rotation: i % 2 ? -6 : 6, duration: 2 + i * 0.5, startAt: { rotation: i % 2 ? 4 : -4 } })
    laco($('.flor__cabeca', f), { rotation: i % 2 ? 9 : -9, duration: 1.4 + i * 0.3 })
  })

  // fruta do sabor balança na estrela que gira devagar
  laco('.fruta__item', { rotation: 9, duration: 1.3, startAt: { rotation: -7 } })
  t.push(gsap.to('.fruta__estouro', { rotation: 360, duration: 24, ease: 'none', repeat: -1, paused: true }))

  // planeta boia na frente do sol; escotilha com estrelas passando; Tito flutua e acena
  laco('.planetinha__corpo', { y: -12, duration: 2.8 })
  t.push(gsap.to('.planetinha__sol', { rotation: -360, duration: 30, ease: 'none', repeat: -1, paused: true }))
  t.push(gsap.fromTo('.escotilha__ceu', { y: 0 }, { y: -300, duration: 14, ease: 'none', repeat: -1, paused: true }))
  laco('.arte--tito .tito', { y: -14, rotation: 4, duration: 2.3, transformOrigin: '50% 50%' })
  t.push(gsap.timeline({ repeat: -1, repeatDelay: 2.2, paused: true })
    .to('.arte--tito .tito__braco', { rotation: -18, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 5 }))
  return t
}

export function montarHero({ reduzido }) {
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
  const tl = gsap.timeline({ defaults: { ease: 'none' } })
  $$('.arte').forEach((el) => {
    const [dx, dy, rot] = el.dataset.sai.split(',').map(Number)
    tl.to(el, { x: () => dx * innerWidth * 0.55, y: () => dy * innerHeight * 0.6, rotation: rot, ease: 'power2.in', duration: 1.2 }, 0)
  })
  tl.to('.hero__controles', { opacity: 0, y: 40, duration: 0.5 }, 0.05)
    .to('.hero__fundo', { yPercent: -118, duration: 1.5, ease: 'power2.inOut' }, 0.6)
    .to(historia, { desce: 1, duration: 1.6 }, 0.6)
    .fromTo('.hero__pergunta', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 1.8)
    .call(() => digitar(pergunta), null, 1.85)
    .to(historia, { tampa: 1, duration: 0.6, ease: 'power2.out' }, 2.4)
    .to('.hero__pergunta', { rotation: -9, xPercent: -70, opacity: 0, duration: 1.1, ease: 'power2.in' }, 3.4)
    .to(historia, { cartoes: 1, duration: 4.6, onUpdate: posicionarCartoes }, 3.4)
    .fromTo(arco, { x: () => innerWidth * 1.05 }, { x: () => -arco.getBoundingClientRect().width * 0.95, duration: 2.8 }, 7.0)
    .to(historia, { afunda: 1, duration: 1.4, ease: 'power1.in' }, 8.6)
    .to({}, { duration: 0.2 }, 9.8)

  gatilhos.push(ScrollTrigger.create({
    trigger: hero, start: 'top top', end: 'bottom bottom',
    animation: tl, scrub: reduzido ? true : 0.6, invalidateOnRefresh: true,
    onUpdate: (st) => { historia.progresso = st.progress; tocar(st.progress < 0.22) },
    onToggle: (st) => { historia.ativo = st.isActive || st.progress < 1 },
  }))
  tocar(true)

  const alvosEntrada = ['.hero__fundo', '.arte', '.hero__controles']
  function esconder() {
    gsap.set('.hero__fundo', { yPercent: -100 })
    gsap.set('.arte', { opacity: 0, scale: 0.6 })
    gsap.set('.hero__controles', { opacity: 0, y: 30 })
  }
  function entrada() {
    return gsap.timeline()
      .to('.hero__fundo', { yPercent: 0, duration: 0.9, ease: 'power3.out' })
      .to('.arte', { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)', stagger: { each: 0.06, from: 'random' } }, 0.35)
      .to('.hero__controles', { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.7)
      .add(() => gsap.set(alvosEntrada, { clearProps: 'opacity,scale' }))
  }

  /** Troca a fruta e o texto da pílula quando o sabor muda. */
  const frutas = $$('.fruta__item')
  const pilula = $('.hero__pilula span')
  let frutaAtual = 0
  frutas[0].classList.add('ativa')
  function trocarSabor(i, nome) {
    if (i === frutaAtual) return
    const sai = frutas[frutaAtual], entra = frutas[i]
    frutaAtual = i
    if (reduzido) { sai.classList.remove('ativa'); entra.classList.add('ativa'); pilula.textContent = nome; return }
    gsap.to(sai, { scale: 0, duration: 0.22, ease: 'power2.in', onComplete: () => { sai.classList.remove('ativa'); gsap.set(sai, { scale: 1 }) } })
    entra.classList.add('ativa')
    gsap.fromTo(entra, { scale: 0 }, { scale: 1, duration: 0.5, delay: 0.15, ease: 'back.out(2.2)' })
    gsap.timeline()
      .to(pilula, { yPercent: -120, opacity: 0, duration: 0.16, ease: 'power2.in' })
      .add(() => { pilula.textContent = nome })
      .fromTo(pilula, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.26, ease: 'power3.out' })
  }

  return { historia, gatilhos, esconder, entrada, trocarSabor }
}
