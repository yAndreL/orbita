/**
 * lata.js — 3D product flip: a lata é um cilindro de fatias em CSS 3D. A seção fica presa
 * e a rolagem gira a lata; o sabor i fica de frente em i × 180°. Cada fatia troca de rótulo
 * só quando está de costas (lata-math.js). Quando o sabor da frente muda, o chão da página
 * e o painel de texto mudam junto.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SABORES } from '../dados/sabores.js'
import { saborAtual, saborDaFatia, deslocamentoRotulo } from './lata-math.js'
import { aplicarSabor } from './sabor.js'
import { ajustar } from './fit.js'

const RAIO = 100, ALTURA = 380, FATIAS = 36
const CIRC = 2 * Math.PI * RAIO
const FOLGA = 25 // graus antes do primeiro e depois do último sabor
const VOLTA = 180 * (SABORES.length - 1) + 2 * FOLGA

const medidor = (n) => Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? 'cheia' : ''}"></i>`).join('')

export function montarLata({ lenis, rotulos, reduzido, aoMudar }) {
  const secao = document.querySelector('.lata')
  const giro = secao.querySelector('.lata__giro')
  const escala = secao.querySelector('.lata__escala')
  const cena = secao.querySelector('.lata__cena')
  const painel = secao.querySelector('.lata__painel')
  const indice = secao.querySelector('.lata__indice')
  const campos = Object.fromEntries([...painel.querySelectorAll('[data-campo]')].map((el) => [el.dataset.campo, el]))

  // fatias do cilindro
  const largura = 2 * RAIO * Math.tan(Math.PI / FATIAS) + 0.8
  const fatias = Array.from({ length: FATIAS }, (_, i) => {
    const el = document.createElement('div')
    const angulo = (360 / FATIAS) * i
    el.className = 'lata__fatia'
    el.style.width = `${largura}px`
    el.style.left = `${-largura / 2}px`
    el.style.transform = `rotateY(${angulo}deg) translateZ(${RAIO}px)`
    el.style.backgroundSize = `${CIRC}px ${ALTURA}px`
    el.style.backgroundRepeat = 'repeat-x'
    giro.appendChild(el)
    return { el, angulo, sabor: -1 }
  })

  // índice de sabores
  indice.innerHTML = SABORES.map((s, i) => `<li><button type="button" data-ir="${i}"><i style="background:${s.chao}"></i>${s.nome}</button></li>`).join('')
  const botoes = [...indice.querySelectorAll('button')]

  let atual = -1
  function mostrarSabor(i, instantaneo) {
    if (i === atual) return
    atual = i
    const s = SABORES[i]
    if (!secao.closest('.tela').hidden) aplicarSabor(i)
    aoMudar?.(i)
    botoes.forEach((b, j) => b.setAttribute('aria-current', j === i ? 'true' : 'false'))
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

  function girar(angulo) {
    giro.style.transform = `rotateY(${-angulo}deg)`
    for (const f of fatias) {
      const s = saborDaFatia(angulo, f.angulo, SABORES.length)
      if (s === f.sabor) continue
      f.sabor = s
      f.el.style.backgroundImage = `url(${rotulos[s]})`
      f.el.style.backgroundPosition = `${-(deslocamentoRotulo(f.angulo, s) * CIRC - largura / 2)}px 0`
    }
    mostrarSabor(saborAtual(angulo, SABORES.length))
  }

  // a lata cabe na cena (altura com tampa e base)
  function encaixar() {
    const k = Math.min(1.25, (cena.clientHeight * 0.8) / (ALTURA + 60), (cena.clientWidth * 0.9) / (2 * RAIO + 20))
    escala.style.transform = `scale(${Math.max(0.45, k)})`
  }
  encaixar()
  ScrollTrigger.addEventListener('refreshInit', encaixar)

  girar(-FOLGA)
  mostrarSabor(0, true)

  const pontos = SABORES.map((_, i) => (FOLGA + 180 * i) / VOLTA)
  const gatilho = ScrollTrigger.create({
    trigger: secao,
    pin: secao.querySelector('.lata__palco'),
    start: 'top top',
    end: () => `+=${innerHeight * (SABORES.length - 1) * 0.9}`,
    scrub: reduzido ? true : 0.5,
    snap: { snapTo: pontos, duration: { min: 0.2, max: 0.5 }, delay: 0.12, ease: 'power2.inOut' },
    onUpdate: (st) => girar(-FOLGA + st.progress * VOLTA),
  })

  botoes.forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.ir
    const y = gatilho.start + pontos[i] * (gatilho.end - gatilho.start)
    lenis.scrollTo(y, { duration: 1.1 })
  }))

  return gatilho
}
