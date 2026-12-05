/**
 * lata.js — a seção da lata e o percurso da lata 3D pela página.
 * A seção fica presa e a rolagem gira a lata (sabor i de frente em i × 180°). Fora dela, a lata
 * segue âncoras do DOM: a janela do hero, a cena da seção, o lugar reservado no Diário de bordo,
 * e decola no Lançamento. As posições são lidas a cada quadro, então acompanham a rolagem.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SABORES } from '../dados/sabores.js'
import { saborAtual } from './lata-math.js'
import { aplicarSabor } from './sabor.js'
import { ajustar } from './fit.js'

const FOLGA = 25 // graus antes do primeiro e depois do último sabor
const VOLTA = 180 * (SABORES.length - 1) + 2 * FOLGA

const medidor = (n) => Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? 'cheia' : ''}"></i>`).join('')
const suave = (t) => t * t * (3 - 2 * t)
const mix = (a, b, t) => a + (b - a) * t
const mixPos = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), alt: mix(a.alt, b.alt, t) })

export function montarLata({ lenis, rotulos, reduzido, revelado = false, cena3d }) {
  const secao = document.querySelector('.lata')
  const painel = secao.querySelector('.lata__painel')
  const indice = secao.querySelector('.lata__indice')
  const planas = [...document.querySelectorAll('.lata__plana')]
  const campos = Object.fromEntries([...painel.querySelectorAll('[data-campo]')].map((el) => [el.dataset.campo, el]))
  const telaInicio = secao.closest('.tela')
  const ancoras = {
    hero: document.querySelector('.hero__janela'),
    lata: secao.querySelector('.lata__cena'),
    diario: document.querySelector('.diario__lata'),
  }

  indice.innerHTML = SABORES.map((s, i) => `<li><button type="button" data-ir="${i}"><i style="background:${s.chao}"></i>${s.nome}</button></li>`).join('')
  const botoes = [...indice.querySelectorAll('button')]

  let atual = -1
  function mostrarSabor(i, instantaneo) {
    if (i === atual) return
    atual = i
    const s = SABORES[i]
    if (!telaInicio.hidden) aplicarSabor(i)
    botoes.forEach((b, j) => b.setAttribute('aria-current', j === i ? 'true' : 'false'))
    planas.forEach((p) => (p.style.backgroundImage = `url(${rotulos[i].url})`))
    const trocar = () => {
      campos.planeta.textContent = s.planeta
      campos.nome.textContent = s.nome
      ajustar(campos.nome)
      campos.frase.textContent = s.frase
      campos.gas.innerHTML = medidor(s.gas)
      campos.gas.setAttribute('aria-label', `${s.gas} de 5`)
      campos.docura.innerHTML = medidor(s.docura)
      campos.docura.setAttribute('aria-label', `${s.docura} de 5`)
    }
    const alvos = [campos.planeta.parentElement, campos.nome.parentElement, campos.frase]
    if (instantaneo || reduzido) { trocar(); return }
    gsap.timeline({ overwrite: true })
      .to(alvos, { y: -12, opacity: 0, duration: 0.12, ease: 'power2.in', stagger: 0.03 })
      .add(trocar)
      .fromTo(alvos, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.26, ease: 'power3.out', stagger: 0.04 })
  }
  mostrarSabor(0, true)

  // progresso de cada trecho do percurso (0–1), atualizado pelos gatilhos
  const p = { giro: 0, heroLata: 0, lataDiario: 0, diario: 0, decola: 0 }
  const gatilhos = []
  const trecho = (nome, cfg) => gatilhos.push(ScrollTrigger.create({ ...cfg, onUpdate: (st) => (p[nome] = st.progress), onRefresh: (st) => (p[nome] = st.progress) }))

  const pontos = SABORES.map((_, i) => (FOLGA + 180 * i) / VOLTA)
  const fixa = ScrollTrigger.create({
    trigger: secao,
    pin: secao.querySelector('.lata__palco'),
    start: 'top top',
    end: () => `+=${innerHeight * (SABORES.length - 1) * 0.9}`,
    scrub: reduzido ? true : 0.5,
    snap: { snapTo: pontos, duration: { min: 0.2, max: 0.5 }, delay: 0.12, ease: 'power2.inOut' },
    onUpdate: (st) => { p.giro = st.progress; mostrarSabor(saborAtual(-FOLGA + st.progress * VOLTA, SABORES.length)) },
  })
  gatilhos.push(fixa)
  trecho('heroLata', { trigger: secao, start: 'top bottom', end: 'top top' })
  trecho('lataDiario', { trigger: '.diario', start: 'top bottom', end: 'top 25%' })
  trecho('diario', { trigger: '.diario', start: 'top 25%', end: 'bottom top' })
  trecho('decola', { trigger: '.lancamento', start: 'top bottom', end: 'top 15%' })

  botoes.forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.ir
    lenis.scrollTo(fixa.start + pontos[i] * (fixa.end - fixa.start), { duration: 1.1 })
  }))

  // revelação do hero (clip-path): 0 = linha fina no meio da janela, 1 = janela inteira
  const ja = reduzido || revelado
  const revela = { linha: ja ? 1 : 0, abre: ja ? 1 : 0, giro: ja ? 0 : -160 }
  const canvas = document.querySelector('.lata3d')
  function aplicarRevela() {
    const j = ancoras.hero
    const meio = (1 - revela.abre) * 50, lados = (1 - revela.linha) * 50
    j.style.clipPath = revela.abre >= 1 ? '' : `inset(calc(${meio}% - 2px) ${lados}% calc(${meio}% - 2px) ${lados}% round ${revela.abre < 1 ? '0' : '999px'})`
    if (revela.abre >= 1) { canvas.style.clipPath = ''; return }
    const r = j.getBoundingClientRect()
    const cima = r.top + (r.height / 2) * (1 - revela.abre), baixo = innerHeight - (r.bottom - (r.height / 2) * (1 - revela.abre))
    const esq = r.left + (r.width / 2) * (1 - revela.linha), dir = innerWidth - (r.right - (r.width / 2) * (1 - revela.linha))
    canvas.style.clipPath = `inset(${cima}px ${dir}px ${baixo}px ${esq}px)`
  }
  aplicarRevela()

  const ret = (el, fator) => {
    const r = el.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, alt: Math.min(r.height * fator, r.width * 2.1), largura: r.width }
  }

  function quadro(t) {
    if (telaInicio.hidden || !cena3d) return
    const H = innerHeight
    const A = ret(ancoras.hero, 0.66)
    const B = ret(ancoras.lata, 0.62)
    const d = ret(ancoras.diario, 0.82)
    const C = d.largura > 0 ? d : { x: B.x, y: -0.45 * H, alt: B.alt * 0.7 }
    const D = { x: C.x + innerWidth * 0.08, y: -0.5 * H, alt: C.alt }
    const e = reduzido ? (v) => (v > 0.5 ? 1 : 0) : suave
    let pos = mixPos(A, B, e(p.heroLata))
    pos = mixPos(pos, C, e(p.lataDiario))
    pos = mixPos(pos, D, e(p.decola))

    const balanco = reduzido ? 0 : Math.sin(t * 1.1) * 12
    const giroSecao = -FOLGA + p.giro * VOLTA
    let angulo = mix(-14 + balanco + revela.giro, giroSecao, e(p.heroLata))
    angulo += e(p.lataDiario) * 90 + (reduzido ? 0 : p.diario * 300) + e(p.decola) * 200
    const inclinaZ = mix(mix(mix(-9, 0, e(p.heroLata)), 10, e(p.lataDiario)), -28, e(p.decola))
    const inclinaX = mix(mix(9, 5, e(p.heroLata)), 12, e(p.lataDiario)) + (reduzido ? 0 : Math.sin(t * 0.8) * 2)
    cena3d.definir({ x: pos.x, y: pos.y + (reduzido ? 0 : Math.sin(t * 1.4) * 6 * (1 - e(p.heroLata))), alt: pos.alt, angulo, inclinaZ, inclinaX })
    cena3d.renderizar()
  }
  if (cena3d) {
    gsap.ticker.add((t) => quadro(t))
    window.addEventListener('resize', () => cena3d.redimensionar())
  } else {
    document.documentElement.classList.add('sem-webgl')
  }

  /** Abre a janela do hero a partir de uma linha fina e gira a lata enquanto ela aparece. */
  function revelar() {
    if (reduzido) { aplicarRevela(); return gsap.timeline() }
    return gsap.timeline({ onUpdate: aplicarRevela, onComplete: aplicarRevela })
      .to(revela, { linha: 1, duration: 0.45, ease: 'power3.inOut' })
      .to(revela, { abre: 1, duration: 0.9, ease: 'power3.inOut' }, '-=0.05')
      .to(revela, { giro: 0, duration: 1.3, ease: 'power3.out' }, 0.35)
  }

  return { gatilhos, revelar }
}
