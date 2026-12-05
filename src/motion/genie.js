/**
 * genie.js — Genie scroll: com a rolagem rápida, os cards [data-genie] se espremem como uma
 * janela minimizando (estreitam embaixo ao descer, em cima ao subir) e voltam quando ela para.
 * A intensidade vem de genie-math.js; só os cards visíveis são deformados.
 */
import gsap from 'gsap'
import { intensidadeGenie } from './genie-math.js'

const PONTOS = 10

function forma(s, descendo) {
  // lados em curva: a largura cai com o quadrado da distância até a borda que espreme
  const esq = [], dir = []
  for (let i = 0; i <= PONTOS; i++) {
    const t = i / PONTOS
    const peso = descendo ? t * t : (1 - t) * (1 - t)
    const recuo = s * 22 * peso
    esq.push(`${recuo.toFixed(2)}% ${(t * 100).toFixed(1)}%`)
    dir.unshift(`${(100 - recuo).toFixed(2)}% ${(t * 100).toFixed(1)}%`)
  }
  return `polygon(${[...esq, ...dir].join(',')})`
}

export function montarGenie({ lenis, reduzido }) {
  if (reduzido) return
  const cards = [...document.querySelectorAll('[data-genie]')]
  const visiveis = new Set()
  const observador = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target))))
  cards.forEach((c) => observador.observe(c))

  let alvo = 0, atual = 0, direcao = 1
  lenis.on('scroll', ({ velocity }) => {
    alvo = intensidadeGenie(velocity)
    if (Math.abs(velocity) > 0.5) direcao = Math.sign(velocity)
  })

  let limpo = true
  gsap.ticker.add(() => {
    alvo *= 0.9 // sem eventos novos, a intensidade volta para zero
    atual += (alvo - atual) * 0.2
    if (atual < 0.004) {
      if (!limpo) { cards.forEach((c) => { c.style.transform = ''; c.style.clipPath = '' }); limpo = true }
      return
    }
    limpo = false
    const descendo = direcao > 0
    const transform = `perspective(800px) rotateX(${(descendo ? -1 : 1) * atual * 22}deg) scaleY(${1 + atual * 0.06})`
    const clip = forma(atual, descendo)
    for (const c of visiveis) {
      c.style.transformOrigin = descendo ? '50% 0%' : '50% 100%'
      c.style.transform = transform
      c.style.clipPath = clip
    }
  })
}
