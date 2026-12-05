/**
 * fit.js — faz cada [data-fit] ocupar a largura inteira do pai (títulos gigantes).
 * Mede o texto a 100px (o CSS deixa [data-fit] em width: max-content) e aplica o tamanho
 * proporcional. data-fit-max limita o tamanho em px. Elementos escondidos são pulados.
 */
export function ajustar(el) {
  const pai = el.parentElement
  if (!pai || el.offsetParent === null || !pai.clientWidth) return
  el.style.fontSize = '100px'
  const largura = el.getBoundingClientRect().width
  if (!largura) return
  const estilo = getComputedStyle(pai)
  const util = pai.clientWidth - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight)
  const max = parseFloat(el.dataset.fitMax) || Infinity
  el.style.fontSize = `${Math.min(max, Math.floor((util / largura) * 100 * 0.995 * 10) / 10)}px`
}

export function ajustarTudo(raiz = document) {
  raiz.querySelectorAll('[data-fit]').forEach(ajustar)
}
