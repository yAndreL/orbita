/**
 * produtos.js — o carrossel "Sabores da casa" (um painel por sabor, com a lata em 2D), as latinhas
 * das duas janelas e as cópias do Tito (janela, joguinho, Missão).
 */
import { SABORES } from '../dados/sabores.js'

export function montarProdutos(rotulos) {
  const trilho = document.querySelector('[data-produtos]')
  trilho.innerHTML = SABORES.map((s, i) => `
    <li class="produto" style="--p-chao:${s.chao};--p-tinta:${s.tinta}">
      <a href="#/sabores">
        <h3>${s.nome}</h3>
        <div class="produto__planeta"></div>
        <div class="latinha" style="background-image:url(${rotulos[i].url})" role="img" aria-label="Lata de ${s.nome}"></div>
        <p>Planeta ${s.planeta}</p>
      </a>
    </li>`).join('')
  document.querySelectorAll('[data-trilho]').forEach((b) => b.addEventListener('click', () => {
    const passo = trilho.querySelector('.produto').getBoundingClientRect().width
    trilho.scrollBy({ left: passo * Number(b.dataset.trilho), behavior: 'smooth' })
  }))

  document.querySelectorAll('.janelas .latinha').forEach((l) => (l.style.backgroundImage = `url(${rotulos[+l.dataset.sabor].url})`))

  const tito = document.querySelector('.arte--tito .tito')
  document.querySelectorAll('[data-copia-tito], .missao__tito').forEach((lugar) => {
    const copia = tito.cloneNode(true)
    copia.setAttribute('aria-hidden', 'true')
    copia.removeAttribute('role')
    lugar.appendChild(copia)
  })
}
