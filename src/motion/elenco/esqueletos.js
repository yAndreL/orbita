/**
 * esqueletos.js — ossos, pele e movimento de cada personagem. As coordenadas são as do desenho original (1254 × 1254).
 * Os ângulos são em graus; com todos em zero, o desenho é o original. `c.ac` (0 a 1) é o gesto maior de cada um.
 */
import { emVolta, vezes, Mola, suave, limitar } from './boneco-math.js'

const { sin, cos, abs, PI } = Math
/** Onda de período `p` segundos; `a` atrasa (em fração de volta). */
const vai = (t, p, a = 0) => sin(2 * PI * (t / p - a))
/** Sobe e some, em laço: para pingos e tracinhos que nascem perto e se afastam. */
const nasce = (t, p, a = 0) => (((t / p - a) % 1) + 1) % 1
/** Tracinhos de surpresa: crescem a partir de um ponto. */
const estala = (p, k) => emVolta(p, { sx: 1 + 0.16 * k })
/** Olho que pisca e pupila que olha: devolve as duas peças. */
const olho = (centro, abre, dx, dy) => { const m = emVolta(centro, { sx: 1, sy: Math.max(0.06, abre) }); return [m, vezes(m, [1, 0, 0, 1, dx, dy])] }
const brilha = (p, t, per, a) => emVolta(p, { g: 10 * vai(t, per * 1.7, a), sx: 1 + 0.2 * vai(t, per, a) })

/* ————————————————————————————————— Limão ————————————————————————————————— */

