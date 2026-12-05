/**
 * hero.js — o Tito flutua (só enquanto o hero está na tela) e acena quando chega; o céu desce mais
 * devagar que a página. A entrada roda uma vez, depois da abertura: título, texto, a janela da lata
 * abrindo a partir de uma linha (lata.js) e o Tito por último.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function montarHero({ reduzido }) {
  const hero = document.querySelector('.hero')
  const tito = document.querySelector('.hero__tito')
  if (reduzido) return

  const flutuar = gsap.timeline({ repeat: -1, yoyo: true, paused: true })
    .to(tito, { y: -12, rotation: 3, duration: 2.4, ease: 'sine.inOut' })
  const bolhas = gsap.to('.hero__bolhas circle', { y: -120, opacity: 0, duration: 4, ease: 'none', repeat: -1, stagger: { each: 0.6, repeat: -1 }, paused: true })

  ScrollTrigger.create({
    trigger: hero, start: 'top bottom', end: 'bottom top',
    onToggle: (st) => [flutuar, bolhas].forEach((t) => (st.isActive ? t.play() : t.pause())),
  })
  gsap.to('.hero__cena', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
}

export function esconderHero() {
  gsap.set('.hero__linha', { yPercent: 60, opacity: 0 })
  gsap.set('.hero__tito', { yPercent: 40, scale: 0.6, rotation: -14, opacity: 0 })
  gsap.set('.hero__texto > *', { y: 20, opacity: 0 })
}

export function entradaHero(revelarJanela) {
  return gsap.timeline()
    .to('.hero__linha', { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08 })
    .to('.hero__texto > *', { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', stagger: 0.05 }, 0.15)
    .add(revelarJanela(), 0.2)
    .to('.hero__tito', { yPercent: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.7)' }, 1.15)
    .to('.tito__braco', { rotation: -16, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 5 }, 1.6)
}
