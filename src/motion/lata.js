/**
 * lata.js — a lata 3D do hero: carrossel de sabores (← →, em laço), lata que segue o mouse,
 * e a posição ao longo da história contada pela rolagem (o objeto `historia`, de hero.js):
 * desce até a base, abre o lacre, solta bolhas e afunda no fim.
 * O passo n do carrossel é o sabor n mod 4, de frente no ângulo BASE + n × 180°.
 */
import gsap from 'gsap'
import { SABORES } from '../dados/sabores.js'
import { saborDoCarrossel, enquadramento } from './lata-math.js'
import { aplicarSabor } from './sabor.js'

const N = SABORES.length
const BASE = 180 * N * 50 // múltiplo de 720: o passo 0 mostra o limão
export const TOTAL_CARROSSEL = 1e9 // sem fim; o sabor de cada faixa é tirado com mod

const suave = (t) => t * t * (3 - 2 * t)
const mix = (a, b, t) => a + (b - a) * t

export function montarLata({ rotulos, reduzido, cena3d, historia, aoTrocar }) {
  const tela = document.querySelector('.tela[data-tela="inicio"]')
  const plana = document.querySelector('.lata__plana')
  const bolhas = document.querySelector('.hero__bolhas')
  const estado = { passo: 0, angulo: BASE, fixo: 0 }
  const mouse = { x: 0, y: 0, ax: 0, ay: 0 }

  function irPara(passo) {
    estado.passo = passo
    const s = saborDoCarrossel(passo, N)
    aplicarSabor(s)
    aoTrocar?.(s)
    plana.style.backgroundImage = `url(${rotulos[s].url})`
    if (reduzido) { estado.angulo = BASE + passo * 180; estado.fixo = passo; return }
    // durante a troca, cada faixa mostra o sabor do seu próximo momento de frente; depois, o rótulo todo é do novo sabor
    estado.fixo = null
    gsap.to(estado, { angulo: BASE + passo * 180, duration: 0.9, ease: 'power3.inOut', overwrite: true, onComplete: () => { if (estado.passo === passo) estado.fixo = passo } })
  }
  plana.style.backgroundImage = `url(${rotulos[0].url})`

  document.querySelectorAll('[data-sabor]').forEach((b) => b.addEventListener('click', () => irPara(estado.passo + Number(b.dataset.sabor))))
  window.addEventListener('keydown', (e) => {
    if (tela.hidden || historia.progresso > 0.12 || e.target.closest?.('input, textarea, select')) return
    if (e.key === 'ArrowRight') irPara(estado.passo + 1)
    if (e.key === 'ArrowLeft') irPara(estado.passo - 1)
  })

  // a lata inclina na direção do ponteiro (só mouse ou caneta, não toque)
  if (!reduzido && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1 })
    document.documentElement.addEventListener('pointerleave', () => { mouse.x = 0; mouse.y = 0 })
  }

  let ultimaBolha = 0
  function soltarBolha(x, y) {
    const b = document.createElement('i')
    const t = 6 + Math.random() * 16
    b.style.width = b.style.height = `${t}px`
    bolhas.appendChild(b)
    gsap.fromTo(b, { x: x - t / 2 + (Math.random() - 0.5) * 40, y, opacity: 1, scale: 0.4 }, {
      x: `+=${(Math.random() - 0.5) * 80}`, y: y - 160 - Math.random() * 260, scale: 1, opacity: 0,
      duration: 1.6 + Math.random(), ease: 'sine.out', onComplete: () => b.remove(),
    })
  }

  // altura de referência: só muda quando a largura muda (girar o celular), não quando a barra do
  // navegador aparece ou some ao rolar; assim a lata não dá um pulo de tamanho
  const tela0 = { W: innerWidth, H: innerHeight }

  function quadro(t) {
    if (tela.hidden || !cena3d) return
    if (!historia.ativo && historia.afunda >= 1) return
    mouse.ax += (mouse.x - mouse.ax) * 0.07
    mouse.ay += (mouse.y - mouse.ay) * 0.07
    const W = innerWidth, H = tela0.H, e = enquadramento(W, H)
    const d = suave(historia.desce), fundo = suave(historia.afunda)
    const c = historia.cartoes, baixa = suave(Math.min(1, c * 5))
    const parado = 1 - d // peso do balanço e do mouse no hero parado
    const balanco = reduzido ? 0 : 1
    // ao descer, a lata tomba de lado (até ~40° no meio) e endireita na base
    const tombo = Math.sin(Math.PI * d) * -26
    cena3d.definir({
      x: W / 2 + mouse.ax * W * 0.025 * parado,
      y: mix(e.heroY, e.desceY, d) + baixa * e.cartoesDy + fundo * H * 0.8 + Math.sin(t * 1.2) * 8 * parado * balanco,
      alt: mix(e.heroAlt, e.desceAlt, d) * mix(1, e.cartoesEscala, baixa),
      // nos cartões: uma volta inteira, devagar, ao longo de todos eles; o mouse não mexe no giro
      angulo: estado.angulo + d * 40 + c * 360 + mouse.ax * 22 * parado + Math.sin(t * 0.7) * 6 * parado * balanco,
      inclinaZ: mix(-18, 0, d) + tombo + mouse.ax * (parado * 6 + baixa * 4),
      inclinaX: mix(6, 24, d) - mix(0, 6, baixa) - mouse.ay * (parado * 12 + baixa * 6),
      tampa: historia.tampa,
      fixo: estado.fixo,
      faixa: saborDoCarrossel(estado.passo, N),
    })
    cena3d.renderizar()
    if (!reduzido && historia.tampa > 0.85 && historia.afunda < 0.5 && t - ultimaBolha > 0.12) {
      ultimaBolha = t
      const p = cena3d.topoNaTela()
      soltarBolha(p.x, p.y)
    }
  }

  if (cena3d) {
    window.addEventListener('resize', () => { if (innerWidth !== tela0.W) { tela0.W = innerWidth; tela0.H = innerHeight } })
    gsap.ticker.add((t) => quadro(t))
    window.addEventListener('resize', () => cena3d.redimensionar())
  } else {
    document.documentElement.classList.add('sem-webgl')
  }
  return { irPara, passo: () => estado.passo }
}
