/**
 * transicao.js — o foguete atravessa a tela em diagonal e o rastro (rosa, amarelo, tinta) cobre
 * tudo; com a tela coberta, `trocar()` muda o conteúdo; depois as faixas saem pelo outro lado,
 * a de tinta primeiro. Com movimento reduzido, vira um fade curto.
 */
import gsap from 'gsap'

const LARGURAS = [2.7, 2.05, 1.45] // × metade da diagonal da tela

export function criarTransicao({ reduzido }) {
  const camada = document.getElementById('transicao')
  const svg = camada.querySelector('.transicao__svg')
  const faixas = [...camada.querySelectorAll('.transicao__faixa')]
  const foguete = camada.querySelector('.transicao__foguete')
  let veu = null

  function desenhar() {
    const W = innerWidth, H = innerHeight
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
    const d = `M ${-0.2 * W} ${1.2 * H} C ${0.3 * W} ${0.95 * H}, ${0.55 * W} ${0.2 * H}, ${1.2 * W} ${-0.2 * H}`
    const meia = Math.hypot(W, H) / 2
    faixas.forEach((f, i) => { f.setAttribute('d', d); f.setAttribute('stroke-width', meia * LARGURAS[i]) })
    const L = faixas[0].getTotalLength()
    faixas.forEach((f) => { f.style.strokeDasharray = `${L} ${L + 10}`; f.style.strokeDashoffset = L })
    return L
  }

  async function rodar(trocar) {
    camada.classList.add('ativa')
    if (reduzido) {
      veu = veu || Object.assign(document.createElement('div'), { className: 'transicao__veu' })
      camada.appendChild(veu)
      await gsap.to(veu, { opacity: 1, duration: 0.2 })
      await trocar()
      await gsap.to(veu, { opacity: 0, duration: 0.2 })
      camada.classList.remove('ativa')
      return
    }
    const L = desenhar()
    const caminho = faixas[0]
    const fw = foguete.getBoundingClientRect().width
    const voo = { p: 0 }
    const posicionar = () => {
      const p = Math.min(1, voo.p)
      const a = caminho.getPointAtLength(p * L), b = caminho.getPointAtLength(Math.min(L, p * L + 2))
      const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90
      gsap.set(foguete, { x: a.x - fw / 2, y: a.y - fw, rotation: ang, transformOrigin: '50% 50%' })
    }
    posicionar()

    await gsap.timeline()
      .to(voo, { p: 1.08, duration: 0.62, ease: 'power2.inOut', onUpdate: posicionar }, 0)
      .to(faixas, { strokeDashoffset: 0, duration: 0.52, ease: 'power2.inOut', stagger: 0.06 }, 0)
    await trocar()
    await gsap.to([...faixas].reverse(), { strokeDashoffset: -L, duration: 0.5, ease: 'power2.inOut', stagger: 0.07 })
    camada.classList.remove('ativa')
  }

  /**
   * Versão guiada pela rolagem: devolve uma função que recebe p de 0 a 2. De 0 a 1 o foguete cruza
   * e as faixas cobrem a tela; de 1 a 2 elas saem pelo outro lado, a de tinta primeiro. Não bloqueia
   * cliques nem a rolagem.
   */
  function porRolagem() {
    let L = 0, fw = 0
    const medir = () => { L = desenhar(); fw = foguete.getBoundingClientRect().width || 120 }
    window.addEventListener('resize', () => { L = 0 })
    const ease = gsap.parseEase('power2.inOut'), lim = (v) => Math.min(1, Math.max(0, v))
    return (p) => {
      if (reduzido || p <= 0 || p >= 2) { camada.classList.remove('ativa', 'rolagem'); return }
      if (!L) medir()
      camada.classList.add('ativa', 'rolagem')
      const c = lim(p), u = lim(p - 1)
      faixas.forEach((f, i) => {
        const cobre = ease(lim((c - i * 0.08) / 0.84))
        const sai = ease(lim((u - (2 - i) * 0.09) / 0.82))
        f.style.strokeDashoffset = u > 0 ? -L * sai : L * (1 - cobre)
      })
      const v = Math.min(1, c * 1.08)
      const a = faixas[0].getPointAtLength(v * L), b = faixas[0].getPointAtLength(Math.min(L, v * L + 2))
      const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90
      gsap.set(foguete, { x: a.x - fw / 2, y: a.y - fw, rotation: ang, transformOrigin: '50% 50%', autoAlpha: c < 1 ? 1 : 0 })
    }
  }

  return { rodar, porRolagem }
}