/** Faísca, o foguete: corre no ar, com o corpo entortando a cada passada e o fogo tremendo atrás. */
export function faisca() {
  const P = 1.24, ponta = new Mola(0, 90, 7)
  return {
    ossos: {
      corpo: [null, [617, 617]], meio: ['corpo', [643, 584]], ponta: ['meio', [863, 182]],
      ombroE: ['meio', [552, 383]], cotoveloE: ['ombroE', [428, 293]], maoE: ['cotoveloE', [347, 363]],
      ombroD: ['meio', [876, 480]], cotoveloD: ['ombroD', [987, 461]], maoD: ['cotoveloD', [1038, 383]],
      quadrilE: ['corpo', [576, 863]], joelhoE: ['quadrilE', [555, 974]], peE: ['joelhoE', [448, 1045]],
      quadrilD: ['corpo', [643, 837]], joelhoD: ['quadrilD', [798, 863]], peD: ['joelhoD', [899, 974]],
      asaE: ['corpo', [539, 519]], asaD: ['corpo', [792, 694]],
    },
    membros: {
      espinha: { eixo: [[519, 798], [643, 584], [733, 402], [818, 247], [863, 182], [941, 117], [1077, 75]], ossos: ['corpo', 'meio', 'ponta'], juntas: [1, 4], folga: [190, 95] },
      bracoE: { eixo: [[571, 415], [552, 370], [506, 312], [428, 293], [370, 325], [344, 363], [305, 428]], ossos: ['meio', 'ombroE', 'cotoveloE', 'maoE'], juntas: [1, 3, 5], folga: [26, 60, 18] },
      bracoD: { eixo: [[850, 477], [886, 484], [935, 488], [993, 458], [1029, 396], [1042, 312]], ossos: ['meio', 'ombroD', 'cotoveloD', 'maoD'], juntas: [1, 3, 4], folga: [26, 45, 18] },
      pernaE: { eixo: [[579, 837], [576, 883], [565, 954], [519, 1013], [448, 1048], [389, 1077]], ossos: ['corpo', 'quadrilE', 'joelhoE', 'peE'], juntas: [1, 3, 4], folga: [26, 50, 18] },
      pernaD: { eixo: [[604, 844], [649, 834], [720, 828], [798, 863], [863, 928], [902, 980], [974, 1051]], ossos: ['corpo', 'quadrilD', 'joelhoD', 'peD'], juntas: [1, 3, 5], folga: [26, 60, 18] },
    },
    pele: {
      corpo: ['espinha'], manchaB: ['espinha'], pintas: ['espinha'], ponta: ['espinha'], neve: ['espinha'], linhas: ['espinha'], marcas: ['espinha'],
      olhoE: ['espinha'], pupilaE: ['espinha'], olhoD: ['espinha'], pupilaD: ['espinha'], bochechas: ['espinha'], boca: ['espinha'],
      bracoE: ['bracoE'], luvaE: 'maoE', luvaET: 'maoE', bracoD: ['bracoD'], luvaD: 'maoD', luvaDT: 'maoD',
      asaE: 'asaE', asaET: 'asaE', asaD: 'asaD', asaDT: 'asaD',
      pernaE: ['pernaE'], meiaE: ['pernaE'], sapatoE: 'peE', solaE: 'peE', sapatoET: 'peE',
      pernaD: ['pernaD'], meiaD: ['pernaD'], sapatoD: 'peD', solaD: 'peD', sapatoDT: 'peD',
    },
    ondulam: ['fogo', 'fogoM'],
    recortes: { pupilaE: 'olhoE', pupilaD: 'olhoD' },
    quadro(t, dt, { olhar, ac, pisca }) {
      const p = P, k = 1 + ac * 0.5, v = vai(t, p), q = vai(t, p, 0.25), pulo = abs(vai(t, p, 0.1))
      const fogo = (forca) => (x, y) => { // o fogo balança mais quanto mais longe do cinto
        const u = limitar((([389, 779][0] - x) * 0.86 + (y - [389, 779][1]) * 0.5) / 330), a = 30 * u * u * k * forca
        return [a * (0.5 * sin(t * 11 - u * 5) - u * 0.9 * ac), a * sin(t * 9 - u * 6 + 1)]
      }
      const pingo = (centro, a) => { const u = nasce(t, 1.3, a); return emVolta(centro, { dx: -70 * u + 24, dy: 26 * u - 9, sx: suave(u * 4) * suave((1 - u) * 2.4) }) }
      const [oE, puE] = olho([722, 345], pisca(0), olhar[0] * 9 - 3, olhar[1] * 12), [oD, puD] = olho([822, 299], pisca(1), olhar[0] * 8 - 3, olhar[1] * 12)
      return {
        pose: {
          corpo: { g: 1.6 * q - 3 * ac, dx: 5 * v + 16 * ac, dy: 10 - 24 * pulo - 10 * ac }, meio: { g: 3 * vai(t, p, 0.12) + 2 * ac }, ponta: { g: ponta.passo(9 * vai(t, p, 0.2) - 10 * ac, dt) },
          ombroE: { g: -11 * v * k }, cotoveloE: { g: -9 * vai(t, p, 0.1) * k }, maoE: { g: -12 * vai(t, p, 0.18) },
          ombroD: { g: 10 * v * k }, cotoveloD: { g: 12 * vai(t, p, 0.1) * k }, maoD: { g: 10 * vai(t, p, 0.18) },
          quadrilE: { g: 9 * v * k }, joelhoE: { g: 12 * vai(t, p, 0.14) * k }, peE: { g: 9 * vai(t, p, 0.24) },
          quadrilD: { g: -9 * v * k }, joelhoD: { g: -9 * vai(t, p, 0.14) * k }, peD: { g: -9 * vai(t, p, 0.24) },
          asaE: { g: 3.5 * vai(t, p, 0.3) }, asaD: { g: -3.5 * vai(t, p, 0.3) },
        },
        mods: {
          olhoE: oE, pupilaE: puE, olhoD: oD, pupilaD: puD, zum: estala([714, 227], vai(t, p / 2)),
          gotas1: pingo([201, 665], 0), gotas2: pingo([123, 769], 0.36), gotas3: pingo([221, 1035], 0.68),
        },
        ondas: { fogo: fogo(1), fogoM: fogo(0.8) },
      }
    },
  }
}

