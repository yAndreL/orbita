/**
 * jogo.js — o joguinho do rodapé: o Tito corre, asteroides vêm da direita e Espaço (ou o botão)
 * faz ele pular. Bateu, o placar zera. Só roda com o rodapé na tela; com movimento reduzido,
 * só começa quando a pessoa aperta o botão.
 */
import gsap from 'gsap'

const GRAVIDADE = 2600, PULO = 880, VELOCIDADE = 380

export function montarJogo({ reduzido }) {
  const jogo = document.querySelector('[data-jogo]')
  const tito = jogo.querySelector('.jogo__tito')
  const pedras = jogo.querySelector('.jogo__pedras')
  const placar = jogo.querySelector('.jogo__placar b')
  const botao = jogo.querySelector('.jogo__botao')
  const s = { y: 0, vy: 0, lista: [], proxima: 1.2, km: 0, visivel: false, ligado: !reduzido, tempo: 0 }

  const pular = () => { s.ligado = true; if (s.y <= 0.5) s.vy = PULO }
  botao.addEventListener('click', pular)
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || !s.visivel || e.target.closest?.('input, textarea, button, a')) return
    e.preventDefault()
    pular()
  })
  new IntersectionObserver(([e]) => (s.visivel = e.isIntersecting), { threshold: 0.4 }).observe(jogo)

  const bater = () => {
    s.km = 0
    s.lista.forEach((p) => p.el.remove())
    s.lista = []
    s.proxima = 1.2
    gsap.fromTo(tito, { opacity: 0.2 }, { opacity: 1, duration: 0.12, repeat: 3, yoyo: true })
  }

  gsap.ticker.add((_, dtMs) => {
    if (!s.visivel || !s.ligado) return
    const dt = Math.min(dtMs, 50) / 1000
    const largura = jogo.clientWidth
    s.tempo += dt
    s.vy -= GRAVIDADE * dt
    s.y = Math.max(0, s.y + s.vy * dt)
    if (s.y === 0) s.vy = 0
    gsap.set(tito, { y: -s.y, rotation: s.y > 0 ? -8 : Math.sin(s.tempo * 18) * 4 })

    s.proxima -= dt
    if (s.proxima <= 0) {
      const el = document.createElement('i')
      pedras.appendChild(el)
      s.lista.push({ el, x: largura + 40 })
      s.proxima = 1 + Math.random() * 1.3
    }
    const rt = tito.getBoundingClientRect(), rj = jogo.getBoundingClientRect()
    const tx = rt.left - rj.left + rt.width * 0.25, tw = rt.width * 0.5
    let bateu = false
    s.lista = s.lista.filter((p) => {
      p.x -= VELOCIDADE * dt
      gsap.set(p.el, { x: p.x, rotation: -p.x * 0.6 })
      if (p.x < -60) { p.el.remove(); return false }
      if (p.x < tx + tw && p.x + 34 > tx && s.y < 30) bateu = true
      return true
    })
    if (bateu) bater()
    s.km += dt * 3
    placar.textContent = Math.floor(s.km)
  })
}
