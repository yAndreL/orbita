/**
 * fotos.js — espaços de foto ([data-foto="nome"]): usa public/img/fotos/nome.webp (ou .jpg)
 * se ele estiver listado em fotos.json. Enquanto a foto não existe, mostra a lata renderizada sobre a cor do sabor.
 * Também mexe um pouco as polaroides da faixa amarela com a rolagem.
 */
import gsap from 'gsap'
import { SABORES } from '../dados/sabores.js'

// public/img/fotos/fotos.json lista os arquivos que existem (ex.: ["janela-1.webp"]): uma requisição só, sem 404
async function listaDeFotos() {
  try { const r = await fetch('./img/fotos/fotos.json', { cache: 'no-cache' }); return r.ok ? await r.json() : [] } catch { return [] }
}

export async function montarFotos({ fotosDeitadas, reduzido }) {
  const lista = await listaDeFotos()
  for (const fig of document.querySelectorAll('[data-foto]')) {
    const s = +fig.dataset.sabor
    const img = fig.firstElementChild
    fig.style.setProperty('--j-chao', SABORES[s].chao)
    const arquivo = lista.find((a) => a.replace(/\.\w+$/, '') === fig.dataset.foto)
    const achou = arquivo ? `./img/fotos/${arquivo}` : null
    if (achou) { img.style.backgroundImage = `url(${achou})`; fig.classList.remove('sem-foto') }
    else { img.style.backgroundImage = `url(${fotosDeitadas[s]})`; fig.classList.add('sem-foto') }
  }
  if (reduzido) return
  document.querySelectorAll('.polaroide').forEach((p, i) => {
    gsap.fromTo(p, { yPercent: 18 + i * 6, rotation: i % 2 ? 8 : -8 }, {
      yPercent: -14 - i * 4, rotation: i % 2 ? 16 : -14, ease: 'none',
      scrollTrigger: { trigger: '.faixa', start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })
}
