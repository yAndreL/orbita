/**
 * lata3d.js — a lata em three.js, feita por código, na proporção de uma lata fina de 350 ml:
 * corpo com o rótulo, ombro com uma faixa de texto na cor do sabor, tampa com recravação, painel
 * rebaixado, abertura marcada, aba com furo presa por um rebite, e fundo com o domo. Tudo num
 * grupo que gira junto.
 * O rótulo é um canvas composto em 36 faixas (lata-math.js). Com `fixo`, o rótulo inteiro é de um
 * sabor só (a lata pode girar à vontade); sem ele, cada faixa mostra o sabor do seu próximo
 * momento de frente (troca de sabor no carrossel, sempre de costas).
 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, CylinderGeometry, LatheGeometry, ExtrudeGeometry,
  Shape, Path, MeshStandardMaterial, MeshPhysicalMaterial, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping,
  Vector2, Vector3, PMREMGenerator, DirectionalLight, HemisphereLight, MathUtils, DoubleSide, RepeatWrapping,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { faixasDoRotulo, deslocamentoRotulo } from './lata-math.js'
import { ROTULO } from './rotulos.js'

const R = 0.5
const ROT = (2 * Math.PI * R) / (ROTULO.largura / ROTULO.altura) // altura do rótulo
const h = ROT / 2
const TOPO = h + 0.3, FUNDO = -h - 0.2
const ALTURA_TOTAL = TOPO - FUNDO
const FAIXAS = 36
const FOV = 26

function suportaWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}
const torno = (pts, segs = 128) => new LatheGeometry(pts.map(([x, y]) => new Vector2(x, y)), segs)

export function criarLata3D({ canvas, rotulos, faixas: faixasSabor, total }) {
  if (!suportaWebGL()) return null
  const N = rotulos.length
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0

  const cena = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  cena.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture
  cena.add(new HemisphereLight(0xffffff, 0x2a2f55, 0.55))
  const sol = new DirectionalLight(0xffffff, 1.5)
  sol.position.set(-3, 5, 6)
  cena.add(sol)
  const contra = new DirectionalLight(0xfff1d6, 0.8)
  contra.position.set(4, 2, -3)
  cena.add(contra)

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100)
  camera.position.set(0, 0, 14)

  // ---------- rótulo composto ----------
  const comp = document.createElement('canvas')
  comp.width = ROTULO.largura; comp.height = ROTULO.altura
  const ctx = comp.getContext('2d')
  const textura = new CanvasTexture(comp)
  textura.colorSpace = SRGBColorSpace
  textura.anisotropy = renderer.capabilities.getMaxAnisotropy()
  let chave = ''
  function comporRotulo(angulo, fixo) {
    const passo = 360 / FAIXAS
    const faixas = fixo == null
      ? faixasDoRotulo(angulo, FAIXAS, total)
      : Array.from({ length: FAIXAS }, (_, i) => {
        let origem = deslocamentoRotulo(passo * (i + 0.5), fixo) - passo / 720
        if (origem < 0) origem += 1
        return { sabor: fixo, origem }
      })
    const nova = faixas.map((f) => f.sabor).join(',') + (fixo == null ? '' : 'f')
    if (nova === chave) return
    chave = nova
    const W = comp.width, H = comp.height, w = W / FAIXAS
    faixas.forEach((f, i) => {
      const fonte = rotulos[((f.sabor % N) + N) % N].canvas
      const sx = f.origem * W, dx = i * w
      const largura = Math.min(w + 1, W - sx)
      ctx.drawImage(fonte, sx, 0, largura, H, dx, 0, largura, H)
      if (largura < w + 1) ctx.drawImage(fonte, 0, 0, w + 1 - largura, H, dx + largura, 0, w + 1 - largura, H)
    })
    textura.needsUpdate = true
  }

  // faixa do ombro (uma textura por sabor)
  const texFaixas = faixasSabor.map((c) => {
    const t = new CanvasTexture(c)
    t.colorSpace = SRGBColorSpace
    t.wrapS = RepeatWrapping
    t.anisotropy = renderer.capabilities.getMaxAnisotropy()
    return t
  })

  // ---------- materiais ----------
  const aluminio = new MeshPhysicalMaterial({ color: 0xd9dde4, metalness: 1, roughness: 0.22, clearcoat: 0.4, clearcoatRoughness: 0.3, side: DoubleSide })
  const aluminioFosco = new MeshStandardMaterial({ color: 0xbfc5cf, metalness: 1, roughness: 0.38, side: DoubleSide })
  const aluminioEscuro = new MeshStandardMaterial({ color: 0x9aa1ad, metalness: 1, roughness: 0.3, side: DoubleSide })
  const rotuloMat = new MeshPhysicalMaterial({ map: textura, metalness: 0.25, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 })
  const faixaMat = new MeshPhysicalMaterial({ map: texFaixas[0], metalness: 0.3, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2, side: DoubleSide })
  const furoMat = new MeshStandardMaterial({ color: 0x1b1d26, metalness: 0.2, roughness: 0.8 })

  // ---------- modelo ----------
  const lata = new Group()
  lata.add(new Mesh(new CylinderGeometry(R, R, ROT, 160, 1, true), rotuloMat))

  // ombro com a faixa: da borda do rótulo até o pescoço
  const ombro = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12
    ombro.push([R - 0.07 * t * t - 0.005 * t, h + 0.2 * t])
  }
  const geoOmbro = torno(ombro)
  lata.add(new Mesh(geoOmbro, faixaMat))

  // pescoço, recravação (borda dupla) e tampa rebaixada
  const tampaPerfil = [
    [R - 0.075, h + 0.2], [R - 0.078, h + 0.235], [R - 0.07, h + 0.26], [R - 0.062, h + 0.29], [R - 0.07, h + 0.302],
    [R - 0.085, h + 0.298], [R - 0.092, h + 0.27], [R - 0.098, h + 0.225], [R - 0.108, h + 0.218], [R - 0.13, h + 0.226], [0, h + 0.232],
  ]
  lata.add(new Mesh(torno(tampaPerfil.slice(0, 8)), aluminio))
  lata.add(new Mesh(torno(tampaPerfil.slice(7)), aluminioFosco))

  // fundo: afunila, pé e domo
  const fundo = [[R, -h], [R - 0.01, -h - 0.05], [R - 0.05, -h - 0.13], [R - 0.11, -h - 0.19], [R - 0.15, -h - 0.2], [R - 0.19, -h - 0.17], [R - 0.27, -h - 0.11], [0, -h - 0.08]]
  lata.add(new Mesh(torno(fundo.slice().reverse()), aluminioEscuro))

  // abertura marcada na tampa (gota levemente em relevo), vira buraco quando abre
  const gota = new Shape()
  gota.moveTo(0, 0.05)
  gota.bezierCurveTo(0.13, 0.05, 0.15, 0.2, 0.07, 0.28)
  gota.bezierCurveTo(0.03, 0.31, -0.03, 0.31, -0.07, 0.28)
  gota.bezierCurveTo(-0.15, 0.2, -0.13, 0.05, 0, 0.05)
  const geoGota = new ExtrudeGeometry(gota, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.006, bevelSegments: 2 })
  const abertura = new Mesh(geoGota, aluminioFosco)
  abertura.rotation.x = -Math.PI / 2
  abertura.position.set(0, h + 0.233, 0)
  lata.add(abertura)
  const buraco = new Mesh(new ExtrudeGeometry(gota, { depth: 0.002, bevelEnabled: false }), furoMat)
  buraco.rotation.x = -Math.PI / 2
  buraco.position.set(0, h + 0.2345, 0)
  buraco.scale.setScalar(0.92)
  buraco.visible = false
  lata.add(buraco)

  // aba: forma arredondada com o furo do dedo e o furo do rebite, presa no centro
  const aba = new Shape()
  aba.moveTo(-0.1, 0.08)
  aba.bezierCurveTo(-0.1, 0.16, 0.1, 0.16, 0.1, 0.08)
  aba.lineTo(0.11, -0.2)
  aba.bezierCurveTo(0.11, -0.3, -0.11, -0.3, -0.11, -0.2)
  aba.lineTo(-0.1, 0.08)
  const dedo = new Path()
  dedo.absellipse(0, -0.17, 0.07, 0.06, 0, Math.PI * 2, true)
  aba.holes.push(dedo)
  const geoAba = new ExtrudeGeometry(aba, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.008, bevelSegments: 3, curveSegments: 24 })
  const dobradica = new Group()
  dobradica.position.set(0, h + 0.245, 0)
  const pecaAba = new Mesh(geoAba, aluminio)
  pecaAba.rotation.x = -Math.PI / 2
  pecaAba.position.set(0, 0, 0)
  dobradica.add(pecaAba)
  const rebite = new Mesh(new CylinderGeometry(0.03, 0.034, 0.02, 24), aluminioEscuro)
  rebite.position.set(0, 0.004, 0)
  dobradica.add(rebite)
  lata.add(dobradica)

  lata.position.y = -(TOPO + FUNDO) / 2
  const pivo = new Group()
  pivo.add(lata)
  cena.add(pivo)

  let W = 1, H = 1
  function redimensionar() {
    W = innerWidth; H = innerHeight
    renderer.setSize(W, H, false)
    camera.aspect = W / H
    camera.updateProjectionMatrix()
  }
  redimensionar()

  const alturaVisivel = () => 2 * Math.tan(MathUtils.degToRad(FOV / 2)) * camera.position.z

  /**
   * Põe a lata na tela: x e y em px (centro), alt = altura em px, angulo = giro em graus,
   * inclinações em graus, tampa 0–1 (aba levantando), fixo = passo do sabor que cobre o rótulo
   * inteiro (ou null), faixa = índice do sabor da faixa do ombro.
   */
  function definir({ x, y, alt, angulo, inclinaZ = 0, inclinaX = 0, tampa = 0, fixo = null, faixa = 0 }) {
    const hv = alturaVisivel(), wv = hv * camera.aspect
    pivo.position.set((x / W - 0.5) * wv, (0.5 - y / H) * hv, 0)
    pivo.scale.setScalar(Math.max(0.0001, ((alt / H) * hv) / ALTURA_TOTAL))
    pivo.rotation.set(MathUtils.degToRad(inclinaX), 0, MathUtils.degToRad(inclinaZ))
    lata.rotation.y = -MathUtils.degToRad(angulo)
    dobradica.rotation.x = -tampa * 0.9
    abertura.visible = tampa < 0.55
    buraco.visible = tampa >= 0.55
    const tf = texFaixas[((faixa % N) + N) % N]
    if (faixaMat.map !== tf) { faixaMat.map = tf; faixaMat.needsUpdate = true }
    comporRotulo(angulo, fixo)
  }

  const pontoTopo = new Vector3()
  /** Onde fica, na tela (px), o centro da tampa: de lá saem as bolhas. */
  function topoNaTela() {
    pontoTopo.set(0, h + 0.24, 0)
    lata.localToWorld(pontoTopo)
    pontoTopo.project(camera)
    return { x: (pontoTopo.x * 0.5 + 0.5) * W, y: (-pontoTopo.y * 0.5 + 0.5) * H }
  }

  /**
   * Fotos do produto: renderiza a lata (sem fundo) para cada pose pedida e devolve URLs blob:.
   * Usa o próprio canvas, num tamanho temporário, enquanto ele ainda está escondido pela abertura.
   */
  async function fotografar(poses, largura = 560, altura = 900) {
    const fotos = []
    renderer.setSize(largura, altura, false)
    camera.aspect = largura / altura
    camera.updateProjectionMatrix()
    const salvar = { W, H }
    W = largura; H = altura
    for (const p of poses) {
      definir({ x: largura / 2, y: altura / 2, alt: altura * 0.86, ...p })
      renderer.render(cena, camera)
      const c = document.createElement('canvas')
      c.width = largura; c.height = altura
      c.getContext('2d').drawImage(renderer.domElement, 0, 0)
      fotos.push(await new Promise((ok) => c.toBlob((b) => ok(URL.createObjectURL(b)), 'image/png')))
    }
    W = salvar.W; H = salvar.H
    redimensionar()
    return fotos
  }

  return { definir, renderizar: () => renderer.render(cena, camera), redimensionar, topoNaTela, fotografar }
}