/** Tito, o astronauta: boia sem gravidade, nada com as pernas e acena com a mão solta. */
export function tito() {
  return {
    ossos: {
      solto: [null, [617, 649]], corpo: ['solto', [519, 682]], cabeca: ['corpo', [389, 513]], lingua: ['cabeca', [350, 406]],
      ombroD: ['corpo', [571, 454]], cotoveloD: ['ombroD', [707, 338]], maoD: ['cotoveloD', [844, 260]],
      ombroE: ['corpo', [260, 552]], cotoveloE: ['ombroE', [110, 733]], maoE: ['cotoveloE', [227, 714]],
      quadrilD: ['corpo', [707, 688]], joelhoD: ['quadrilD', [902, 474]], peD: ['joelhoD', [967, 649]],
      quadrilE: ['corpo', [493, 805]], joelhoE: ['quadrilE', [279, 974]], peE: ['joelhoE', [435, 1071]],
      anelzinho: ['solto', [915, 967]],
    },
    membros: {
      bracoD: { eixo: [[513, 519], [584, 461], [656, 396], [714, 331], [785, 279], [850, 256], [941, 195]], ossos: ['corpo', 'ombroD', 'cotoveloD', 'maoD'], juntas: [1, 3, 5], folga: [60, 70, 30] },
      bracoE: { eixo: [[279, 539], [234, 558], [143, 630], [107, 707], [149, 753], [221, 720], [312, 688]], ossos: ['corpo', 'ombroE', 'cotoveloE', 'maoE'], juntas: [1, 3, 5], folga: [30, 60, 22] },
      pernaD: { eixo: [[584, 746], [701, 701], [772, 584], [844, 493], [915, 474], [954, 552], [970, 656], [1038, 714]], ossos: ['corpo', 'quadrilD', 'joelhoD', 'peD'], juntas: [1, 4, 6], folga: [85, 80, 24] },
      pernaE: { eixo: [[513, 795], [474, 824], [363, 889], [279, 967], [312, 1045], [422, 1071], [519, 1097]], ossos: ['corpo', 'quadrilE', 'joelhoE', 'peE'], juntas: [1, 3, 5], folga: [34, 80, 24] },
      lingua: { eixo: [[350, 389], [350, 408], [349, 448]], ossos: ['cabeca', 'lingua'], juntas: [1], folga: [8] },
    },
    pele: {
      estrelas: 'solto', estrela2: 'solto', pontos: 'solto', planeta: 'solto', anelzinho: 'anelzinho',
      tronco: ['bracoD'], ondaD: ['bracoD'], punhoD: 'maoD', maoD: 'maoD', oi: 'maoD', tracos: ['bracoD'],
      calca: ['pernaD'], calcaT: ['pernaD'], sapatoD: 'peD', solaD: 'peD', botaoD: 'peD',
      pernaE: ['pernaE'], pernaET: ['pernaE'], sapatoE: 'peE', solaE: 'peE', botaoE: 'peE',
      bracoE: ['bracoE'], bracoET: ['bracoE'], maoE: 'maoE', dedosE: 'maoE', punhoE: 'maoE',
      ...Object.fromEntries(['capacete', 'faixa', 'viseira', 'reflexo', 'olhoE', 'olhoD', 'bochechas', 'fone', 'foneT', 'ar'].map((k) => [k, 'cabeca'])),
      boca: ['lingua'], lingua: ['lingua'],
    },
    quadro(t, dt, { olhar, ac }) {
      const p = 4.6, v = vai(t, p), aceno = vai(t, 0.82)
      const riso = 1 + 0.12 * ac * vai(t, 0.4)
      return {
        pose: {
          corpo: { g: 3.2 * vai(t, p, 0.2) - 4 * ac, dy: 17 * v, dx: 7 * vai(t, p * 2) }, cabeca: { g: 3.6 * vai(t, p, 0.36) + 3 * ac * aceno, dx: olhar[0] * 3, dy: olhar[1] * 3 },
          lingua: { g: 13 * vai(t, 1.1), sy: 1 + 0.25 * ac + 0.08 * vai(t, 0.7), sx: 1 },
          ombroD: { g: 5 * vai(t, p, 0.1) - 9 * ac }, cotoveloD: { g: 6 * vai(t, p, 0.25) + 5 * ac * vai(t, 0.82, 0.8) }, maoD: { g: (5 + 15 * ac) * aceno + 4 * vai(t, p, 0.4) },
          ombroE: { g: 4 * vai(t, p, 0.5) }, cotoveloE: { g: 6 * vai(t, p, 0.6) }, maoE: { g: 7 * vai(t, p, 0.72) },
          quadrilD: { g: 5 * vai(t, p, 0.05) - 3 * ac }, joelhoD: { g: 9 * vai(t, p, 0.2) }, peD: { g: 9 * vai(t, p, 0.34) },
          quadrilE: { g: -5 * vai(t, p, 0.05) }, joelhoE: { g: -9 * vai(t, p, 0.2) }, peE: { g: -10 * vai(t, p, 0.34) },
          anelzinho: { g: 7 * vai(t, 3.4) },
        },
        mods: {
          ar: estala([260, 214], vai(t, 1.1)), oi: estala([922, 195], vai(t, 0.82, 0.25) * (0.5 + ac)),
          olhoE: emVolta([326, 363], { sx: riso }), olhoD: emVolta([396, 339], { sx: riso }),
          estrelas: brilha([623, 173], t, 2.6, 0), estrela2: brilha([990, 1105], t, 3.1, 0.4),
        },
      }
    },
  }
}

