/** mapa.js — monta os cards da tela "Sabores" a partir dos dados, com o rótulo de cada lata. */
import { SABORES } from '../dados/sabores.js'

const medidor = (n) => Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? 'cheia' : ''}"></i>`).join('')

export function montarMapa(rotulos) {
  const lista = document.querySelector('[data-mapa]')
  lista.innerHTML = SABORES.map((s, i) => `
    <li class="planeta-card" style="--c-chao:${s.chao}">
      <div class="planeta-card__lado">
      <svg class="planeta-card__arte" viewBox="0 0 260 260" aria-hidden="true">
        <ellipse cx="130" cy="130" rx="128" ry="26" fill="none" stroke="var(--estrela)" stroke-width="12" transform="rotate(-16 130 130)"/>
        <circle cx="130" cy="130" r="86" fill="${s.tinta}"/>
        <circle cx="100" cy="104" r="16" fill="#fff" opacity=".14"/><circle cx="160" cy="160" r="10" fill="#fff" opacity=".14"/>
        <path d="M8 160 C60 190 240 120 252 100" fill="none" stroke="var(--estrela)" stroke-width="12" stroke-linecap="round" transform="rotate(-16 130 130)"/>
      </svg>
      <canvas class="planeta-card__lata" role="img" aria-label="Lata de ${s.nome} em 3D"></canvas>
      <div class="planeta-card__rotulo" role="img" aria-label="Lata de ${s.nome}" style="background-image:url(${rotulos[i].url})"></div>
      </div>
      <div class="planeta-card__texto">
        <p class="planeta-card__planeta">Planeta ${s.planeta}</p>
        <h2>${s.nome}</h2>
        <p>${s.frase}</p>
        <p>${s.notas}</p>
        <dl>
          <div><dt>Gás</dt><dd class="medidor" aria-label="${s.gas} de 5">${medidor(s.gas)}</dd></div>
          <div><dt>Doçura</dt><dd class="medidor" aria-label="${s.docura} de 5">${medidor(s.docura)}</dd></div>
        </dl>
      </div>
    </li>`).join('')
}
