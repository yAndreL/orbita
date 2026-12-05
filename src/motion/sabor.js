/** sabor.js — pinta a página com as cores de um sabor (chão, tinta do sabor, claro). */
import { SABORES } from '../dados/sabores.js'

const raiz = document.documentElement
let atual = 0

export const saborAtualIndice = () => atual

export function aplicarSabor(i) {
  atual = i
  const s = SABORES[i]
  raiz.style.setProperty('--chao', s.chao)
  raiz.style.setProperty('--sabor-tinta', s.tinta)
  raiz.style.setProperty('--sabor-claro', s.claro)
}

/** Telas fora do início têm o próprio chão; as cores de acento continuam as do último sabor. */
export function aplicarChao(cor) {
  raiz.style.setProperty('--chao', cor)
}
