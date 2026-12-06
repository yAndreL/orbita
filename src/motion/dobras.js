/**
 * dobras.js — a curva da seção de cima se estica para baixo conforme a rolagem (scaleY de 0 a 1),
 * como na passagem do creme para o amarelo. Com movimento reduzido, fica na curva final.
 */
import gsap from 'gsap'

export function montarDobras({ reduzido }) {
  // recorte: o amarelo abaixo da curva; a curva afunda conforme a rolagem
  document.querySelectorAll('.dobra--recorte path').forEach((p) => {
    const curva = (k) => `M0 0C539.5 ${124.5 * k} 988.5 ${121 * k} 1517 0L1517 94L0 94Z`
    if (reduzido) return p.setAttribute('d', curva(1))
    const prog = { k: 0 }
    gsap.to(prog, { k: 1, ease: 'none', onUpdate: () => p.setAttribute('d', curva(prog.k)), scrollTrigger: { trigger: p.closest('.dobra'), start: 'top bottom', end: 'top 35%', scrub: true } })
  })
  document.querySelectorAll('.dobra:not(.dobra--recorte)').forEach((d) => {
    if (reduzido) return gsap.set(d, { scaleY: 1 })
    gsap.fromTo(d, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: d, start: 'top bottom', end: 'top 35%', scrub: true } })
  })
}
