/**
 * abertura.js — o foguete sobe conforme a página carrega. Cada tarefa (fontes, rótulos, cena 3D)
 * soma o seu peso no progresso (abertura-math.js); a altura do foguete persegue esse número sem
 * nunca descer. Ele balança, a chama tremula, solta fumaça e as estrelas correm mais rápido quando
 * ele acelera. Em 100%, dispara para fora pelo topo e a abertura sobe atrás dele.
 */
import gsap from 'gsap'
import { progressoCarga } from './abertura-math.js'

const espera = (ms) => new Promise((r) => setTimeout(r, ms))
const MINIMO = 1400

export async function abertura({ reduzido = false, tarefas = {} } = {}) {
  const el = document.getElementById('abertura')
  const todas = Promise.all(Object.values(tarefas))
  if (!el || document.documentElement.classList.contains('pronto')) { await todas; el?.remove(); return }

  const feitas = {}
  let alvo = 0
  for (const [nome, pr] of Object.entries(tarefas)) pr.then(() => { feitas[nome] = true; alvo = progressoCarga(feitas) }, () => { feitas[nome] = true; alvo = progressoCarga(feitas) })

  const pct = el.querySelector('.abertura__pct')
  if (reduzido) {
    await Promise.all([todas, espera(400)])
    pct.textContent = '100%'
    await gsap.to(el, { opacity: 0, duration: 0.25 })
    el.remove()
    return
  }

  // céu: duas camadas iguais de estrelas, uma em cima da outra, que descem em laço
  let s = 11
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  const estrelas = Array.from({ length: 30 }, () => {
    const t = 6 + rnd() * 20
    return `<svg viewBox="0 0 40 40" width="${t}" height="${t}" style="left:${rnd() * 100}%;top:${rnd() * 100}%;opacity:${0.3 + rnd() * 0.6}"><use href="#estrela"/></svg>`
  }).join('')
  const camadas = [...el.querySelectorAll('.abertura__estrelas')]
  camadas.forEach((c) => (c.innerHTML = estrelas))

  const voo = el.querySelector('.abertura__voo')
  const foguete = el.querySelector('.abertura__foguete')
  const fogos = foguete.querySelector('.abertura__chama')
  const fumacas = el.querySelector('.abertura__fumacas')
  const H = () => innerHeight
  const base = () => H() * 0.8, topo = () => H() * 0.34
  const estado = { mostrado: 0, ceu: 0, vel: 0, y: base() }
  const pos = gsap.quickSetter(voo, 'y', 'px')
  const rot = gsap.quickSetter(foguete, 'rotation', 'deg')
  const ceuY = camadas.map((c) => gsap.quickSetter(c, 'y', 'px'))
  let fumacaT = 0

  function soltarFumaca(forte) {
    const f = document.createElement('i')
    fumacas.appendChild(f)
    const lado = (Math.random() - 0.5) * 40
    gsap.fromTo(f, { x: lado * 0.2, y: 70, scale: 0.6, opacity: 0.9 }, {
      x: lado, y: 70 + 60 + Math.random() * 80 + (forte ? 80 : 0), scale: 2.2 + Math.random() * 1.6, opacity: 0,
      duration: 1 + Math.random() * 0.5, ease: 'power2.out', onComplete: () => f.remove(),
    })
  }

  const inicio = performance.now()
  let final = false
  const tique = (t) => {
    // o número mostrado persegue o alvo (nunca desce) e anda devagar mesmo parado, até o alvo
    estado.mostrado = Math.min(alvo, estado.mostrado + Math.max(0.25, (alvo - estado.mostrado) * 0.06))
    pct.textContent = `${Math.round(estado.mostrado)}%`
    if (!final) {
      const y = base() + (topo() - base()) * (estado.mostrado / 100)
      estado.vel = estado.y - y
      estado.y = y
      pos(y)
      rot(Math.sin(t * 7) * 2.2 + estado.vel * -0.6)
    }
    estado.ceu = (estado.ceu + 0.6 + Math.max(0, estado.vel) * 3) % H()
    ceuY.forEach((f) => f(estado.ceu))
    gsap.set(fogos, { scaleY: Math.min(1.8, 0.85 + Math.random() * 0.3 + Math.max(0, estado.vel) * 0.05) })
    if (t - fumacaT > 0.07) { fumacaT = t; soltarFumaca(false) }
  }
  pos(estado.y)
  gsap.ticker.add(tique)

  await todas
  const falta = MINIMO - (performance.now() - inicio)
  if (falta > 0) await espera(falta)
  while (estado.mostrado < 99.5) await espera(30)

  final = true
  for (let i = 0; i < 6; i++) soltarFumaca(true)
  const subida = H() + el.querySelector('.abertura__fumaca').getBoundingClientRect().height + 8
  await gsap.timeline()
    .to(foguete, { rotation: 0, duration: 0.15 })
    .to(voo, { y: -H() * 0.4, duration: 0.75, ease: 'power3.in', onUpdate() { estado.vel = 14 } }, 0.05)
    .to(fogos, { scaleY: 1.7, duration: 0.3 }, 0.05)
    .to(el, { y: -subida, duration: 0.9, ease: 'power3.inOut' }, 0.35)
  gsap.ticker.remove(tique)
  el.remove()
}
