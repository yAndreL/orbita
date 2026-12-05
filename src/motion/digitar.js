/**
 * digitar.js — "digitação colorida": o texto do elemento aparece letra por letra, cada letra entra
 * numa cor e escurece para a cor do texto, como na abertura. Roda uma vez por elemento.
 * Funciona em texto HTML (as palavras não quebram no meio) e em <textPath> de SVG (tspans).
 */
import gsap from 'gsap'

const CORES = ['#FF5FA2', '#FFA43A', '#7B5BE0', '#3FC1C9', '#F0553F', '#5FA23A']
const reduzido = () => document.documentElement.classList.contains('reduzido')

function partir(el) {
  if (el.dataset.partido) return [...el.querySelectorAll('.letra')]
  el.dataset.partido = '1'
  const svg = el instanceof SVGElement
  const nos = [...el.childNodes]
  el.textContent = ''
  const letras = []
  const criar = (c) => {
    const s = document.createElementNS(svg ? 'http://www.w3.org/2000/svg' : 'http://www.w3.org/1999/xhtml', svg ? 'tspan' : 'span')
    s.setAttribute('class', 'letra')
    s.textContent = c
    letras.push(s)
    return s
  }
  for (const no of nos) {
    if (no.nodeName.toLowerCase() === 'br') { el.appendChild(no); continue }
    const texto = no.textContent
    if (svg) { [...texto].forEach((c) => el.appendChild(criar(c))); continue }
    texto.split(/(\s+)/).forEach((parte) => {
      if (/^\s+$/.test(parte)) { el.appendChild(document.createTextNode(parte)); return }
      if (!parte) return
      const palavra = document.createElement('span')
      palavra.style.whiteSpace = 'nowrap'
      ;[...parte].forEach((c) => palavra.appendChild(criar(c)))
      el.appendChild(palavra)
    })
  }
  return letras
}

export function digitar(el, { atraso = 0 } = {}) {
  if (!el || el.dataset.digitado) return
  el.dataset.digitado = '1'
  const letras = partir(el)
  if (reduzido()) return
  const svg = el instanceof SVGElement
  const cor = svg ? getComputedStyle(el).fill : getComputedStyle(el).color
  gsap.set(letras, { opacity: 0 })
  letras.forEach((l, i) => {
    const t = atraso + i * 0.035
    const c = CORES[i % CORES.length]
    if (svg) {
      gsap.set(l, { attr: { fill: c } })
      gsap.to(l, { opacity: 1, duration: 0.12, delay: t })
      gsap.to(l, { attr: { fill: cor }, duration: 0.5, delay: t + 0.3 })
    } else {
      gsap.fromTo(l, { opacity: 0, color: c }, { opacity: 1, duration: 0.12, delay: t })
      gsap.to(l, { color: cor, duration: 0.5, delay: t + 0.3, onComplete: () => (l.style.color = '') })
    }
  })
}

/** Liga a digitação aos elementos [data-digitar]: cada um digita quando entra na tela. */
export function montarDigitar() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { digitar(e.target); io.unobserve(e.target) } }), { threshold: 0.35 })
  document.querySelectorAll('[data-digitar]').forEach((el) => {
    if (!reduzido()) partir(el)
    if (!reduzido()) gsap.set(el.querySelectorAll('.letra'), { opacity: 0 })
    io.observe(el)
  })
}
