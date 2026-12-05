/**
 * vitrine.js — a lata 3D em cada card da tela Sabores. Desenha só com a tela aberta e o card
 * visível; a lata gira devagar e, com o mouse em cima, inclina na direção do ponteiro.
 */
import gsap from 'gsap'

export function montarVitrine({ cena3d, reduzido }) {
  const cards = [...document.querySelectorAll('.planeta-card')]
  const tela = document.querySelector('.tela[data-tela="sabores"]')
  if (!cena3d) { document.documentElement.classList.add('sem-webgl'); return }
  const estados = cards.map((card, i) => {
    const canvas = card.querySelector('.planeta-card__lata')
    const e = { i, canvas, visivel: false, mx: 0, my: 0, ax: 0, ay: 0, giro: 0, velocidade: 1 }
    card.addEventListener('pointermove', (ev) => {
      const r = card.getBoundingClientRect()
      e.mx = ((ev.clientX - r.left) / r.width) * 2 - 1
      e.my = ((ev.clientY - r.top) / r.height) * 2 - 1
      e.velocidade = 2.4
    })
    card.addEventListener('pointerleave', () => { e.mx = 0; e.my = 0; e.velocidade = 1 })
    return e
  })
  const io = new IntersectionObserver((es) => es.forEach((en) => { const e = estados.find((x) => x.canvas === en.target); if (e) e.visivel = en.isIntersecting }))
  estados.forEach((e) => io.observe(e.canvas))

  gsap.ticker.add((_, dtMs) => {
    if (tela.hidden) return
    const dt = Math.min(dtMs, 50) / 1000
    for (const e of estados) {
      if (!e.visivel) continue
      e.ax += (e.mx - e.ax) * 0.08
      e.ay += (e.my - e.ay) * 0.08
      if (!reduzido) e.giro += dt * 24 * e.velocidade
      cena3d.renderizarEm(e.canvas, {
        angulo: e.i * 180 + (reduzido ? 0 : e.giro + e.ax * 30),
        inclinaZ: reduzido ? 0 : -6 + e.ax * 8,
        inclinaX: reduzido ? 4 : 6 - e.ay * 14,
        fixo: e.i, faixa: e.i,
      })
    }
  })
}
