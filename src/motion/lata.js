/**
 * lata.js — a lata 3D do hero: carrossel de sabores (← →, em laço), lata que segue o mouse,
 * e a posição ao longo da história contada pela rolagem (o objeto `historia`, de hero.js):
 * desce até a base, abre o lacre, solta bolhas e afunda no fim.
 * O passo n do carrossel é o sabor n mod 4, de frente no ângulo BASE + n × 540° (volta e meia por passo).
 */
import gsap from 'gsap'
import { SABORES } from '../dados/sabores.js'
import { saborDoCarrossel, enquadramento, POR_PASSO, poseDescida } from './lata-math.js'
import { aplicarSabor } from './sabor.js'

const N = SABORES.length
const GIRO = 180 * POR_PASSO // graus por passo
const P0 = 20 * N // passo "absoluto" do início: múltiplo de N, então mostra o limão
const BASE = GIRO * P0 // e é múltiplo de 360
export const TOTAL_CARROSSEL = 1e9 // sem fim; o sabor de cada faixa é tirado com mod

const suave = (t) => t * t * (3 - 2 * t)
// a MANA cria a timeline com { ease: 'power1.inOut' }, mas uma timeline ignora essa opção: as animações
// de dentro usam o padrão do GSAP, power1.out (o giro acontece mais no começo da rolagem)
const descidaEase = gsap.parseEase('power1.out')
const mix = (a, b, t) => a + (b - a) * t

