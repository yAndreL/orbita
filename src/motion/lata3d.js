/**
 * lata3d.js — a lata em three.js, feita por código, na proporção de uma lata fina de 350 ml:
 * corpo com o rótulo, ombro com uma faixa de texto na cor do sabor, tampa com recravação, painel
 * rebaixado, abertura marcada, lacre que dobra à frente da lingueta presa ao rebite, e fundo com o domo. Tudo num
 * grupo que gira junto.
 * O rótulo é um canvas composto em 36 faixas (lata-math.js). Com `fixo`, o rótulo inteiro é de um
 * sabor só (a lata pode girar à vontade); sem ele, cada faixa mostra o sabor do seu próximo
 * momento de frente (troca de sabor no carrossel, sempre de costas).
 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, CylinderGeometry, LatheGeometry, TubeGeometry, CatmullRomCurve3, MeshStandardMaterial, MeshPhysicalMaterial, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping,
  Vector2, Vector3, PMREMGenerator, DirectionalLight, HemisphereLight, MathUtils, DoubleSide, RepeatWrapping,
  Object3D, BufferGeometry, BufferAttribute, Float32BufferAttribute,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { faixasDoRotulo, deslocamentoTextura, saborNaTroca } from './lata-math.js'
import { ROTULO } from './rotulos.js'
import { angulosDoLacre, pesoDoAnel, girarNaDobra } from './lacre-math.js'

const R = 0.5
const ROT = (2 * Math.PI * R) / (ROTULO.largura / ROTULO.altura) // altura do rótulo
const h = ROT / 2
const TOPO = h + 0.1 + 0.269, FUNDO = -h - 0.2 // 0,269: altura da tampa da lata clássica na nossa escala
const ALTURA_TOTAL = TOPO - FUNDO
const FAIXAS = 36
const FOV = 26

function suportaWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}
const torno = (pts, segs = 128) => new LatheGeometry(pts.map(([x, y]) => new Vector2(x, y)), segs)

export function criarLata3D({ canvas, rotulos, faixas: faixasSabor, total, tampa: tampaDados }) {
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
  // rótulo de um sabor só: a própria textura do sabor, deslocada (sem recompor nada)
  const texSabores = rotulos.map((r) => {
    const t = new CanvasTexture(r.canvas)
    t.colorSpace = SRGBColorSpace
    t.wrapS = RepeatWrapping
    t.anisotropy = renderer.capabilities.getMaxAnisotropy()
    return t
  })
  let chave = ''
  /** Escolhe o rótulo: com `fixo`, a textura do sabor; sem ele, o rótulo composto em faixas (troca de sabor). */
  function comporRotulo(angulo, fixo, troca) {
    if (fixo != null) {
      const s = ((fixo % N) + N) % N
      const t = texSabores[s]
      t.offset.x = deslocamentoTextura(fixo)
      if (rotuloMat.map !== t) { rotuloMat.map = t; rotuloMat.needsUpdate = true }
      if (faixaMat.map !== texFaixas[s]) { faixaMat.map = texFaixas[s]; faixaMat.needsUpdate = true }
      return
    }
    if (rotuloMat.map !== textura) { rotuloMat.map = textura; rotuloMat.needsUpdate = true; chave = '' }
    if (faixaMat.map !== texFaixaComposta) { faixaMat.map = texFaixaComposta; faixaMat.needsUpdate = true }
    const t = troca ?? { de: 0, para: 0 }
    const faixas = faixasDoRotulo(angulo, FAIXAS, total, (k) => saborNaTroca(k, t.de, t.para))
    const nova = faixas.map((f) => f.sabor).join(',')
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
    // a faixa do ombro não tem frente: cada faixa só copia a mesma posição da faixa do sabor dela
    const WF = compFaixa.width, HF = compFaixa.height, wf = WF / FAIXAS
    faixas.forEach((f, i) => {
      const x = i * wf, larg = Math.min(wf + 1, WF - x)
      ctxFaixa.drawImage(faixasSabor[((f.sabor % N) + N) % N], x, 0, larg, HF, x, 0, larg, HF)
    })
    texFaixaComposta.needsUpdate = true
  }

  // faixa do ombro (uma textura por sabor)
  const texFaixas = faixasSabor.map((c) => {
    const t = new CanvasTexture(c)
    t.colorSpace = SRGBColorSpace
    t.wrapS = RepeatWrapping
    t.anisotropy = renderer.capabilities.getMaxAnisotropy()
    return t
  })

  // faixa do ombro composta: na troca de sabor, cada faixa vertical segue o mesmo sabor do rótulo
  const compFaixa = document.createElement('canvas')
  compFaixa.width = faixasSabor[0].width; compFaixa.height = faixasSabor[0].height
  const ctxFaixa = compFaixa.getContext('2d')
  const texFaixaComposta = new CanvasTexture(compFaixa)
  texFaixaComposta.colorSpace = SRGBColorSpace
  texFaixaComposta.anisotropy = renderer.capabilities.getMaxAnisotropy()

  // ---------- materiais ----------
  const aluminio = new MeshPhysicalMaterial({ color: 0xd9dde4, metalness: 1, roughness: 0.22, clearcoat: 0.4, clearcoatRoughness: 0.3, side: DoubleSide })
  const aluminioFosco = new MeshStandardMaterial({ color: 0xbfc5cf, metalness: 1, roughness: 0.38, side: DoubleSide })
  const aluminioEscuro = new MeshStandardMaterial({ color: 0x9aa1ad, metalness: 1, roughness: 0.3, side: DoubleSide })
  const rotuloMat = new MeshPhysicalMaterial({ map: textura, metalness: 0.25, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 })
  const faixaMat = new MeshPhysicalMaterial({ map: texFaixas[0], metalness: 0.3, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2, side: DoubleSide })

  // ---------- modelo ----------
  const lata = new Group()
  lata.add(new Mesh(new CylinderGeometry(R, R, ROT, 160, 1, true), rotuloMat))

  // ombro com a faixa: reto um pouco acima do rótulo e depois afinando com o perfil da lata clássica
  const BASE_TAMPA = h + 0.1 // onde começa o afunilamento (a altura zero do arquivo da tampa)
  const ombro = [[R, h], [R, BASE_TAMPA], ...tampaDados.man.perfil.slice(1).map(([r, y]) => [r, BASE_TAMPA + y])]
  lata.add(new Mesh(torno(ombro), faixaMat))

  // fundo: afunila, pé e domo
  const fundo = [[R, -h], [R - 0.01, -h - 0.05], [R - 0.05, -h - 0.13], [R - 0.11, -h - 0.19], [R - 0.15, -h - 0.2], [R - 0.19, -h - 0.17], [R - 0.27, -h - 0.11], [0, -h - 0.08]]
  lata.add(new Mesh(torno(fundo.slice().reverse()), aluminioEscuro))

  // ---------- tampa e aba: geometria da lata clássica (Mark Peters, CC BY-NC 4.0), com o nosso alumínio ----------
  const { man, buf } = tampaDados
  const malha = (nome) => {
    const p = man.partes[nome], g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(new Float32Array(buf, p.pos[0], p.pos[1] * 3), 3))
    g.setAttribute('normal', new Float32BufferAttribute(new Float32Array(buf, p.nor, p.pos[1] * 3), 3))
    g.setIndex(new BufferAttribute(new Uint32Array(buf, p.idx[0], p.idx[1]), 1))
    return g
  }
  const tampaGrupo = new Group()
  tampaGrupo.position.y = BASE_TAMPA
  lata.add(tampaGrupo)
  const aluTampa = new MeshPhysicalMaterial({ color: 0xdde1e7, metalness: 1, roughness: 0.26, clearcoat: 0.3, clearcoatRoughness: 0.3, side: DoubleSide })
  tampaGrupo.add(new Mesh(malha('tampa'), aluTampa)) // borda, painel e relevos, já com o furo recortado

  // interior: um poço escuro embaixo do painel, mais largo que o bocal; nada do fundo da página aparece
  const YA = man.yAbertura, POCO_R = 0.35, POCO_ALTO = YA - 0.012, POCO_BAIXO = YA - 0.42
  const poco = (() => {
    const g = new LatheGeometry([[POCO_R, POCO_ALTO], [POCO_R, YA - 0.16], [POCO_R, POCO_BAIXO], [0, POCO_BAIXO]].map(([x, y]) => new Vector2(x, y)), 48)
    const pos = g.attributes.position, cor = []
    for (let i = 0; i < pos.count; i++) { const k = MathUtils.clamp((pos.getY(i) - (YA - 0.2)) / 0.2, 0, 1); cor.push(0.02 + 0.2 * k, 0.022 + 0.21 * k, 0.03 + 0.24 * k) }
    g.setAttribute('color', new Float32BufferAttribute(cor, 3))
    return new Mesh(g, new MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: 1, envMapIntensity: 0.25, side: DoubleSide }))
  })()
  tampaGrupo.add(poco)

  // borda do bocal: um filete fino que dá espessura à chapa cortada (só aparece com a lata aberta)
  const filete = new Mesh(
    new TubeGeometry(new CatmullRomCurve3(man.contorno.map(([x, z]) => new Vector3(x, YA - 0.0016, z)), true, 'centripetal'), 160, 0.0022, 6, true),
    aluminioFosco,
  )
  tampaGrupo.add(filete)

  // plaqueta: o pedaço recortado do painel; dobra para dentro numa dobradiça na borda perto do rebite
  const dobraPlaqueta = new Group()
  dobraPlaqueta.position.set(0, YA, man.dobraZ)
  // dentro da lata ela fica na sombra: alumínio escuro e fosco
  const plaquetaEscura = new MeshStandardMaterial({ color: 0x5b6069, metalness: 0.6, roughness: 0.55, envMapIntensity: 0.35, side: DoubleSide })
  const plaqueta = new Mesh(malha('plaqueta'), aluTampa) // fechada, igual ao painel
  plaqueta.position.set(0, -YA, -man.dobraZ)
  dobraPlaqueta.add(plaqueta)
  tampaGrupo.add(dobraPlaqueta)

  // lacre: a lingueta e o rebite ficam presos no painel; o anel dobra na linha à frente da lingueta e a
  // ponta desce por dentro do bocal (lacre-math.js). Girar a peça inteira no rebite atravessava a chapa.
  const mAba = man.aba, dobraY = YA, dobraZ = mAba.dobra + mAba.avanco
  const geoAba = malha('aba')
  const posAba = geoAba.attributes.position, norAba = geoAba.attributes.normal
  const pos0 = posAba.array.slice(), nor0 = norAba.array.slice(), pesos = new Float32Array(posAba.count)
  for (let i = 0; i < posAba.count; i++) {
    pesos[i] = pesoDoAnel(pos0[3 * i], pos0[3 * i + 2], mAba)
    pos0[3 * i + 1] += mAba.sobe
    pos0[3 * i + 2] += mAba.avanco
  }
  const pecaAba = new Mesh(geoAba, aluTampa)
  pecaAba.frustumCulled = false
  tampaGrupo.add(pecaAba)
  let anelAtual = null
  function dobrarAnel(ang) {
    if (ang === anelAtual) return
    anelAtual = ang
    for (let i = 0; i < pesos.length; i++) {
      const k = 3 * i, a = ang * pesos[i]
      const [y, z] = girarNaDobra(pos0[k + 1], pos0[k + 2], dobraY, dobraZ, a)
      const [ny, nz] = girarNaDobra(nor0[k + 1], nor0[k + 2], 0, 0, a)
      posAba.array[k] = pos0[k]; posAba.array[k + 1] = y; posAba.array[k + 2] = z
      norAba.array[k] = nor0[k]; norAba.array[k + 1] = ny; norAba.array[k + 2] = nz
    }
    posAba.needsUpdate = true
    norAba.needsUpdate = true
  }

  // de onde saem as bolhas: o meio do bocal
  const saidaBolhas = new Object3D()
  saidaBolhas.position.set(...man.bolhas)
  tampaGrupo.add(saidaBolhas)

  /** Abre a lata (0–1): o anel levanta, a ponta empurra a plaqueta e ela dobra para dentro. */
  function abrir(t) {
    const { anel, plaqueta: dentro } = angulosDoLacre(t)
    dobrarAnel(anel)
    dobraPlaqueta.rotation.x = dentro
    const aberta = dentro > 0.02
    plaqueta.material = aberta ? plaquetaEscura : aluTampa
    filete.visible = poco.visible = aberta
  }
  abrir(0)

  lata.position.y = -(TOPO + FUNDO) / 2
  const pivo = new Group()
  pivo.add(lata)
  cena.add(pivo)

  let W = 1, H = 1
  function redimensionar() {
    // tamanho real do canvas na tela (100lvh no celular: não muda quando a barra do navegador some)
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight
    renderer.setSize(W, H, false)
    camera.aspect = W / H
    camera.updateProjectionMatrix()
  }
  redimensionar()

  const alturaVisivel = () => 2 * Math.tan(MathUtils.degToRad(FOV / 2)) * camera.position.z

  /**
   * Põe a lata na tela: x e y em px (centro), alt = altura em px, angulo = giro em graus,
   * inclinações em graus, tampa 0–1 (aba levantando), fixo = passo do sabor que cobre o rótulo
   * inteiro (ou null: troca de sabor, rótulo e faixa do ombro compostos faixa por faixa).
   */
  function definir({ x, y, alt, angulo, inclinaZ = 0, inclinaX = 0, giroY = 0, tampa = 0, fixo = null, troca = null, faixa = 0 }) {
    const hv = alturaVisivel(), wv = hv * camera.aspect
    pivo.position.set((x / W - 0.5) * wv, (0.5 - y / H) * hv, 0)
    pivo.scale.setScalar(Math.max(0.0001, ((alt / H) * hv) / ALTURA_TOTAL))
    pivo.rotation.set(MathUtils.degToRad(inclinaX), MathUtils.degToRad(giroY), MathUtils.degToRad(inclinaZ)) // ordem XYZ, como o grupo da MANA
    lata.rotation.y = -MathUtils.degToRad(angulo)
    abrir(tampa)
    comporRotulo(angulo, fixo, troca)
  }

  const pontoTopo = new Vector3()
  /** Onde fica, na tela (px), o meio do bocal aberto: de lá saem as bolhas. */
  function topoNaTela() {
    pontoTopo.set(0, 0, 0)
    saidaBolhas.localToWorld(pontoTopo)
    pontoTopo.project(camera)
    return { x: (pontoTopo.x * 0.5 + 0.5) * W, y: (-pontoTopo.y * 0.5 + 0.5) * H }
  }

  /**
   * Fotos do produto: renderiza a lata (sem fundo) para cada pose pedida e devolve URLs blob:.
   * Usa o próprio canvas, num tamanho temporário, enquanto ele ainda está escondido pela abertura.
   */
  async function fotografar(poses, largura = 560, altura = 900) {
    const fotos = []
    canvas.style.visibility = 'hidden' // o tamanho temporário não aparece nem com ?pronto
    renderer.setSize(largura, altura, false)
    camera.aspect = largura / altura
    camera.updateProjectionMatrix()
    const salvar = { W, H }
    W = largura; H = altura
    for (const p of poses) {
      definir({ x: largura / 2, y: altura / 2, alt: altura * 0.86, ...p })
      renderer.render(cena, camera)
      // o buffer tem largura × pixelRatio: copia ele inteiro (antes saía só o canto, ampliado, em telas 2×)
      const fonte = renderer.domElement
      const c = document.createElement('canvas')
      c.width = fonte.width; c.height = fonte.height
      c.getContext('2d').drawImage(fonte, 0, 0)
      fotos.push(await new Promise((ok) => c.toBlob((b) => ok(URL.createObjectURL(b)), 'image/png')))
    }
    W = salvar.W; H = salvar.H
    redimensionar()
    canvas.style.visibility = ''
    return fotos
  }

  /**
   * Desenha a lata num canvas 2D qualquer (os cards da tela Sabores): renderiza num canto do
   * próprio canvas WebGL e copia esse pedaço. pose = { angulo, inclinaZ, inclinaX, fixo, faixa }.
   */
  function renderizarEm(destino, pose) {
    const w = destino.clientWidth, h2 = destino.clientHeight
    if (!w || !h2 || w > W || h2 > H) return
    const dpr = renderer.getPixelRatio()
    if (destino.width !== Math.round(w * dpr)) { destino.width = Math.round(w * dpr); destino.height = Math.round(h2 * dpr) }
    camera.aspect = w / h2
    camera.updateProjectionMatrix()
    const hv = alturaVisivel()
    pivo.position.set(0, 0, 0)
    pivo.scale.setScalar((0.86 * hv) / ALTURA_TOTAL)
    pivo.rotation.set(MathUtils.degToRad(pose.inclinaX || 0), 0, MathUtils.degToRad(pose.inclinaZ || 0))
    lata.rotation.y = -MathUtils.degToRad(pose.angulo)
    abrir(0)
    comporRotulo(pose.angulo, pose.fixo, pose.troca)
    renderer.setScissorTest(true)
    renderer.setViewport(0, 0, w, h2)
    renderer.setScissor(0, 0, w, h2)
    renderer.setClearColor(0x000000, 0)
    renderer.clear()
    renderer.render(cena, camera)
    const ctx2 = destino.getContext('2d')
    ctx2.clearRect(0, 0, destino.width, destino.height)
    const alturaBuffer = renderer.domElement.height
    ctx2.drawImage(renderer.domElement, 0, alturaBuffer - destino.height, destino.width, destino.height, 0, 0, destino.width, destino.height)
    renderer.setScissorTest(false)
    renderer.setViewport(0, 0, W, H)
    camera.aspect = W / H
    camera.updateProjectionMatrix()
  }

  return { definir, renderizar: () => renderer.render(cena, camera), redimensionar, topoNaTela, fotografar, renderizarEm }
}
