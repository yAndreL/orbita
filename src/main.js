/**
 * main.js — a abertura começa na hora e escreve a frase conforme três tarefas terminam: fontes,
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
import { montarHero } from './motion/hero.js'
import { montarLata, TOTAL_CARROSSEL } from './motion/lata.js'
import { montarProdutos } from './motion/produtos.js'
import { montarJogo } from './motion/jogo.js'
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
      document.fonts.load('300 100px "Unbounded Variable"', 'ÓRBITA SABORES'),
      document.fonts.load('900 100px "Unbounded Variable"', 'ÓRBITA'),
      document.fonts.load('600 16px "Instrument Sans Variable"'),
    ]),
    new Promise((r) => setTimeout(r, 3000)),
  ]).catch(() => {})
  const rotulosP = fontes.then(() => gerarRotulos(SABORES))
  const cenaP = rotulosP.then(async (rotulos) => {
    await proximoQuadro()
    const { criarLata3D } = await import('./motion/lata3d.js')
    return criarLata3D({ canvas: document.querySelector('.lata3d'), rotulos, total: TOTAL_CARROSSEL })
  }).catch(() => null)
  const fimAbertura = abertura({ reduzido, tarefas: { fontes, rotulos: rotulosP, cena: cenaP } })

  const [rotulos, cena3d] = await Promise.all([rotulosP, cenaP])
  ajustarTudo()
  const lenis = criarSmooth()
  lenis.stop()
  document.body.classList.add('travado')

  montarProdutos(rotulos)
  const hero = montarHero({ reduzido })
  montarLata({ rotulos, reduzido, cena3d, historia: hero.historia, aoTrocar: (i) => hero.trocarSabor(i, SABORES[i].nome) })
  montarJogo({ reduzido })
  montarMapa(rotulos)
  montarOnde()
  if (!pronto && !reduzido) hero.esconder()

  const transicao = criarTransicao({ reduzido })
  const rotas = criarRotas({ lenis, transicao, gatilhosInicio: () => hero.gatilhos })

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
    if (rotas.atual() === 'inicio') hero.entrada()
    else gsap.set(['.hero__fundo', '.arte', '.hero__controles'], { clearProps: 'all' })
  }
}

iniciar()
