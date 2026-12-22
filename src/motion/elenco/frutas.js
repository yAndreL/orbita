/**
 * frutas.js — o cenário de fruta de cada sabor, desenhado por código no traço dos personagens: massas chapadas, ondas
 * brancas, pintinhas e tracinhos. As frutas não têm rosto. Coordenadas no quadro de 720 × 900 da metade da tela.
 */
import { emVolta } from './boneco-math.js'

const { sin, cos, PI } = Math
const f = (v) => Math.round(v * 10) / 10
const vai = (t, p, a = 0) => sin(2 * PI * (t / p - a))

/** Massa: curva fechada e macia que passa pelos pontos. */
export const massa = (pts, k = 1 / 6) => {
  const n = pts.length, q = (i) => pts[(i + n) % n]
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) * k)} ${f(b[1] + (c[1] - a[1]) * k)} ${f(c[0] - (e[0] - b[0]) * k)} ${f(c[1] - (e[1] - b[1]) * k)} ${f(c[0])} ${f(c[1])}` }
  return d + 'Z'
}
/** Linha macia pelos pontos (para riscos com espessura). */
const linha = (pts, k = 1 / 6) => {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i - 1] ?? pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] ?? c; d += `C${f(b[0] + (c[0] - a[0]) * k)} ${f(b[1] + (c[1] - a[1]) * k)} ${f(c[0] - (e[0] - b[0]) * k)} ${f(c[1] - (e[1] - b[1]) * k)} ${f(c[0])} ${f(c[1])}` }
  return d
}
const volta = (x, y, g, k = 1) => { const r = (g * PI) / 180, c = cos(r) * k, s = sin(r) * k; return ([a, b]) => [x + a * c - b * s, y + a * s + b * c] }
/** Círculo desenhado à mão: raios um pouco diferentes. */
const roda = (x, y, r, jeito = [1, 0.985, 1.012, 0.99, 1.008, 0.982, 1.006, 0.994]) => massa(jeito.map((j, i) => { const a = (2 * PI * i) / jeito.length; return [x + r * j * cos(a), y + r * j * sin(a)] }), 0.1725)
const pinga = (x, y, r) => `M${f(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const tracinhos = (lista, g, l) => { const r = (g * PI) / 180, dx = (cos(r) * l) / 2, dy = (sin(r) * l) / 2; return lista.map(([x, y]) => `M${f(x - dx)} ${f(y - dy)}L${f(x + dx)} ${f(y + dy)}`).join('') }
const estrela = (x, y, r) => { const q = r * 0.16; return `M${x} ${y - r}Q${x + q} ${y - q} ${x + r} ${y}Q${x + q} ${y + q} ${x} ${y + r}Q${x - q} ${y + q} ${x - r} ${y}Q${x - q} ${y - q} ${x} ${y - r}Z` }
const gota = (x, y, g, k = 1) => massa([[0, -34], [9, -12], [16, 10], [11, 28], [0, 33], [-11, 28], [-16, 10], [-9, -12]].map(volta(x, y, g, k)))
const folha = (x, y, g, k = 1) => { const p = volta(x, y, g, k); return [massa([[0, 0], [22, -34], [66, -52], [112, -44], [158, -8], [122, 18], [74, 26], [28, 20]].map(p)), linha([[8, -3], [52, -14], [92, -16], [128, -9]].map(p)), linha([[44, -13], [56, -32]].map(p)) + linha([[78, -16], [94, -33]].map(p)) + linha([[62, -15], [72, 6]].map(p))] }

/** Meia rodela: casca, miolo branco e gomos com canto redondo. */
function meiaRodela(x, y, r, g, n = 4) {
  const p = volta(x, y, g), arco = (R, y0 = 0) => { const pts = []; for (let i = 0; i <= 10; i++) { const a = (PI * i) / 10; pts.push([R * cos(a), y0 + R * sin(a)]) } return pts }
  const meia = (R, y0) => { const a = arco(R, y0).map(p); return linha(a, 0.17) + 'Z' }
  const gomos = Array.from({ length: n }, (_, i) => {
    const a0 = (PI * i) / n + 0.09, a1 = (PI * (i + 1)) / n - 0.09, am = (a0 + a1) / 2, R = r * 0.74, c = r * 0.17, e = r * 0.055
    const b = [cos(am) * c, sin(am) * c + e]
    const q = (a, k = 1) => [cos(a) * R * k, sin(a) * R * k + e]
    return massa([b, q(a0, 0.55), q(a0, 0.92), q(a0 + 0.1, 1), q(am, 1.03), q(a1 - 0.1, 1), q(a1, 0.92), q(a1, 0.55)].map(p), 0.13)
  }).join('')
  return [meia(r, 0), meia(r * 0.86, r * 0.0), gomos]
}

/* ————————————————————————————————— Limão: uma meia rodela perto do Tito ————————————————————————————————— */
export function rodela() {
  const [casca, miolo, gomos] = meiaRodela(0, 0, 92, 0)
  return {
    desenho: { cores: { casca: '#2C8A3E', creme: '#FDF3EB', polpa: '#D9EE5C', tinta: '#282A60' }, pecas: [
      ['r', 'casca', casca], ['r', 'creme', miolo], ['r', 'polpa', gomos], ['r', 'creme', tracinhos([[-44, 30], [38, 36]], 62, 12), 7],
      ['g1', 'creme', gota(-104, 78, 40, 0.62)], ['g2', 'creme', gota(8, 126, -4, 0.7)], ['g3', 'tinta', tracinhos([[104, 64], [118, 40]], 32, 18), 8],
    ] },
    esq: { ossos: { corpo: [null, [0, 30]] }, quadro: (t) => ({ pose: { corpo: { g: 9 * vai(t, 4.2), dy: 9 * vai(t, 3.1) } }, mods: { g1: emVolta([-60, 40], { sx: 1 + 0.12 * vai(t, 1.6) }), g2: emVolta([4, 60], { sx: 1 + 0.12 * vai(t, 1.6, 0.3) }) } }) },
  }
}

/* ————————————————————————————————— Laranja: as laranjas que o Pires veio buscar ————————————————————————————————— */
export function laranjas() {
  const [casca, miolo, gomos] = meiaRodela(344, 560, 200, -24, 5)
  const [f1, n1, r1] = folha(470, 96, -158, 1.05), [f2, n2, r2] = folha(486, 92, -24, 0.86)
  return {
    desenho: { cores: { casca: '#FB4D1E', sombra: '#E8362B', creme: '#FDF3DB', polpa: '#FFC72B', rosa: '#F43A6F', tinta: '#382688', folha: '#23935A', folhaB: '#157A52', azul: '#6583EB' }, pecas: [
      ['f2', 'folhaB', f2], ['f2', 'creme', n2 + r2, 5],
      ['inteira', 'casca', roda(500, 262, 176)],
      ['inteira', 'creme', massa([[330, 214], [392, 190], [446, 222], [508, 196], [570, 152], [636, 156], [652, 180], [592, 196], [540, 244], [474, 262], [408, 236], [348, 256], [324, 252]])],
      ['inteira', 'rosa', massa([[340, 338], [404, 318], [452, 350], [520, 332], [580, 288], [650, 296], [672, 268], [668, 320], [600, 338], [540, 386], [468, 396], [410, 366], [356, 368]])],
      ['inteira', 'creme', tracinhos([[590, 236], [622, 252], [586, 268], [622, 220], [652, 236]], -38, 13), 8],
      ['inteira', 'creme', tracinhos([[430, 404], [462, 416], [496, 418], [450, 432]], -14, 13), 8],
      ['cabo', 'tinta', linha([[486, 106], [480, 84], [492, 62]]), 15],
      ['f1', 'folha', f1], ['f1', 'creme', n1 + r1, 5],
      ['meia', 'casca', casca], ['meia', 'creme', miolo], ['meia', 'polpa', gomos],
      ['meia', 'creme', tracinhos([[294, 640], [316, 662], [416, 628], [430, 600]], 58, 14), 8], ['meia', 'casca', pinga(362, 668, 6) + pinga(384, 660, 6) + pinga(376, 680, 6)],
      ['p1', 'creme', gota(578, 536, -100, 1.05)], ['p2', 'rosa', gota(578, 634, -72, 0.9)], ['p3', 'creme', gota(484, 752, -40, 0.95)], ['p4', 'creme', gota(258, 806, 30, 0.8)],
      ['planeta', 'azul', roda(646, 786, 54)], ['planeta', 'creme', massa([[594, 772], [622, 760], [646, 774], [672, 758], [696, 764], [698, 782], [672, 780], [646, 798], [620, 782], [593, 792]])], ['aro', 'tinta', 'M572 812C604 824 696 788 720 754C734 734 706 730 686 738', 11],
      ['e1', 'creme', estrela(250, 330, 34)], ['e2', 'creme', estrela(676, 500, 26)], ['e3', 'creme', pinga(566, 480, 8) + pinga(590, 498, 6) + pinga(330, 130, 7)],
      ['estalo', 'tinta', tracinhos([[302, 178]], 28, 34) + tracinhos([[326, 128]], 54, 34), 12],
    ] },
    esq: {
      ossos: { corpo: [null, [440, 420]], inteira: ['corpo', [500, 262]], f1: ['inteira', [474, 98]], f2: ['inteira', [486, 94]], meia: ['corpo', [344, 620]], planeta: ['corpo', [646, 786]], aro: ['planeta', [646, 786]] },
      pele: { inteira: 'inteira', cabo: 'inteira', f1: 'f1', f2: 'f2', meia: 'meia', planeta: 'planeta', aro: 'aro', estalo: 'inteira' },
      quadro(t, dt, { ac }) {
        const pingo = (p, a) => emVolta(p, { sx: 1 + 0.14 * vai(t, 1.5, a), dx: 6 * vai(t, 1.5, a) })
        return {
          pose: { inteira: { g: 5 * vai(t, 4.4), dy: 14 * vai(t, 3.6) - 10 * ac }, f1: { g: 7 * vai(t, 2.2, 0.2) }, f2: { g: -7 * vai(t, 2.2, 0.3) }, meia: { g: 6 * vai(t, 4, 0.3) + 5 * ac, dy: 13 * vai(t, 3.2, 0.4) }, planeta: { dy: 9 * vai(t, 2.8) }, aro: { g: 9 * vai(t, 2.2) } },
          mods: { p1: pingo([444, 590], 0), p2: pingo([464, 624], 0.2), p3: pingo([424, 664], 0.4), p4: pingo([304, 720], 0.6), e1: emVolta([250, 330], { g: 12 * vai(t, 3), sx: 1 + 0.18 * vai(t, 2.3) }), e2: emVolta([676, 500], { g: 12 * vai(t, 3.4), sx: 1 + 0.18 * vai(t, 2.7, 0.4) }), estalo: emVolta([420, 220], { sx: 1 + 0.05 * vai(t, 1.1) }) },
        }
      },
    },
  }
}

/* ————————————————————————————————— Uva: um cacho perto do Bambo ————————————————————————————————— */
export function cachinho() {
  const [f1, n1, r1] = folha(-4, -92, -28, 0.62)
  const bagos = [[-52, -46, 'uva'], [0, -56, 'uvaB'], [50, -42, 'uva'], [-28, -4, 'uvaB'], [28, 0, 'uva'], [-2, 44, 'uva'], [-56, 6, 'uva'], [56, 10, 'uvaB'], [2, -14, 'uva']]
  return {
    desenho: { cores: { uva: '#5A2BB8', uvaB: '#43209A', creme: '#FCEFE2', folha: '#1F9A5F', tinta: '#33307B' }, pecas: [
      ['cabo', 'tinta', linha([[0, -84], [-6, -106], [6, -126]]), 11], ['folha', 'folha', f1], ['folha', 'creme', n1 + r1, 4],
      ...bagos.map(([x, y, cor]) => ['corpo', cor, roda(x, y, 33)]), ['corpo', 'creme', bagos.map(([x, y]) => `M${x - 17} ${y - 6}C${x - 15} ${y - 15} ${x - 8} ${y - 19} ${x} ${y - 19}`).join(''), 5],
    ] },
    esq: { ossos: { corpo: [null, [0, -120]], folha: ['corpo', [-4, -92]] }, pele: { folha: 'folha' }, quadro: (t) => ({ pose: { corpo: { g: 7 * vai(t, 3.4), dy: 6 * vai(t, 2.9, 0.2) }, folha: { g: 8 * vai(t, 2, 0.3) } } }) },
  }
}

/* ————————————————————————————————— Guaraná: o ramo e o fruto que a Zuzu chutou ————————————————————————————————— */
/** O fruto aberto: a casca racha em pontas, a polpa branca salta para fora e os caroços ficam espetados nela. */
const guarana = (nome, x, y, r, g, carocos = 1) => {
  const p = volta(x, y, g, r / 100)
  const caroco = ([a, b, k]) => [roda(...p([a, b]), (r / 100) * 27 * k), linha([[-17, -1], [-12, -12], [-1, -17]].map(([u, v]) => p([a + u * k, b + v * k])))]
  const c = (carocos === 1 ? [[2, 20, 1.3]] : [[-30, 34, 0.82], [36, 30, 0.82], [4, -8, 0.82]]).map(caroco)
  return [
    [nome, 'casca', roda(x, y, r)],
    [nome, 'escuro', massa([[-74, 38], [-62, 2], [-78, -28], [-34, -18], [-10, -58], [18, -24], [62, -36], [58, 4], [84, 34], [50, 62], [0, 82], [-48, 70]].map(p), 0.15)],
    [nome, 'creme', massa([[-62, 36], [-54, -4], [-20, -14], [2, -36], [28, -14], [56, 2], [68, 34], [38, 58], [0, 68], [-38, 60]].map(p))],
    [nome, 'caroco', c.map((q) => q[0]).join('')], [nome, 'creme', c.map((q) => q[1]).join(''), f(r * 0.05)],
    [nome, 'creme', linha([[-74, -44], [-52, -66], [-24, -80]].map(p)), f(r * 0.085)],
  ]
}
export function guaranas() {
  const [f1, n1, r1] = folha(500, 168, 168, 1.5), [f2, n2, r2] = folha(560, 112, 62, 1.25), [f3, n3, r3] = folha(600, 96, 196, 1.02)
  return {
    desenho: { cores: { casca: '#B80F38', escuro: '#65144A', creme: '#FDF0D8', caroco: '#2B0F33', lima: '#DCE115', azul: '#3C3998', cabo: '#65144A', amar: '#FDC708' }, pecas: [
      ['f3', 'azul', f3], ['f3', 'creme', n3 + r3, 5],
      ['ramo', 'cabo', linha([[750, 20], [650, 74], [560, 120], [488, 196], [452, 290]]), 22], ['ramo', 'cabo', linha([[560, 120], [592, 210], [604, 300]]), 18], ['ramo', 'cabo', linha([[504, 176], [400, 250], [336, 262]]), 15],
      ['f1', 'lima', f1], ['f1', 'cabo', n1 + r1, 6], ['f2', 'lima', f2], ['f2', 'cabo', n2 + r2, 6],
      ...guarana('g1', 596, 396, 112, -14), ...guarana('g2', 420, 384, 126, 12, 3), ...guarana('g3', 306, 268, 64, 24),
      ['zum', 'creme', tracinhos([[176, 704]], -30, 34) + tracinhos([[200, 752]], -30, 46) + tracinhos([[246, 784]], -30, 32), 13],
      ...guarana('bola', 300, 664, 86, -30),
      ['marte', 'casca', roda(610, 736, 96)], ['marte', 'escuro', roda(572, 706, 18) + roda(640, 768, 24) + roda(588, 784, 10) + roda(652, 694, 9)], ['marte', 'creme', linha([[530, 742], [556, 730], [586, 744], [614, 728], [640, 736], [668, 722], [694, 730]]), 9], ['marte', 'amar', tracinhos([[600, 700], [622, 690], [606, 716]], -28, 13), 8],
      ['e1', 'creme', estrela(228, 474, 32)], ['e2', 'creme', estrela(456, 600, 24)], ['e3', 'creme', pinga(420, 742, 8) + pinga(444, 760, 6) + pinga(700, 590, 7)],
    ] },
    esq: {
      ossos: { corpo: [null, [440, 420]], ramo: ['corpo', [740, 20]], f1: ['ramo', [500, 168]], f2: ['ramo', [560, 112]], f3: ['ramo', [600, 96]], g1: ['ramo', [600, 296]], g2: ['ramo', [456, 270]], g3: ['ramo', [350, 262]], bola: ['corpo', [300, 664]], marte: ['corpo', [610, 736]] },
      pele: { ramo: 'ramo', f1: 'f1', f2: 'f2', f3: 'f3', g1: 'g1', g2: 'g2', g3: 'g3', bola: 'bola', marte: 'marte' },
      quadro(t, dt, { ac }) {
        const z = 0.5 + 0.5 * vai(t, 1.9)
        return {
          pose: { ramo: { g: 1.8 * vai(t, 4.6) }, f1: { g: 6 * vai(t, 2.6) }, f2: { g: -6 * vai(t, 2.6, 0.2) }, f3: { g: 6 * vai(t, 2.6, 0.4) }, g1: { g: 6 * vai(t, 3.1) }, g2: { g: -6 * vai(t, 3.1, 0.15) }, g3: { g: 9 * vai(t, 2.4) }, bola: { g: 26 * vai(t, 3.8) + 30 * ac, dx: 22 * z + 20 * ac, dy: -20 * z - 16 * ac }, marte: { g: 7 * vai(t, 5), dy: 7 * vai(t, 3.3) } },
          mods: { zum: emVolta([130, 800], { sx: 0.94 + 0.12 * z }), e1: emVolta([228, 474], { g: 12 * vai(t, 3), sx: 1 + 0.18 * vai(t, 2.3) }), e2: emVolta([456, 600], { g: 12 * vai(t, 3.4), sx: 1 + 0.18 * vai(t, 2.7, 0.4) }) },
        }
      },
    },
  }
}
