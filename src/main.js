/**
 * main.js — a abertura começa na hora e o foguete sobe conforme três tarefas terminam: fontes,
 * rótulos da lata e cena 3D. Enquanto isso, monta tudo com a rolagem parada. ?pronto abre sem
 * abertura.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SABORES } from './dados/sabores.js'
import { criarSmooth } from './motion/smooth.js'
import { ajustarTudo } from './motion/fit.js'
import { abertura } from './motion/abertura.js'
import { gerarRotulos } from './motion/rotulos.js'
import { aplicarSabor } from './motion/sabor.js'
import { montarHero, esconderHero, entradaHero } from './motion/hero.js'
import { montarLata } from './motion/lata.js'
import { montarMapa } from './motion/mapa.js'
import { montarOnde } from './motion/onde.js'
import { criarTransicao } from './motion/transicao.js'
import { criarRotas } from './motion/rotas.js'

gsap.registerPlugin(ScrollTrigger)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

const raiz = document.documentElement
const pronto = raiz.classList.contains('pronto')
const reduzido = raiz.classList.contains('reduzido')
const proximoQuadro = () => new Promise((r) => requestAnimationFrame(() => r()))

async function iniciar() {
  window.scrollTo(0, 0)
  aplicarSabor(0)

  const fontes = Promise.race([
    Promise.all([
      document.fonts.load('900 100px "Unbounded Variable"', 'ÓRBITA SOBE A BOLHA'),
      document.fonts.load('600 16px "Instrument Sans Variable"'),
    ]),
    new Promise((r) => setTimeout(r, 3000)),
  ]).catch(() => {})
  const rotulosP = fontes.then(() => gerarRotulos(SABORES))
  const cenaP = rotulosP.then(async (rotulos) => {
    await proximoQuadro()
    const { criarLata3D } = await import('./motion/lata3d.js')
    return criarLata3D({ canvas: document.querySelector('.lata3d'), rotulos, total: SABORES.length })
  }).catch(() => null)
  const fimAbertura = abertura({ reduzido, tarefas: { fontes, rotulos: rotulosP, cena: cenaP } })

  const [rotulos, cena3d] = await Promise.all([rotulosP, cenaP])
  ajustarTudo()
  const lenis = criarSmooth()
  lenis.stop()
  document.body.classList.add('travado')

  // o Tito da tela Missão é uma cópia do Tito do hero
  const copia = document.querySelector('.tito').cloneNode(true)
  copia.setAttribute('aria-label', 'Tito, o astronauta da Órbita, acenando')
  document.querySelector('.missao__tito').appendChild(copia)

  montarHero({ reduzido })
  if (!pronto && !reduzido) esconderHero()
  const lata = montarLata({ lenis, rotulos, reduzido, revelado: pronto, cena3d })
  montarMapa(rotulos)
  montarOnde()

  const transicao = criarTransicao({ reduzido })
  const rotas = criarRotas({ lenis, transicao, gatilhosInicio: () => lata.gatilhos })

  document.addEventListener('click', (e) => {
    const alvo = e.target.closest('[data-rolar]')
    if (alvo) lenis.scrollTo(alvo.dataset.rolar, { duration: 1.2 })
  })
  ScrollTrigger.addEventListener('refreshInit', () => ajustarTudo())
  ScrollTrigger.refresh()

  await fimAbertura
  document.body.classList.remove('travado')
  lenis.start()
  if (!pronto && !reduzido) {
    if (rotas.atual() === 'inicio') entradaHero(lata.revelar)
    else { gsap.set(['.hero__linha', '.hero__tito', '.hero__texto > *'], { clearProps: 'all' }); lata.revelar().progress(1) }
  }
}

iniciar()
