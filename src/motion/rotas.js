/**
 * rotas.js — telas por hash (#/, #/sabores, #/missao, #/onde). Cada troca passa pela transição:
 * com a tela coberta, esconde a tela antiga, mostra a nova no topo, desliga/religa os gatilhos de
 * rolagem do início, troca o título da aba e põe o foco no título da tela.
 * Pedidos durante uma transição ficam guardados; o último vence.
 */
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lerRota } from './rotas-math.js'
import { aplicarSabor, aplicarChao, saborAtualIndice } from './sabor.js'

export function criarRotas({ lenis, transicao, gatilhosInicio, aoEntrar }) {
  const telas = Object.fromEntries([...document.querySelectorAll('.tela')].map((t) => [t.dataset.tela, t]))
  const links = [...document.querySelectorAll('[data-tela-link]')]
  let atual = null, ocupado = false, pendente = null

  function mostrar(nome, { focar }) {
    for (const [n, t] of Object.entries(telas)) t.hidden = n !== nome
    const tela = telas[nome]
    document.title = tela.dataset.titulo
    links.forEach((a) => (a.dataset.telaLink === nome ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')))
    lenis.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    gatilhosInicio().forEach((g) => (nome === 'inicio' ? g.enable() : g.disable()))
    ScrollTrigger.refresh()
    if (nome === 'inicio') aplicarSabor(saborAtualIndice())
    else aplicarChao(tela.dataset.chao)
    atual = nome
    aoEntrar?.(nome)
    if (focar) (tela.querySelector('h1') || tela).focus({ preventScroll: true })
  }

  async function ir(nome) {
    if (ocupado) { pendente = nome; return }
    if (nome === atual) return
    ocupado = true
    lenis.stop()
    await transicao.rodar(() => mostrar(nome, { focar: true }))
    lenis.start()
    ocupado = false
    if (pendente && pendente !== atual) { const p = pendente; pendente = null; ir(p) } else pendente = null
  }

  window.addEventListener('hashchange', () => ir(lerRota(location.hash)))
  mostrar(lerRota(location.hash), { focar: false })
  return { atual: () => atual, ir }
}
