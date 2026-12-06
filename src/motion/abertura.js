/**
 * abertura.js — a frase é escrita letra por letra conforme a página carrega (abertura-math.js):
 * cada letra nova entra colorida e escurece para a tinta. Com a frase completa, a abertura sobe
 * pelo topo com a borda de baixo curva. Mesmo ritmo da abertura da MANA, com a nossa frase.
 */
import gsap from 'gsap'
import { progressoCarga, letrasVisiveis } from './abertura-math.js'

const espera = (ms) => new Promise((r) => setTimeout(r, ms))
const MINIMO = 1600
const CORES = ['#FF5FA2', '#FFA43A', '#7B5BE0', '#3FC1C9', '#F0553F', '#5FA23A']

export async function abertura({ reduzido = false, tarefas = {}, sair = null } = {}) {
  const el = document.getElementById('abertura')
  const todas = Promise.all(Object.values(tarefas))
  if (!el || document.documentElement.classList.contains('pronto')) { await todas; el?.remove(); return }

  const frase = el.querySelector('.abertura__frase')
  const linhas = frase.dataset.frase.split('|')
  frase.innerHTML = linhas.map((l) => [...l].map((c) => `<span>${c === ' ' ? ' ' : c}</span>`).join('')).join('<br>')
  const letras = [...frase.querySelectorAll('span')]

  if (reduzido) {
    await Promise.all([todas, espera(400)])
    await gsap.to(el, { opacity: 0, duration: 0.25 })
    el.remove()
    return
  }

  const feitas = {}
  let alvo = 0
  for (const [nome, pr] of Object.entries(tarefas)) {
    const marcar = () => { feitas[nome] = true; alvo = progressoCarga(feitas) }
    pr.then(marcar, marcar)
  }

  // a cada 70 ms: mostra a próxima letra se o carregamento já permite e se o ritmo (uma a cada 90 ms) deixa
  const inicio = performance.now()
  let mostradas = 0
  while (mostradas < letras.length) {
    const ritmo = Math.floor((performance.now() - inicio) / 90) + 1
    if (mostradas < Math.min(letrasVisiveis(alvo, letras.length), ritmo)) {
      const l = letras[mostradas++]
      l.classList.add('vista')
      gsap.fromTo(l, { color: CORES[mostradas % CORES.length], yPercent: 18, scale: 1.08 }, { yPercent: 0, scale: 1, duration: 0.28, ease: 'power3.out' })
      gsap.to(l, { color: '#1E2459', duration: 0.45, delay: 0.32, ease: 'power1.inOut' })
    }
    await espera(70)
  }
  await todas
  const falta = MINIMO - (performance.now() - inicio)
  await espera(Math.max(450, falta))

  // como a MANA: depois das palavras, a transição cobre a tela; com ela coberta a abertura sai e,
  // quando as faixas se desfazem, o início já está na cor do sabor
  if (sair) { await sair(() => el.remove()); return }
  const curva = el.querySelector('.abertura__curva').getBoundingClientRect().height
  await gsap.to(el, { y: -(innerHeight + curva + 8), duration: 0.95, ease: 'power3.inOut' })
  el.remove()
}
