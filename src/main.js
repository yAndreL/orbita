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
import { gerarRotulos, desenharFaixa } from './motion/rotulos.js'
import { aplicarSabor } from './motion/sabor.js'
import { montarHero } from './motion/hero.js'
import { montarLata, TOTAL_CARROSSEL } from './motion/lata.js'
import { montarProdutos } from './motion/produtos.js'
import { montarFotos } from './motion/fotos.js'
import { montarDobras } from './motion/dobras.js'
import { montarDigitar } from './motion/digitar.js'
import { montarMapa } from './motion/mapa.js'
import { montarVitrine } from './motion/vitrine.js'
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
    const [{ criarLata3D }, tampa] = await Promise.all([
      import('./motion/lata3d.js'),
      // tampa e aba (geometria adaptada de um modelo CC BY-NC; ver README)
      Promise.all([fetch('./modelos/tampa.json').then((r) => r.json()), fetch('./modelos/tampa.bin').then((r) => r.arrayBuffer())]).then(([man, buf]) => ({ man, buf })),
    ])
    const cena3d = criarLata3D({ canvas: document.querySelector('.lata3d'), rotulos, faixas: SABORES.map(desenharFaixa), total: TOTAL_CARROSSEL, tampa })
    if (!cena3d) return { cena3d: null, fotos: rotulos.map((r) => r.url), deitadas: rotulos.map((r) => r.url) }
    // fotos do produto, renderizadas do próprio modelo enquanto a abertura cobre a tela
    const fotos = await cena3d.fotografar(SABORES.map((_, i) => ({ angulo: i * 180 + 14, inclinaZ: -5, inclinaX: 5, fixo: i, faixa: i })))
    const deitadas = await cena3d.fotografar(SABORES.map((_, i) => ({ angulo: i * 180 - 10, inclinaZ: 0, inclinaX: 10, fixo: i, faixa: i })))
    return { cena3d, fotos, deitadas }
  }).catch(() => ({ cena3d: null, fotos: [], deitadas: [] }))
  // a saída da abertura usa a transição do foguete, que só existe depois de montar a página
  let liberar
  const montado = new Promise((r) => { liberar = r })
  const sair = async (remover) => {
    const { transicao, entrar } = await montado
    await transicao.rodar(async () => { remover(); entrar() })
  }
  const fimAbertura = abertura({ reduzido, tarefas: { fontes, rotulos: rotulosP, cena: cenaP }, sair })

  const [rotulos, { cena3d, fotos, deitadas }] = await Promise.all([rotulosP, cenaP])
  ajustarTudo()
  const lenis = criarSmooth()
  lenis.stop()
  document.body.classList.add('travado')

  montarProdutos({ fotos: fotos.length ? fotos : rotulos.map((r) => r.url) })
  montarFotos({ fotosDeitadas: deitadas.length ? deitadas : rotulos.map((r) => r.url), reduzido })
  montarDobras({ reduzido })
  montarDigitar()
  const transicao = criarTransicao({ reduzido })
  const hero = montarHero({ reduzido })
  const lata = montarLata({ rotulos, reduzido, cena3d, historia: hero.historia, aoTrocar: (i, dir) => hero.trocarSabor(i, SABORES[i].nome, dir) })
  montarMapa(rotulos)
  montarVitrine({ cena3d, reduzido })
  montarOnde()
  if (!pronto && !reduzido) hero.esconder()

  const rotas = criarRotas({ lenis, transicao, gatilhosInicio: () => hero.gatilhos })

  document.addEventListener('click', (e) => {
    const alvo = e.target.closest('[data-rolar]')
    if (alvo) lenis.scrollTo(alvo.dataset.rolar, { duration: 1.2 })
  })
  ScrollTrigger.addEventListener('refreshInit', () => ajustarTudo())
  ScrollTrigger.refresh()

  liberar({
    transicao,
    // chamado com a tela coberta pelo rastro: os personagens entram enquanto as faixas saem
    entrar: () => {
      if (pronto || reduzido) return
      if (rotas.atual() === 'inicio') { hero.entrada(); lata.entrada() }
      else gsap.set(['.hero__entra', '.hero__controles'], { clearProps: 'all' })
    },
  })
  await fimAbertura
  document.body.classList.remove('travado')
  lenis.start()
}

iniciar()
