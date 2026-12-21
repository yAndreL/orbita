/** O elenco: um par de personagens por sabor. Cada função desenha no SVG e devolve o quadro(t, dt, c). */
import { zuzu, tito } from './limao.js'
import { sol, jupi } from './laranja.js'
import { cacho, lua } from './uva.js'
import { rover, olhudo } from './guarana.js'

export const ELENCO = { zuzu, tito, sol, jupi, cacho, lua, rover, olhudo }
export const PARES = { limao: ['zuzu', 'tito'], laranja: ['sol', 'jupi'], uva: ['cacho', 'lua'], guarana: ['rover', 'olhudo'] }
