/**
 * hero.js — o Tito flutua (só enquanto o hero está na tela), acena na entrada e o planeta
 * desce mais devagar que a página (parallax). A entrada roda uma vez, depois da abertura.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const $ = (s) => document.querySelector(s)

export function montarHero({ reduzido }) {
  const hero = $('.hero')
  const tito = $('.hero__tito')
  if (reduzido) return

  const flutuar = gsap.timeline({ repeat: -1, yoyo: true, paused: true })
    .to(tito, { y: -16, rotation: 2.5, duration: 2.4, ease: 'sine.inOut' })
  const bolhas = gsap.to('.hero__bolhas circle', { y: -120, opacity: 0, duration: 4, ease: 'none', repeat: -1, stagger: { each: 0.6, repeat: -1 }, paused: true })

  ScrollTrigger.create({
    trigger: hero, start: 'top bottom', end: 'bottom top',
    onToggle: (st) => [flutuar, bolhas].forEach((t) => (st.isActive ? t.play() : t.pause())),
  })

  gsap.to('.hero__cena', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
  gsap.to('.hero__titulo', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: hero, start: 'center top', end: 'bottom top', scrub: true } })
}

export function esconderHero() {
  gsap.set('.hero__linha', { yPercent: 60, opacity: 0 })
  gsap.set('.hero__tito', { yPercent: 50, scale: 0.7, rotation: -10, opacity: 0 })
  gsap.set('.hero__texto > *', { y: 20, opacity: 0 })
}

export function entradaHero() {
  return gsap.timeline()
    .to('.hero__linha', { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08 })
    .to('.hero__tito', { yPercent: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.6)' }, 0.12)
    .to('.hero__texto > *', { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', stagger: 0.05 }, 0.3)
    .to('.tito__braco', { rotation: -14, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 5 }, 0.7)
}
