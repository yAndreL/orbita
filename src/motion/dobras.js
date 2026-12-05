/**
 * dobras.js — a curva da seção de cima se estica para baixo conforme a rolagem (scaleY de 0 a 1),
 * como na passagem do creme para o amarelo. Com movimento reduzido, fica na curva final.
 */
import gsap from 'gsap'

export function montarDobras({ reduzido }) {
  document.querySelectorAll('.dobra').forEach((d) => {
    if (reduzido) return gsap.set(d, { scaleY: 1 })
    gsap.fromTo(d, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: d, start: 'top bottom', end: 'top 35%', scrub: true } })
  })
}
