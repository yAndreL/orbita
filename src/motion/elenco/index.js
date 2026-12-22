/** O elenco do hero: quem aparece em cada metade da tela, em que lugar do quadro de 720 × 900 e com que cenário. */
import { boneco } from './boneco.js'
import * as esqueletos from './esqueletos.js'
import * as frutas from './frutas.js'
import dTito from './desenhos/tito.json'
import dFaisca from './desenhos/faisca.json'
import dPires from './desenhos/pires.json'
import dLua from './desenhos/lua.json'
import dBambo from './desenhos/bambo.json'
import dZuzu from './desenhos/zuzu.json'

const DESENHOS = { tito: dTito, faisca: dFaisca, pires: dPires, lua: dLua, bambo: dBambo, zuzu: dZuzu }
const NS = 'http://www.w3.org/2000/svg'
const grupo = (svg, transform) => { const g = document.createElementNS(NS, 'g'); g.setAttribute('transform', transform); svg.appendChild(g); return g }

/** Monta as camadas de uma metade: [quem, transform] — personagem (desenho + esqueleto) ou cenário de fruta. */
const metade = (...camadas) => (svg) => {
  const quadros = camadas.map(([quem, onde]) => {
    const g = grupo(svg, onde)
    if (DESENHOS[quem]) return boneco(g, DESENHOS[quem], esqueletos[quem]())
    const { desenho, esq } = frutas[quem]()
    return boneco(g, desenho, esq)
  })
  return (t, dt, c) => quadros.forEach((q) => q(t, dt, c))
}

export const ELENCO = {
  faisca: metade(['faisca', 'translate(-62 112) scale(.56)']),
  tito: metade(['rodela', 'translate(424 776) rotate(14)'], ['tito', 'translate(94 66) scale(.545)']),
  pires: metade(['pires', 'translate(-62 110) scale(.56)']),
  laranjas: metade(['laranjas', 'translate(0 34)']),
  lua: metade(['lua', 'translate(-62 90) scale(.56)']),
  bambo: metade(['cachinho', 'translate(500 800)'], ['bambo', 'translate(778 60) scale(-.545 .545)']),
  zuzu: metade(['zuzu', 'translate(-58 160) scale(.55)']),
  guaranas: metade(['guaranas', '']),
}
export const PARES = { limao: ['faisca', 'tito'], laranja: ['pires', 'laranjas'], uva: ['lua', 'bambo'], guarana: ['zuzu', 'guaranas'] }
