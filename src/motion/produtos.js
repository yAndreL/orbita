/**
 * produtos.js — o carrossel "Sabores da casa": cada painel mostra só o nome e a foto da lata
 * (renderizada do modelo 3D). No hover ou foco, uma ilustração chapada do sabor aparece por três
 * círculos que crescem, e surgem os botões. Também põe as cópias do Tito (joguinho e Missão).
 */
import gsap from 'gsap'
import { SABORES } from '../dados/sabores.js'

function fundo(s, i) {
  // ilustração chapada: céu do sabor, planeta grande, a fruta repetida e estrelas
  const fruta = document.querySelector(`.fruta__item[data-fruta="${i}"]`)?.innerHTML ?? ''
  const frutas = [[70, 120, 0.42, -12], [420, 90, 0.5, 14], [60, 560, 0.55, 8], [430, 600, 0.38, -20], [250, 760, 0.3, 30]]
    .map(([x, y, k, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k}) translate(-130 -130)">${fruta}</g>`).join('')
  return `<svg viewBox="0 0 560 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><clipPath id="bolhas-${i}"><circle class="bolha" cx="80%" cy="50%" r="0"/><circle class="bolha" cx="60%" cy="80%" r="0"/><circle class="bolha" cx="40%" cy="20%" r="0"/></clipPath></defs>
    <g clip-path="url(#bolhas-${i})">
      <rect width="560" height="900" fill="${s.claro}"/>
      <circle cx="280" cy="480" r="250" fill="${s.chao}"/>
      <g transform="translate(280 480) rotate(-16)"><ellipse rx="330" ry="56" fill="none" stroke="#FFD447" stroke-width="22"/></g>
      ${frutas}
    </g>
  </svg>`
}

export function montarProdutos({ fotos }) {
  const trilho = document.querySelector('[data-produtos]')
  trilho.innerHTML = SABORES.map((s, i) => `
    <li class="produto" style="--p-chao:${s.chao};--p-tinta:${s.tinta}">
      <a href="#/sabores" aria-label="Conhecer o sabor ${s.nome}">
        <div class="produto__fundo">${fundo(s, i)}</div>
        <h3>${s.nome}</h3>
        <div class="produto__foto" style="background-image:url(${fotos[i]})" role="img" aria-label="Lata de ${s.nome}"></div>
        <div class="produto__botoes" aria-hidden="true"><span>Conhecer o sabor</span><span>Onde achar</span></div>
      </a>
    </li>`).join('')

  trilho.querySelectorAll('.produto a').forEach((a) => {
    const bolhas = a.querySelectorAll('.bolha')
    const abrir = (sim) => gsap.to(bolhas, { attr: { r: sim ? '68%' : '0%' }, duration: sim ? 0.7 : 0.4, ease: sim ? 'power3.out' : 'power2.in', stagger: sim ? 0.07 : 0, overwrite: true })
    a.addEventListener('pointerenter', () => abrir(true))
    a.addEventListener('pointerleave', () => abrir(false))
    a.addEventListener('focus', () => abrir(true))
    a.addEventListener('blur', () => abrir(false))
  })
  document.querySelectorAll('[data-trilho]').forEach((b) => b.addEventListener('click', () => {
    const passo = trilho.querySelector('.produto').getBoundingClientRect().width
    trilho.scrollBy({ left: passo * Number(b.dataset.trilho), behavior: 'smooth' })
  }))

  const tito = document.querySelector('.arte--tito .tito')
  document.querySelectorAll('[data-copia-tito], .missao__tito').forEach((lugar) => {
    const copia = tito.cloneNode(true)
    copia.setAttribute('aria-hidden', 'true')
    copia.removeAttribute('role')
    lugar.appendChild(copia)
  })
}
