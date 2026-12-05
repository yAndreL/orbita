/** onde.js — formulário "Quero Órbita na minha cidade": valida (form-math.js) e confirma na tela. Nada é enviado. */
import { validarPedido } from './form-math.js'

export function montarOnde() {
  const form = document.querySelector('.pedido')
  const ok = form.querySelector('.pedido__ok')
  const campos = { cidade: form.querySelector('#pedido-cidade'), email: form.querySelector('#pedido-email') }

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const r = validarPedido({ cidade: campos.cidade.value, email: campos.email.value })
    for (const [nome, input] of Object.entries(campos)) {
      const erro = form.querySelector(`#erro-${nome}`)
      const caixa = input.closest('.campo')
      caixa.classList.remove('erro')
      erro.textContent = r.erros[nome] || ''
      if (r.erros[nome]) {
        input.setAttribute('aria-invalid', 'true')
        input.setAttribute('aria-describedby', erro.id)
        void caixa.offsetWidth
        caixa.classList.add('erro')
      } else {
        input.removeAttribute('aria-invalid')
        input.removeAttribute('aria-describedby')
      }
    }
    if (!r.ok) { (r.erros.cidade ? campos.cidade : campos.email).focus(); ok.hidden = true; return }
    ok.textContent = `Pedido anotado para ${r.dados.cidade}. Nesta demonstração nada é enviado, mas o Tito já marcou no mapa.`
    ok.hidden = false
    form.reset()
  })
}
