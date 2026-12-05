/** rotas-math.js — lê a tela pedida no hash (testado em tests/rotas.test.js). */
export const TELAS = ['inicio', 'sabores', 'missao', 'onde']

export function lerRota(hash = '') {
  const nome = hash.replace(/^#/, '').split('/').filter(Boolean)[0]?.toLowerCase()
  return TELAS.includes(nome) ? nome : 'inicio'
}
