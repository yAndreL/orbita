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
  Shape, Path, ShapeGeometry, CircleGeometry, SphereGeometry, TubeGeometry, CatmullRomCurve3, MeshStandardMaterial, MeshPhysicalMaterial, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping,
  Vector2, Vector3, PMREMGenerator, DirectionalLight, HemisphereLight, MathUtils, DoubleSide, RepeatWrapping,
  Object3D, BufferGeometry, Float32BufferAttribute,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { faixasDoRotulo, deslocamentoTextura, saborNaTroca } from './lata-math.js'
import { ROTULO } from './rotulos.js'

const R = 0.5
const ROT = (2 * Math.PI * R) / (ROTULO.largura / ROTULO.altura) // altura do rótulo
const h = ROT / 2
const TOPO = h + 0.25, FUNDO = -h - 0.2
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
  const furoMat = new MeshStandardMaterial({ color: 0x07080b, metalness: 0, roughness: 1, envMapIntensity: 0 })

  // ---------- modelo ----------
  const lata = new Group()
  lata.add(new Mesh(new CylinderGeometry(R, R, ROT, 160, 1, true), rotuloMat))

  // ombro com a faixa: da borda do rótulo até o pescoço
  // proporções medidas no modelo da MANA: o ombro é reto quase todo e afina pouco (até 0,94 do raio)
  const ombro = []
  for (let i = 0; i <= 14; i++) {
    const t = i / 14, q = Math.max(0, (t - 0.65) / 0.35)
    ombro.push([R - 0.03 * q * q, h + 0.2 * t])
  }
  const geoOmbro = torno(ombro)
  lata.add(new Mesh(geoOmbro, faixaMat))

  // pescoço, recravação (borda dupla) e tampa rebaixada
  // recravação com bojo; o painel fica raso (0,036 abaixo da borda) depois de um sulco
  const tampaPerfil = [
    [R - 0.03, h + 0.2], [R - 0.031, h + 0.215], [R - 0.0265, h + 0.233], [R - 0.032, h + 0.248], [R - 0.042, h + 0.25],
    [R - 0.048, h + 0.238], [R - 0.051, h + 0.215], [R - 0.057, h + 0.197], [R - 0.07, h + 0.195], [R - 0.082, h + 0.202], [R - 0.09, h + 0.2135],
  ]
  lata.add(new Mesh(torno(tampaPerfil.slice(0, 8)), aluminio))
  lata.add(new Mesh(torno(tampaPerfil.slice(7)), aluminioFosco)) // só o anel e o sulco: o miolo é o painel (que pode ter o furo)

  // fundo: afunila, pé e domo
  const fundo = [[R, -h], [R - 0.01, -h - 0.05], [R - 0.05, -h - 0.13], [R - 0.11, -h - 0.19], [R - 0.15, -h - 0.2], [R - 0.19, -h - 0.17], [R - 0.27, -h - 0.11], [0, -h - 0.08]]
  lata.add(new Mesh(torno(fundo.slice().reverse()), aluminioEscuro))

  // ---------- tampa: painel escovado, friso em gota, linha de corte, aba e rebite ----------
  const Y = h + 0.2135 // altura do painel da tampa
  const plano = (pts, y) => pts.map(([x, v]) => new Vector3(x, y, v)) // v: + para a frente da lata
  const escovado = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 512
    const g = c.getContext('2d')
    const rad = g.createRadialGradient(220, 200, 20, 256, 256, 256)
    rad.addColorStop(0, '#f1f3f7'); rad.addColorStop(1, '#bcc3ce')
    g.fillStyle = rad; g.fillRect(0, 0, 512, 512)
    for (let r = 4; r < 256; r += 2.2) { g.strokeStyle = `rgba(${r % 3 ? 255 : 120},${r % 3 ? 255 : 128},${r % 3 ? 255 : 140},.07)`; g.beginPath(); g.arc(256, 256, r, 0, Math.PI * 2); g.stroke() }
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t
  })()
  // a tampa inteira (painel, friso, abertura, aba), virada 180°: a abertura fica do lado do leitor e a argola sobe atrás
  const tampaGrupo = new Group()
  lata.add(tampaGrupo)
  const RP = R - 0.09
  const matPainel = new MeshStandardMaterial({ map: escovado, metalness: 0.9, roughness: 0.3, side: DoubleSide })
  const painelFechado = new Mesh(new CircleGeometry(RP, 96), matPainel)
  painelFechado.rotation.x = -Math.PI / 2
  painelFechado.position.y = Y + 0.001
  tampaGrupo.add(painelFechado)

  // friso em relevo contornando a aba e a abertura (forma de gota arredondada)
  const friso = [[0, -0.138], [0.158, -0.154], [0.223, -0.24], [0.208, -0.345], [0.11, -0.393], [0, -0.4], [-0.11, -0.393], [-0.208, -0.345], [-0.223, -0.24], [-0.158, -0.154]]
  tampaGrupo.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(plano(friso, Y + 0.004), true), 120, 0.0075, 8, true), aluminio))

  // abertura: linha de corte; aberta, o painel ganha um furo, o bocal afunda e a plaqueta dobra para dentro
  // abertura grande perto da borda de trás (medida no modelo da MANA)
  const corte = [[0, -0.163], [0.13, -0.178], [0.192, -0.245], [0.18, -0.33], [0.105, -0.376], [0, -0.386], [-0.105, -0.376], [-0.18, -0.33], [-0.192, -0.245], [-0.13, -0.178]]
  const linhaCorte = new Mesh(new TubeGeometry(new CatmullRomCurve3(plano(corte, Y + 0.002), true), 100, 0.0028, 6, true), aluminioEscuro)
  tampaGrupo.add(linhaCorte)
  const pontosFuro = new CatmullRomCurve3(plano(corte, 0), true).getPoints(64)
  pontosFuro.pop() // a curva fechada repete o primeiro ponto
  const formaFuro = () => new Shape(pontosFuro.map((p) => new Vector2(p.x, -p.z)))

  // painel com o furo (UV como o disco: 0–1 no diâmetro, para o escovado casar)
  const discoComFuro = new Shape(); discoComFuro.absarc(0, 0, RP, 0, Math.PI * 2, false)
  discoComFuro.holes.push(new Path(pontosFuro.slice().reverse().map((p) => new Vector2(p.x, -p.z))))
  const geoAberto = new ShapeGeometry(discoComFuro, 96)
  const uv = geoAberto.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (2 * RP) + 0.5, uv.getY(i) / (2 * RP) + 0.5)
  const painelAberto = new Mesh(geoAberto, matPainel)
  painelAberto.rotation.x = -Math.PI / 2
  painelAberto.position.y = Y + 0.001
  painelAberto.visible = false
  tampaGrupo.add(painelAberto)

  // bocal: paredes que descem do corte para dentro da lata, clareando em cima e escurecendo no fundo
  const FUNDO_FURO = 0.16
  const paredes = (() => {
    const pos = [], cor = [], idx = [], n = pontosFuro.length
    pontosFuro.forEach((p) => {
      pos.push(p.x, Y + 0.001, p.z, p.x * 0.9, Y - FUNDO_FURO, p.z * 0.97 - 0.004)
      cor.push(0.42, 0.44, 0.48, 0.02, 0.02, 0.03)
    })
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; idx.push(2 * i, 2 * j, 2 * i + 1, 2 * j, 2 * j + 1, 2 * i + 1) }
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new Float32BufferAttribute(cor, 3))
    g.setIndex(idx); g.computeVertexNormals()
    return new Mesh(g, new MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: 1, envMapIntensity: 0.3, side: DoubleSide }))
  })()
  const fundoFuro = new Mesh(new ShapeGeometry(formaFuro()), furoMat)
  fundoFuro.rotation.x = -Math.PI / 2
  fundoFuro.position.y = Y - FUNDO_FURO
  fundoFuro.scale.set(0.92, 0.97, 1)
  // plaqueta: a parte do painel que o nariz empurra; dobra para dentro numa dobradiça perto do rebite
  const DOBRA_Z = -0.166
  const plaqueta = new Mesh(new ShapeGeometry(formaFuro()), new MeshStandardMaterial({ color: 0x2c2f36, metalness: 0, roughness: 0.9, envMapIntensity: 0.3, side: DoubleSide }))
  plaqueta.rotation.x = -Math.PI / 2
  plaqueta.position.z = -DOBRA_Z // a forma fica em coordenadas da tampa; o grupo leva a dobradiça para o lugar
  const dobraPlaqueta = new Group()
  dobraPlaqueta.position.set(0, Y - 0.001, DOBRA_Z)
  dobraPlaqueta.add(plaqueta)
  const bocal = new Group()
  bocal.add(paredes, fundoFuro, dobraPlaqueta)
  bocal.visible = false
  tampaGrupo.add(bocal)
  // de onde saem as bolhas: o meio do bocal
  const saidaBolhas = new Object3D()
  saidaBolhas.position.set(0, Y + 0.01, -0.28)
  tampaGrupo.add(saidaBolhas)

  // aba (medida no modelo da MANA: 0,73 do diâmetro): nariz com janela sobre a abertura, rebite perto
  // do centro com a fenda em U, e a argola larga com o furo do dedo na frente. Coordenadas a partir do rebite.
  const RIVETE_Z = -0.13 // colado na borda da abertura: quase nada da aba afunda fora do bocal
  const contornoAba = [[0, -0.2], [0.095, -0.192], [0.138, -0.15], [0.132, -0.075], [0.112, 0], [0.12, 0.09], [0.19, 0.15], [0.24, 0.215], [0.24, 0.305], [0.2, 0.39], [0.12, 0.432], [0, 0.442],
    [-0.12, 0.432], [-0.2, 0.39], [-0.24, 0.305], [-0.24, 0.215], [-0.19, 0.15], [-0.12, 0.09], [-0.112, 0], [-0.132, -0.075], [-0.138, -0.15], [-0.095, -0.192]]
  const aba = new Shape(new CatmullRomCurve3(plano(contornoAba, 0), true).getPoints(140).map((p) => new Vector2(p.x, -p.z)))
  const dedo = new Path(); dedo.absellipse(0, -0.3, 0.14, 0.082, 0, Math.PI * 2, true); aba.holes.push(dedo)
  const janela = new Path(); janela.absellipse(0, 0.13, 0.075, 0.038, 0, Math.PI * 2, true); aba.holes.push(janela)
  const fenda = new Path(); fenda.absarc(0, 0, 0.068, Math.PI * 1.15, Math.PI * 1.85, false); fenda.absarc(0, 0, 0.05, Math.PI * 1.85, Math.PI * 1.15, true); aba.holes.push(fenda)
  const geoAba = new ExtrudeGeometry(aba, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.007, bevelSegments: 4, curveSegments: 40 })
  const dobradica = new Group()
  dobradica.position.set(0, Y + 0.012, RIVETE_Z)
  const pecaAba = new Mesh(geoAba, aluminio)
  pecaAba.rotation.x = -Math.PI / 2
  dobradica.add(pecaAba)
  const rebite = new Mesh(new SphereGeometry(0.03, 24, 12), aluminio)
  rebite.scale.set(1, 0.45, 1)
  rebite.position.set(0, Y + 0.026, RIVETE_Z)
  tampaGrupo.add(rebite) // o rebite fica no painel; a aba gira em volta dele
  tampaGrupo.add(dobradica)
  tampaGrupo.rotation.y = Math.PI

  /** Abre a lata (0–1): a aba levanta em volta do rebite e, passada a metade, o nariz rompe o corte e a plaqueta afunda. */
  function abrir(t) {
    dobradica.rotation.x = -t * 1.57 // 90°: em pé, argola virada para o leitor
    const rompe = MathUtils.clamp((t - 0.35) / 0.45, 0, 1)
    const aberto = rompe > 0
    painelAberto.visible = bocal.visible = aberto
    painelFechado.visible = !aberto
    linhaCorte.visible = !aberto
    dobraPlaqueta.rotation.x = -rompe * 1.75 // a plaqueta dobra e fica pendurada dentro da lata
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
  function definir({ x, y, alt, angulo, inclinaZ = 0, inclinaX = 0, tampa = 0, fixo = null, troca = null, faixa = 0 }) {
    const hv = alturaVisivel(), wv = hv * camera.aspect
    pivo.position.set((x / W - 0.5) * wv, (0.5 - y / H) * hv, 0)
    pivo.scale.setScalar(Math.max(0.0001, ((alt / H) * hv) / ALTURA_TOTAL))
    pivo.rotation.set(MathUtils.degToRad(inclinaX), 0, MathUtils.degToRad(inclinaZ))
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
