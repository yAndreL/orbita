/**
 * abertura.js — contagem regressiva 3·2·1 e decolagem. A contagem segura no "1" até tudo o que a
 * página precisa ficar pronto (fontes, rótulos). Mínimo ~2,4 s. O foguete decola e a abertura
 * sobe atrás dele, com a fumaça na borda de baixo.
 */
import gsap from 'gsap'

const espera = (ms) => new Promise((r) => setTimeout(r, ms))

export async function abertura({ reduzido = false, esperar = [] } = {}) {
  const el = document.getElementById('abertura')
  if (!el || document.documentElement.classList.contains('pronto')) { await Promise.all(esperar); el?.remove(); return }

  // estrelas do céu
  const ceu = el.querySelector('.abertura__ceu')
  let s = 11
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  ceu.innerHTML = Array.from({ length: 26 }, () => {
    const t = 8 + rnd() * 22
    return `<svg viewBox="0 0 40 40" width="${t}" height="${t}" style="left:${rnd() * 100}%;top:${rnd() * 92}%;opacity:${0.35 + rnd() * 0.6}"><use href="#estrela"/></svg>`
  }).join('')

  const numeros = [...el.querySelectorAll('.abertura__numeros span')]
  const legendas = [...el.querySelectorAll('.abertura__legenda span')]
  const legenda = (i) => legendas.forEach((l, j) => (l.style.display = j === i ? 'inline' : 'none'))
  const pronto = Promise.all(esperar)

  if (reduzido) {
    numeros.forEach((n, i) => (n.style.opacity = i === 2 ? 1 : 0))
    await Promise.all([pronto, espera(500)])
    await gsap.to(el, { opacity: 0, duration: 0.25 })
    el.remove()
    return
  }

  gsap.set(numeros, { opacity: 0 })
  for (let i = 0; i < 3; i++) {
    legenda(i)
    gsap.set(numeros, { opacity: 0 })
    await gsap.fromTo(numeros[i], { opacity: 0, scale: 1.35, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.42, ease: 'power3.out' })
    if (i < 2) { await espera(180) } else { await Promise.all([pronto, espera(180)]) }
  }

  legenda(3)
  const foguete = el.querySelector('.abertura__foguete')
  const fumaca = el.querySelector('.abertura__fumaca')
  const subida = innerHeight + fumaca.getBoundingClientRect().height + 8
  await gsap.timeline()
    .to(numeros[2], { scale: 0.8, opacity: 0, duration: 0.2, ease: 'power2.in' })
    .fromTo(foguete, { x: -2 }, { x: 2, duration: 0.04, repeat: 7, yoyo: true, ease: 'none' }, 0)
    .to(foguete.querySelectorAll('use'), { scaleY: 1.04, duration: 0.3 }, 0)
    .to(foguete, { y: -(innerHeight + 300), duration: 0.85, ease: 'power3.in' }, 0.3)
    .to(el, { y: -subida, duration: 0.95, ease: 'power3.inOut' }, 0.5)
  el.remove()
}