export function montarLata({ rotulos, reduzido, cena3d, historia, aoTrocar }) {
  const tela = document.querySelector('.tela[data-tela="inicio"]')
  const plana = document.querySelector('.lata__plana')
  const bolhas = document.querySelector('.hero__bolhas')
  const estado = { entrada: { x: 0, y: 0, z: 0, dy: 0 }, passo: 0, angulo: BASE, fixo: 0, troca: { de: P0, para: P0 }, dx: 0, travado: false }
  const mouse = { x: 0, y: 0, ax: 0, ay: 0 }
  if (location.search.includes('depurar')) Object.assign(window, { __lata: estado, __gsap: gsap, __historia: historia }) // só para inspecionar

  function irPara(passo) {
    if (estado.travado) return
    const anterior = estado.passo
    estado.passo = passo
    const s = saborDoCarrossel(passo, N)
    aplicarSabor(s)
    aoTrocar?.(s, Math.sign(passo - anterior) || 1)
    plana.style.backgroundImage = `url(${rotulos[s].url})`
    if (reduzido) { estado.angulo = BASE + passo * GIRO; estado.fixo = passo; return }
    // como a MANA: antecipa 30% do giro acelerando e completa com uma mola que passa do ponto e
    // balança; a lata escorrega para o lado e volta. Cada faixa do rótulo só troca de costas.
    const dir = Math.sign(passo - anterior) || 1
    estado.troca = { de: P0 + anterior, para: P0 + passo }
    estado.fixo = null
    estado.travado = true
    gsap.killTweensOf(estado)
    const alvo = BASE + passo * GIRO
    gsap.timeline({ onComplete: () => { if (estado.passo === passo) estado.fixo = passo } })
      .to(estado, { angulo: BASE + anterior * GIRO + 0.3 * GIRO * dir, duration: 0.3, ease: 'power2.in' })
      .to(estado, { angulo: alvo, duration: 1.3, ease: 'elastic.out(0.34, 0.26)' })
    gsap.fromTo(estado, { dx: 0 }, { dx: -0.03 * dir, duration: 0.5, yoyo: true, repeat: 1, ease: 'power1.inOut' })
    gsap.delayedCall(1, () => { estado.travado = false })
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
  const jorro = { feito: false, ate: 0 }
  function soltarBolha(x, y) {
    const b = document.createElement('i')
    const t = 6 + Math.random() * 16
    b.style.width = b.style.height = `${t}px`
    bolhas.appendChild(b)
    gsap.fromTo(b, { x: x - t / 2 + (Math.random() - 0.5) * 16, y, opacity: 1, scale: 0.3 }, {
      x: `+=${(Math.random() - 0.5) * 80}`, y: y - 160 - Math.random() * 260, scale: 1, opacity: 0,
      duration: 1.6 + Math.random(), ease: 'sine.out', onComplete: () => b.remove(),
    })
  }

  // altura de referência: só muda quando a largura muda (girar o celular), não quando a barra do
  // navegador aparece ou some ao rolar; assim a lata não dá um pulo de tamanho
  // usa a altura do canvas (100lvh, a da barra recolhida), a mesma do palco do hero: o corte da lata
  // embaixo fica igual ao do desktop. innerHeight no celular é a tela com a barra aberta (ou ainda menor
  // dentro de navegadores de apps), e aí a lata inteira aparecia acima de uma faixa vazia
  const alturaTela = () => document.querySelector('.lata3d')?.clientHeight || innerHeight
  const tela0 = { W: innerWidth, H: alturaTela() }

  function quadro(t) {
    if (tela.hidden || !cena3d) return
    if (!historia.ativo && historia.afunda >= 1) return
    mouse.ax += (mouse.x - mouse.ax) * 0.07
    mouse.ay += (mouse.y - mouse.ay) * 0.07
    const W = innerWidth, H = tela0.H, e = enquadramento(W, H)
    const d = descidaEase(historia.desce), fundo = suave(historia.afunda)
    const pd = poseDescida(d), en = estado.entrada
    const c = historia.cartoes, baixa = suave(Math.min(1, c * 5))
    const parado = 1 - d // peso do balanço e do mouse no hero parado
    const balanco = reduzido ? 0 : 1
    // ao descer, a lata gira como a da MANA (1,12 volta em x, −meia em y e em z) e assenta na base
    // inclinada 21,6° para o leitor, mostrando a tampa de cima
    cena3d.definir({
      x: W / 2 + mouse.ax * W * 0.025 * parado + estado.dx * W * parado,
      y: mix(e.heroY, e.desceY, d) + baixa * e.cartoesDy + fundo * H * 0.8 + Math.sin(t * 1.2) * 8 * parado * balanco + en.dy * H,
      alt: mix(e.heroAlt, e.desceAlt, d) * mix(1, e.cartoesEscala, baixa),
      // nos cartões: uma volta inteira, devagar, ao longo de todos eles; o mouse não mexe no giro
      angulo: estado.angulo + c * 360 + mouse.ax * 22 * parado + Math.sin(t * 0.7) * 6 * parado * balanco + en.y,
      inclinaZ: pd.inclinaZ + mouse.ax * (parado * 6 + baixa * 4) + en.z,
      giroY: pd.giroY,
      inclinaX: pd.inclinaX - mix(0, 6, baixa) - mouse.ay * (parado * 12 + baixa * 6) + en.x,
      tampa: historia.tampa,
      fixo: estado.fixo,
      troca: estado.troca,
      faixa: saborDoCarrossel(estado.passo, N),
      ...(window.__pose || {}), // só com ?depurar alguém preenche isto
    })
    cena3d.renderizar()
    // bolhas: um punhado só na hora de abrir, saindo do bocal
    if (historia.tampa < 0.3) jorro.feito = false
    if (!jorro.feito && historia.tampa > 0.85) { jorro.feito = true; jorro.ate = t + 1.5 }
    if (!reduzido && t < jorro.ate && t - ultimaBolha > 0.07) {
      ultimaBolha = t
      const p = cena3d.topoNaTela()
      soltarBolha(p.x, p.y)
    }
  }

  if (cena3d) {
    window.addEventListener('resize', () => { if (innerWidth !== tela0.W) { tela0.W = innerWidth; tela0.H = alturaTela() } })
    gsap.ticker.add((t) => quadro(t))
    window.addEventListener('resize', () => cena3d.redimensionar())
  } else {
    document.documentElement.classList.add('sem-webgl')
  }
  /** Entrada depois do carregamento (como a MANA): gira até a pose e sobe de baixo com mola. */
  function entrada() {
    if (reduzido) return
    gsap.fromTo(estado.entrada, { x: 0.3 * 180, y: 360, z: 0.2 * 180 }, { x: 0, y: 0, z: 0, duration: 1.1, delay: 0.3, ease: 'power2.out' })
    gsap.fromTo(estado.entrada, { dy: 0.9 }, { dy: 0, duration: 1.1, delay: 0.3, ease: 'elastic.out(1, 0.75)' })
  }
  return { irPara, passo: () => estado.passo, entrada }
}