/* ————————————————————————————————— Laranja ————————————————————————————————— */

/** Pires, o disco voador: paira, a antena chicoteia, um braço acena e a garra abre e fecha. */
export function pires() {
  const a1 = new Mola(0, 110, 6), a2 = new Mola(0, 80, 5)
  return {
    cores: { antena: '#6583EB', maoD: '#6583EB', jato: '#FDF3DB' },
    ossos: {
      corpo: [null, [613, 649]], cupula: ['corpo', [552, 623]],
      ant1: ['cupula', [454, 295]], ant2: ['ant1', [395, 248]], ant3: ['ant2', [436, 156]],
      ombroD: ['corpo', [957, 506]], cotoveloD: ['ombroD', [1120, 389]], maoD: ['cotoveloD', [1081, 263]],
      ombroE: ['corpo', [276, 828]], cotoveloE: ['ombroE', [273, 1032]], punhoE: ['cotoveloE', [467, 1045]],
      garraA: ['punhoE', [552, 1071]], garraB: ['punhoE', [552, 1090]],
    },
    membros: {
      antena: { eixo: [[493, 325], [448, 289], [393, 247], [436, 156], [331, 121], [279, 110]], ossos: ['cupula', 'ant1', 'ant2', 'ant3'], juntas: [1, 2, 3], folga: [8, 10, 10] },
      bracoD: { eixo: [[944, 519], [974, 490], [1064, 441], [1123, 389], [1116, 312], [1081, 263], [1038, 214]], ossos: ['corpo', 'ombroD', 'cotoveloD', 'maoD'], juntas: [1, 3, 5], folga: [28, 85, 16] },
      bracoE: { eixo: [[286, 811], [273, 844], [230, 948], [273, 1032], [350, 1013], [422, 996], [474, 1051], [539, 1081]], ossos: ['corpo', 'ombroE', 'cotoveloE', 'punhoE'], juntas: [1, 3, 6], folga: [22, 100, 40] },
      garraA: { eixo: [[519, 1079], [552, 1064], [584, 1032], [639, 1022], [711, 1077]], ossos: ['punhoE', 'garraA'], juntas: [1], folga: [18] },
      garraB: { eixo: [[519, 1083], [552, 1103], [578, 1149], [630, 1178], [694, 1149]], ossos: ['punhoE', 'garraB'], juntas: [1], folga: [18] },
    },
    pele: {
      antena: ['antena'], bola: 'ant3', sinal: 'ant3', no: 'cupula',
      ...Object.fromEntries(['vidroB', 'vidro', 'brilho', 'suco', 'olhoE', 'olhoD', 'boca', 'bochechas', 'nariz', 'zum'].map((k) => [k, 'cupula'])),
      bracoD: ['bracoD'], aneis: ['bracoD'], maoD: 'maoD',
      bracoE: ['bracoE'], bracoET: ['bracoE'], pino: 'punhoE', pinoM: 'punhoE', garra: ['garraA', 'garraB'],
    },
    ondulam: ['suco'],
    quadro(t, dt, { olhar, ac, pisca }) {
      const p = 3.8, v = vai(t, p), abre = 6 * vai(t, 1.9) + 5 - 20 * suave(ac * 1.2)
      const m1 = a1.passo(8 * vai(t, p, 0.2) + 10 * ac * vai(t, 0.5), dt), m2 = a2.passo(m1 * 1.4, dt)
      const ox = olhar[0] * 10, oy = olhar[1] * 8, cara = (k) => [1, 0, 0, 1, ox * k, oy * k]
      const [oE] = olho([537, 443], pisca(0), 0, 0), [oD] = olho([657, 380], pisca(1), 0, 0)
      const luz = (i) => 1 + 0.12 * vai(t, 1.5, i / 3)
      const jorra = nasce(t, 1.3)
      return {
        pose: {
          corpo: { g: 3.2 * vai(t, p, 0.24) - 3 * ac, dy: 18 * v, dx: 8 * vai(t, p * 2, 0.1) }, cupula: { g: 1.8 * vai(t, p, 0.4) },
          ant1: { g: m1 * 0.6 }, ant2: { g: m2 * 0.8 }, ant3: { g: -m2 * 0.9 },
          ombroD: { g: 5 * vai(t, p, 0.1) }, cotoveloD: { g: 8 * vai(t, 1.9, 0.2) * (0.6 + ac * 0.6) }, maoD: { g: 13 * vai(t, 1.9, 0.36) },
          ombroE: { g: 5 * vai(t, p, 0.3) }, cotoveloE: { g: 6 * vai(t, p, 0.42) - 5 * ac }, punhoE: { g: 7 * vai(t, p, 0.55) },
          garraA: { g: -abre }, garraB: { g: abre },
        },
        mods: {
          olhoE: vezes(cara(1.2), oE), olhoD: vezes(cara(1.2), oD), nariz: cara(1.5), boca: vezes(cara(1.1), emVolta([623, 464], { sx: 1 + 0.1 * ac })), bochechas: cara(0.8),
          luzes: emVolta([600, 691], { sx: 1, dy: 0 }), luzesM: emVolta([600, 691], { sx: luz(0) * 0.02 + 0.98 }),
          sinal: estala([279, 110], vai(t, 0.9)), zum: estala([688, 402], vai(t, 1.2)),
          jato: emVolta([720, 766], { sx: 0.9 + 0.16 * sin(jorra * PI), dy: 14 * jorra }),
        },
        ondas: { suco: (x, y) => [0, limitar(([519, 623][1] - y) / 60) * 5 * sin(x * 0.03 - t * 3)] }, // o suco balança dentro da cúpula
      }
    },
  }
}

