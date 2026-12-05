/** form-math.js — validação do pedido "quero Órbita na minha cidade". */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validarPedido({ cidade = '', email = '' } = {}) {
  const dados = { cidade: cidade.trim(), email: email.trim() }
  const erros = {}
  if (!dados.cidade) erros.cidade = 'Diga a cidade para onde o foguete vai.'
  if (!EMAIL.test(dados.email)) erros.email = 'Esse e-mail não parece completo. Exemplo: ana@exemplo.com'
  return { ok: Object.keys(erros).length === 0, erros, dados }
}
