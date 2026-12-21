/**
 * bichos.js — o motor dos personagens do hero. Os desenhos ficam em elenco/ (um arquivo por sabor):
 * cada um recalcula o SVG a cada quadro (membros com cinemática inversa, roupa que acompanha, molas).
 * Aqui ficam o relógio, o olhar que segue o mouse, as piscadas e o gesto que se repete de tempos em tempos.
 * Devolve objetos com play() e pause(), como os outros laços do hero.
 */
import gsap from 'gsap'
import { ELENCO } from './elenco/index.js'
import { piscador, direcao } from './bichos-math.js'
import { Mola } from './elenco/traco.js'

export function montarBichos({ reduzido = false } = {}) {
  const bichos = [...document.querySelectorAll('svg.elenco')].map((svg, i) => {
    const pisca = piscador(), c = { olhar: [0.3, 0.1], ac: 0, pisca: () => 1 }
    const quadro = ELENCO[svg.dataset.bicho](svg)
    return { svg, c, quadro, pisca, painel: svg.closest('.hero__painel'), x: new Mola(0, 60, 12), y: new Mola(0, 60, 12), fase: i * 1.7 }
  })
  const desenhar = (b, t, dt) => b.quadro(t + b.fase, dt, b.c)
  // primeira pose pronta (as molas assentam antes de alguém ver); com movimento reduzido, é a única
  bichos.forEach((b) => { for (let k = 0; k < 40; k++) desenhar(b, k / 30, 1 / 30) })
  if (reduzido) return []

  // o gesto de cada um (pulo, gole, nota aguda, golpe de break): sobe rápido, segura e volta
  const gestos = bichos.map((b, i) => gsap.timeline({ repeat: -1, repeatDelay: 3 + (i % 3) * 0.7, paused: true, delay: 1.2 + (i % 2) * 1.6 })
    .to(b.c, { ac: 1, duration: 0.5, ease: 'back.out(1.5)' })
    .to(b.c, { ac: 0, duration: 0.8, ease: 'power2.inOut' }, '+=1.1'))

  // com o mouse, os olhos seguem o ponteiro; no toque, olham em volta sozinhos
  const ponteiro = { x: null, y: null }
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) window.addEventListener('pointermove', (e) => { ponteiro.x = e.clientX; ponteiro.y = e.clientY })
  let vaguear = [0.4, 0], troca = 0
  function olhar(b, dt) {
    let alvo = vaguear
    if (ponteiro.x != null) { const r = b.svg.getBoundingClientRect(); alvo = direcao(ponteiro.x - (r.left + r.width * 0.45), ponteiro.y - (r.top + r.height * 0.35)) }
    b.c.olhar = [b.x.passo(alvo[0], dt), b.y.passo(alvo[1], dt)]
  }

  let ligado = false, antes = 0
  gsap.ticker.add((t) => {
    const dt = Math.min(0.05, Math.max(0.001, t - antes)); antes = t
    if (!ligado) return
    if (t > troca) { troca = t + 1.2 + Math.random() * 2; vaguear = [Math.random() * 2 - 1, Math.random() * 1.4 - 0.7] }
    // só anima quem está no painel visível (o do sabor atual e o que entra na troca)
    for (const b of bichos) {
      if (!b.painel.classList.contains('visivel')) continue
      olhar(b, dt)
      b.c.pisca = (i) => b.pisca(t, i)
      desenhar(b, t, dt)
    }
  })
  return [{ play: () => { ligado = true; gestos.forEach((g) => g.play()) }, pause: () => { ligado = false; gestos.forEach((g) => g.pause()) } }]
}