/* ————————————————————————————————— Uva ————————————————————————————————— */

/** Lua: sentada de lado, queixo na mão, balança as pernas e fecha o olho de sono. */
export function lua() {
  return {
    cores: { pernaE: '#4A2A9E', pernaD: '#3A1F85' },
    ossos: {
      solto: [null, [617, 584]], corpo: ['solto', [584, 649]], nariz: ['corpo', [454, 441]], ponta: ['corpo', [584, 123]], maoD: ['corpo', [876, 506]],
      joelhoE: ['corpo', [649, 720]], peE: ['joelhoE', [587, 915]], joelhoD: ['corpo', [824, 688]], peD: ['joelhoD', [905, 792]],
    },
    membros: {
      crista: { eixo: [[363, 584], [286, 363], [363, 214], [493, 123], [584, 91], [727, 81]], ossos: ['corpo', 'ponta'], juntas: [3], folga: [150] },
      nariz: { eixo: [[389, 448], [454, 445], [519, 448], [617, 448]], ossos: ['corpo', 'nariz'], juntas: [1], folga: [34] },
      bracoD: { eixo: [[610, 584], [701, 519], [798, 474], [870, 500], [883, 617]], ossos: ['corpo', 'maoD'], juntas: [3], folga: [70] },
      pernaE: { eixo: [[519, 792], [578, 727], [639, 682], [659, 733], [643, 824], [587, 915], [532, 993]], ossos: ['corpo', 'joelhoE', 'peE'], juntas: [3, 5], folga: [50, 26] },
      pernaD: { eixo: [[649, 772], [733, 720], [805, 675], [844, 707], [905, 792], [987, 857]], ossos: ['corpo', 'joelhoD', 'peD'], juntas: [3, 4], folga: [45, 26] },
    },
    pele: {
      ...Object.fromEntries(['estrela1', 'estrela2', 'estrela3', 'orbita1', 'orbita2', 'pontos1', 'pontos2'].map((k) => [k, 'solto'])),
      corpo: ['crista'], sardas: ['crista'], nuvens: ['crista'], nariz: ['nariz'],
      bracoD: ['bracoD'], dedosD: ['bracoD'],
      pernaE: ['pernaE'], canoE: 'peE', canoET: 'peE', botaE: 'peE', botaET: 'peE',
      pernaD: ['pernaD'], canoD: 'peD', canoDT: 'peD', botaD: 'peD', botaDT: 'peD',
    },
    recortes: { branco: 'olho', pupila: 'olho' },
    quadro(t, dt, { olhar, ac, pisca }) {
      const p = 5.2, v = vai(t, p), sono = suave(ac * 1.3), fecha = Math.max(sono, 1 - pisca(0))
      const desce = emVolta([358, 445], { sx: 1, sy: 1 - 0.82 * fecha }) // a pálpebra é a cor de baixo: o branco e os cílios descem
      const batuque = Math.max(0, vai(t, 1.3)) ** 3 * (vai(t, 6.5) > -0.2 ? 1 : 0)
      return {
        pose: {
          corpo: { g: 2.6 * v + 1.5 * sono, dy: 11 * vai(t, p, 0.2) + 6 * sono }, ponta: { g: 3 * vai(t, p, 0.14) + 3 * sono },
          nariz: { g: 4 * vai(t, p, 0.3) + 5 * sono, sx: 1 + 0.05 * vai(t, p / 2) }, maoD: { g: -9 * batuque },
          joelhoE: { g: 9 * vai(t, 2.6) }, peE: { g: 9 * vai(t, 2.6, 0.16) }, joelhoD: { g: -8 * vai(t, 2.6, 0.08) }, peD: { g: -9 * vai(t, 2.6, 0.24) },
        },
        mods: {
          branco: desce, pupila: vezes(desce, [1, 0, 0, 1, (olhar[0] * 8 - 6) * (1 - fecha), 0]),
          boca: emVolta([406, 532], { sx: 1 + 0.06 * v }),
          estrela1: brilha([792, 245], t, 3, 0), estrela2: brilha([112, 531], t, 2.4, 0.3), estrela3: brilha([1035, 654], t, 2.8, 0.6),
          orbita1: [1, 0, 0, 1, 7 * vai(t, p), 4 * v], orbita2: [1, 0, 0, 1, -7 * vai(t, p), 4 * v], pontos1: [1, 0, 0, 1, 12 * vai(t, p), 4 * v], pontos2: [1, 0, 0, 1, -12 * vai(t, p), 4 * v],
        },
      }
    },
  }
}

