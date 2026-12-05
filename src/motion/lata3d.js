/**
 * lata3d.js — a lata em three.js, feita por código: corpo (cilindro com o rótulo), tampa com
 * anel e lacre, e fundo, tudo num grupo que gira junto. O rótulo é um canvas composto: 36 faixas,
 * cada uma copiada do rótulo do sabor que ela deve mostrar (lata-math.js), redesenhado só quando
 * alguma faixa troca de sabor (sempre de costas).
 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, CylinderGeometry, LatheGeometry, TorusGeometry,
  BoxGeometry, MeshStandardMaterial, DoubleSide, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping, Vector2,
  PMREMGenerator, DirectionalLight, HemisphereLight, MathUtils, Vector3,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { faixasDoRotulo } from './lata-math.js'
import { ROTULO } from './rotulos.js'

const RAIO = 0.62
const CORPO = (2 * Math.PI * RAIO) / (ROTULO.largura / ROTULO.altura) // altura do rótulo na proporção do canvas
const ALTURA_TOTAL = CORPO + 0.34
const FAIXAS = 36
const FOV = 30

function suportaWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

export function criarLata3D({ canvas, rotulos, total }) {
  if (!suportaWebGL()) return null
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const cena = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  cena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  cena.add(new HemisphereLight(0xffffff, 0x1e2459, 0.6))
  const sol = new DirectionalLight(0xffffff, 1.6)
  sol.position.set(-3, 4, 6)
  cena.add(sol)

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100)
  camera.position.set(0, 0, 12)

  // rótulo composto
  const comp = document.createElement('canvas')
  comp.width = ROTULO.largura; comp.height = ROTULO.altura
  const ctx = comp.getContext('2d')
  const textura = new CanvasTexture(comp)
  textura.colorSpace = SRGBColorSpace
  textura.anisotropy = renderer.capabilities.getMaxAnisotropy()
  let chave = ''
  function comporRotulo(angulo) {
    const faixas = faixasDoRotulo(angulo, FAIXAS, total)
    const nova = faixas.map((f) => f.sabor).join('')
    if (nova === chave) return
    chave = nova
    const W = comp.width, H = comp.height, w = W / FAIXAS
    faixas.forEach((f, i) => {
      const fonte = rotulos[f.sabor % rotulos.length].canvas
      const sx = f.origem * W, dx = i * w
      const largura = Math.min(w + 1, W - sx)
      ctx.drawImage(fonte, sx, 0, largura, H, dx, 0, largura, H)
      if (largura < w + 1) ctx.drawImage(fonte, 0, 0, w + 1 - largura, H, dx + largura, 0, w + 1 - largura, H)
    })
    textura.needsUpdate = true
  }

  // modelo
  const aluminio = new MeshStandardMaterial({ color: 0xdfe3ea, metalness: 1, roughness: 0.26, side: DoubleSide })
  const aluminioEscuro = new MeshStandardMaterial({ color: 0xa9b0bd, metalness: 1, roughness: 0.34, side: DoubleSide })
  const lata = new Group()
  const corpo = new Mesh(new CylinderGeometry(RAIO, RAIO, CORPO, 128, 1, true), new MeshStandardMaterial({ map: textura, metalness: 0.32, roughness: 0.36 }))
  lata.add(corpo)
  const h = CORPO / 2
  const topo = [[RAIO, h], [RAIO - 0.02, h + 0.05], [RAIO - 0.09, h + 0.14], [RAIO - 0.1, h + 0.17], [RAIO - 0.085, h + 0.185], [RAIO - 0.07, h + 0.17], [RAIO - 0.085, h + 0.15], [0, h + 0.15]]
  lata.add(new Mesh(new LatheGeometry(topo.map(([x, y]) => new Vector2(x, y)).reverse(), 96), aluminio))
  const fundo = [[RAIO, -h], [RAIO - 0.03, -h - 0.07], [RAIO - 0.11, -h - 0.15], [RAIO - 0.2, -h - 0.14], [RAIO - 0.3, -h - 0.09], [0, -h - 0.08]]
  lata.add(new Mesh(new LatheGeometry(fundo.map(([x, y]) => new Vector2(x, y)), 96), aluminioEscuro))
  // lacre: o anel e a aba giram juntos na dobradiça (perto do centro) quando a lata abre
  const dobradica = new Group()
  dobradica.position.set(0, h + 0.17, 0.0)
  const lacre = new Mesh(new TorusGeometry(0.1, 0.025, 12, 32), aluminioEscuro)
  lacre.rotation.x = Math.PI / 2
  lacre.position.set(0, 0, 0.16)
  const aba = new Mesh(new BoxGeometry(0.16, 0.02, 0.3), aluminioEscuro)
  aba.position.set(0, -0.005, 0.02)
  dobradica.add(lacre, aba)
  lata.add(dobradica)
  lata.position.y = 0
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
   * Põe a lata na tela. x e y em px da janela (centro da lata), alt = altura da lata em px,
   * angulo = giro em graus (define o rótulo), inclinação em graus.
   */
  function definir({ x, y, alt, angulo, inclinaZ = 0, inclinaX = 0, tampa = 0 }) {
    const hv = alturaVisivel(), wv = hv * camera.aspect
    pivo.position.set((x / W - 0.5) * wv, (0.5 - y / H) * hv, 0)
    const escala = (alt / H) * hv / ALTURA_TOTAL
    pivo.scale.setScalar(Math.max(0.0001, escala))
    pivo.rotation.set(MathUtils.degToRad(inclinaX), 0, MathUtils.degToRad(inclinaZ))
    lata.rotation.y = -MathUtils.degToRad(angulo)
    dobradica.rotation.x = -tampa * 1.25
    comporRotulo(angulo)
  }

  const pontoTopo = new Vector3()
  /** Onde fica, na tela (px), o centro da tampa: de lá saem as bolhas. */
  function topoNaTela() {
    pontoTopo.set(0, h + 0.17, 0)
    lata.localToWorld(pontoTopo)
    pontoTopo.project(camera)
    return { x: (pontoTopo.x * 0.5 + 0.5) * W, y: (-pontoTopo.y * 0.5 + 0.5) * H }
  }

  return { definir, renderizar: () => renderer.render(cena, camera), redimensionar, topoNaTela }
}
