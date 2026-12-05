/**
 * main.js — a abertura começa na hora e segura no "1" até as fontes e os rótulos da lata ficarem
 * prontos. Enquanto isso, monta tudo com a rolagem parada: títulos medidos, lata, genie, telas.
 * ?pronto abre sem abertura.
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
import { montarGenie } from './motion/genie.js'
import { montarMapa } from './motion/mapa.js'
import { montarOnde } from './motion/onde.js'
import { criarTransicao } from './motion/transicao.js'
import { criarRotas } from './motion/rotas.js'

gsap.registerPlugin(ScrollTrigger)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

const raiz = document.documentElement
const pronto = raiz.classList.contains('pronto')
const reduzido = raiz.classList.contains('reduzido')

async function preparar() {
  await Promise.race([
    Promise.all([
      document.fonts.load('900 100px "Unbounded Variable"', 'ÓRBITA SOBE A BOLHA'),
      document.fonts.load('600 16px "Instrument Sans Variable"'),
    ]),
    new Promise((r) => setTimeout(r, 3000)),
  ]).catch(() => {})
  return gerarRotulos(SABORES)
}

async function iniciar() {
  window.scrollTo(0, 0)
  aplicarSabor(0)
  const preparo = preparar()
  const fimAbertura = abertura({ reduzido, esperar: [preparo] })

  const rotulos = await preparo
  ajustarTudo()
  const lenis = criarSmooth()
  lenis.stop()
  document.body.classList.add('travado')

  // o Tito da tela Missão é uma cópia do Tito do hero
  const copia = document.querySelector('.tito').cloneNode(true)
  copia.setAttribute('aria-label', 'Tito, o astronauta da Órbita, acenando')
  document.querySelector('.missao__tito').appendChild(copia)

  const antes = new Set(ScrollTrigger.getAll())
  montarHero({ reduzido })
  if (!pronto && !reduzido) esconderHero()
  montarLata({ lenis, rotulos, reduzido })
  const gatilhos = ScrollTrigger.getAll().filter((g) => !antes.has(g))
  montarGenie({ lenis, reduzido })
  montarMapa(rotulos)
  montarOnde()

  const transicao = criarTransicao({ reduzido })
  const rotas = criarRotas({ lenis, transicao, gatilhosInicio: () => gatilhos })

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
    if (rotas.atual() === 'inicio') entradaHero()
    else gsap.set(['.hero__linha', '.hero__tito', '.hero__texto > *'], { clearProps: 'all' })
  }
}

iniciar()