/** Bambo, o planeta: corre no ar e rebola o próprio anel. O anel tem a metade de trás e a da frente. */
export function bambo() {
  return {
    ossos: {
      corpo: [null, [584, 584]], anel: ['corpo', [587, 662]],
      ombroE: ['corpo', [384, 506]], cotoveloE: ['ombroE', [214, 292]], maoE: ['cotoveloE', [292, 188]],
      ombroD: ['corpo', [922, 480]], cotoveloD: ['ombroD', [1116, 376]], maoD: ['cotoveloD', [1110, 545]],
      quadrilE: ['corpo', [422, 909]], joelhoE: ['quadrilE', [312, 889]], peE: ['joelhoE', [273, 974]],
      quadrilD: ['corpo', [753, 889]], joelhoD: ['quadrilD', [753, 974]], peD: ['joelhoD', [698, 1077]],
    },
    membros: {
      bracoE: { eixo: [[383, 552], [384, 493], [357, 415], [260, 357], [212, 292], [240, 221], [292, 185], [344, 123]], ossos: ['corpo', 'ombroE', 'cotoveloE', 'maoE'], juntas: [1, 4, 6], folga: [50, 90, 20] },
      bracoD: { eixo: [[883, 513], [928, 480], [1000, 402], [1103, 370], [1162, 428], [1116, 552], [1103, 623]], ossos: ['corpo', 'ombroD', 'cotoveloD', 'maoD'], juntas: [1, 3, 5], folga: [50, 90, 22] },
      pernaE: { eixo: [[435, 889], [415, 928], [383, 935], [312, 889], [266, 928], [276, 980], [208, 1026]], ossos: ['corpo', 'quadrilE', 'joelhoE', 'peE'], juntas: [1, 3, 5], folga: [34, 45, 22] },
      pernaD: { eixo: [[740, 850], [759, 889], [772, 935], [740, 993], [701, 1032], [696, 1071], [759, 1110]], ossos: ['corpo', 'quadrilD', 'joelhoD', 'peD'], juntas: [1, 3, 5], folga: [34, 45, 22] },
    },
    pele: {
      anelT: 'anel', anelTV: 'anel', anelF: 'anel', anelFV: 'anel', anelR: 'anel',
      bracoE: ['bracoE'], maoE: 'maoE', oi: 'maoE', bracoD: ['bracoD'], maoD: 'maoD',
      pernaE: ['pernaE'], sapatoE: 'peE', solaE: 'peE', sapatoET: 'peE', pernaD: ['pernaD'], sapatoD: 'peD', solaD: 'peD', sapatoDT: 'peD',
    },
    recortes: { pupilaE: 'olhoE', pupilaD: 'olhoD' },
    quadro(t, dt, { olhar, ac, pisca }) {
      const p = 2.1, v = vai(t, p), k = 1 + 0.6 * ac
      const [oE, puE] = olho([570, 482], pisca(0), olhar[0] * 7 - 6, olhar[1] * 6 + 2), [oD, puD] = olho([696, 432], pisca(1), olhar[0] * 7 - 6, olhar[1] * 6 + 2)
      return {
        pose: {
          corpo: { g: 4.2 * v * k, dx: 9 * vai(t, p, 0.2) * k, dy: 8 - 18 * abs(vai(t, p, 0.1)) }, anel: { g: -6.5 * vai(t, p, 0.16) * k, dx: -12 * vai(t, p, 0.2) * k, dy: 9 * vai(t, p / 2) },
          ombroE: { g: 7 * vai(t, p, 0.15) }, cotoveloE: { g: 9 * vai(t, p, 0.28) }, maoE: { g: 15 * vai(t, p / 2, 0.2) },
          ombroD: { g: -8 * vai(t, p, 0.15) }, cotoveloD: { g: 11 * vai(t, p, 0.3) }, maoD: { g: 13 * vai(t, p, 0.42) },
          quadrilE: { g: 9 * vai(t, p, 0.05) * k }, joelhoE: { g: 14 * vai(t, p, 0.2) }, peE: { g: 10 * vai(t, p, 0.32) },
          quadrilD: { g: -9 * vai(t, p, 0.05) * k }, joelhoD: { g: -12 * vai(t, p, 0.2) }, peD: { g: 9 * vai(t, p, 0.32) },
        },
        mods: { olhoE: oE, pupilaE: puE, olhoD: oD, pupilaD: puD, oi: estala([363, 130], vai(t, p / 2)), bochecha: estala([779, 474], 0.5 * vai(t, p / 2)), boca: emVolta([707, 513], { sx: 1 + 0.07 * ac + 0.03 * v }) },
      }
    },
  }
}

/* ————————————————————————————————— Guaraná ————————————————————————————————— */

/** Zuzu, a alienígena: um pé no chão, dança e, no gesto, chuta o guaraná. */
export function zuzu() {
  const cabelo = new Mola(0, 70, 5), a1 = new Mola(0, 90, 5), a2 = new Mola(0, 70, 4.5)
  return {
    cores: { vestido: '#FDF0D8', vestidoT: '#FC5C0D' },
    ossos: {
      chao: [null, [428, 1136]], corpo: ['chao', [428, 863]], cabeca: ['corpo', [488, 545]], cabelo: ['cabeca', [312, 214]],
      ant1: ['cabeca', [454, 162]], ant2: ['ant1', [558, 62]],
      ombroD: ['corpo', [584, 597]], cotoveloD: ['ombroD', [863, 506]], maoD: ['cotoveloD', [929, 305]],
      ombroE: ['corpo', [448, 649]], cotoveloE: ['ombroE', [195, 623]], maoE: ['cotoveloE', [241, 753]],
      quadrilD: ['corpo', [584, 805]], joelhoD: ['quadrilD', [798, 701]], peD: ['joelhoD', [961, 785]], fruta: ['chao', [1103, 454]],
    },
    membros: {
      pernaE: { eixo: [[432, 1116], [448, 1026], [396, 941], [441, 863], [448, 792]], ossos: ['chao', 'corpo'], juntas: [2], folga: [150] },
      cabeca: { eixo: [[490, 571], [482, 519], [454, 415], [415, 350], [448, 175], [497, 81], [561, 60], [620, 91], [639, 146]], ossos: ['corpo', 'cabeca', 'ant1', 'ant2'], juntas: [1, 4, 6], folga: [48, 46, 70] },
      focinho: { eixo: [[363, 389], [454, 363], [584, 350], [733, 383]], ossos: ['cabeca'], juntas: [], folga: [] },
      bracoD: { eixo: [[558, 607], [604, 584], [701, 526], [798, 529], [889, 484], [931, 396], [931, 305], [928, 227]], ossos: ['corpo', 'ombroD', 'cotoveloD', 'maoD'], juntas: [1, 4, 6], folga: [40, 90, 60] },
      bracoE: { eixo: [[471, 636], [428, 662], [344, 620], [260, 578], [188, 623], [195, 688], [243, 753], [214, 837]], ossos: ['corpo', 'ombroE', 'cotoveloE', 'maoE'], juntas: [1, 4, 6], folga: [40, 80, 40] },
      pernaD: { eixo: [[578, 808], [630, 789], [720, 714], [805, 682], [902, 727], [961, 785], [1064, 766]], ossos: ['corpo', 'quadrilD', 'joelhoD', 'peD'], juntas: [1, 3, 5], folga: [45, 80, 26] },
    },
    pele: {
      sapatoE: 'chao', sapatoET: 'chao', cadarcoE: 'chao', pernaE: ['pernaE'], cabelo: 'cabelo', eba: 'ant2', ideia: 'cabeca',
      ...Object.fromEntries(['olho1', 'pupila1', 'olho2', 'pupila2', 'olho3', 'pupila3', 'boca', 'cantos', 'testa', 'sardas', 'bochecha'].map((k) => [k, 'cabeca'])),
      cabeca: ['cabeca', 'focinho'], antena: ['cabeca'], bracoD: ['bracoD'], bracoDT: ['bracoD'], bracoE: ['bracoE'], palma: ['bracoE'],
      pernaD: ['pernaD'], sapatoD: 'peD', solaD: 'peD', cadarcoD: 'peD',
    },
    recortes: { pupila1: 'olho1', pupila2: 'olho2', pupila3: 'olho3' },
    quadro(t, dt, { olhar, ac, pisca }) {
      const p = 2.4, v = vai(t, p), chute = suave(ac)
      const giro = 5.5 * vai(t, p, 0.18) - 4 * chute, m1 = a1.passo(-giro * 1.4, dt), m2 = a2.passo(m1 * 1.5, dt), cb = cabelo.passo(-giro * 1.1, dt)
      const [o1, p1] = olho([339, 358], pisca(0), olhar[0] * 20 - 12, olhar[1] * 20 + 4), [o2, p2] = olho([515, 284], pisca(2), olhar[0] * 6 - 1, olhar[1] * 6), [o3, p3] = olho([617, 338], pisca(3), olhar[0] * 8 - 5, olhar[1] * 7 + 4)
      return {
        pose: {
          corpo: { g: 4 * v + 4 * chute, dx: 12 * v - 10 * chute, dy: 9 * abs(vai(t, p, 0.12)) - 6 }, cabeca: { g: giro, dy: 3 * vai(t, p / 2) },
          cabelo: { g: cb, sx: 1 + 0.03 * vai(t, p / 2) }, ant1: { g: m1 }, ant2: { g: m2 },
          ombroD: { g: 6 * vai(t, p, 0.1) }, cotoveloD: { g: 7 * vai(t, p, 0.24) }, maoD: { g: 13 * vai(t, p / 2, 0.1) },
          ombroE: { g: -7 * vai(t, p, 0.1) }, cotoveloE: { g: -10 * vai(t, p, 0.24) }, maoE: { g: -13 * vai(t, p, 0.36) },
          quadrilD: { g: 5 * vai(t, p, 0.3) - 9 * chute }, joelhoD: { g: 7 * vai(t, p, 0.42) - 10 * chute }, peD: { g: 6 * vai(t, p, 0.52) - 8 * chute },
        },
        mods: { olho1: o1, pupila1: p1, olho2: o2, pupila2: p2, olho3: o3, pupila3: p3, eba: estala([639, 146], vai(t, p / 2)), ideia: estala([519, 286], vai(t, p / 2, 0.3)) },
      }
    },
  }
}
