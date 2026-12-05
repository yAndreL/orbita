/**
 * rotulos.js — desenha o rótulo de cada sabor num canvas (com as fontes da página já carregadas)
 * e devolve, por sabor, o canvas (textura da lata 3D) e um URL blob: (miniaturas). O rótulo dá a volta na lata: a frente fica no meio (x = 50%),
 * o verso (ingredientes e código de barras) fica nas pontas, que se encontram atrás.
 */
export const ROTULO = { largura: 1257, altura: 814 } // proporção de lata fina de 350 ml (circunferência ÷ altura do rótulo ≈ 1,545)

const CREME = '#FFF4DE', TINTA = '#1E2459', ESTRELA = '#FFD447', RASTRO = '#FF5FA2'

function semente(n) { let s = n; return () => (s = (s * 16807) % 2147483647) / 2147483647 }

function estrela(ctx, x, y, r) {
  ctx.beginPath()
  ctx.moveTo(x, y - r)
  ctx.quadraticCurveTo(x + r * 0.15, y - r * 0.15, x + r, y)
  ctx.quadraticCurveTo(x + r * 0.15, y + r * 0.15, x, y + r)
  ctx.quadraticCurveTo(x - r * 0.15, y + r * 0.15, x - r, y)
  ctx.quadraticCurveTo(x - r * 0.15, y - r * 0.15, x, y - r)
  ctx.fill()
}

function pilula(ctx, cx, cy, texto, fonte, fundo, cor) {
  ctx.font = fonte
  const w = ctx.measureText(texto).width + 44, h = parseInt(fonte.match(/(\d+)px/)[1], 10) * 1.7
  ctx.fillStyle = fundo
  ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill()
  ctx.lineWidth = 5; ctx.strokeStyle = TINTA; ctx.stroke()
  ctx.fillStyle = cor; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillText(texto, cx, cy + 2)
}

function desenhar(s) {
  const { largura: W, altura: H } = ROTULO
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const ctx = c.getContext('2d')
  const rnd = semente(s.id.length * 977 + 13)

  ctx.fillStyle = s.chao; ctx.fillRect(0, 0, W, H)

  // céu de bolhas e estrelas
  for (let i = 0; i < 70; i++) {
    const x = rnd() * W, y = 40 + rnd() * (H - 80), r = 4 + rnd() * 12
    if (i % 3) { ctx.globalAlpha = 0.35; ctx.strokeStyle = s.tinta; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke() }
    else { ctx.globalAlpha = 0.85; ctx.fillStyle = CREME; estrela(ctx, x, y, r + 6) }
  }
  ctx.globalAlpha = 1

  // faixas da borda
  ctx.fillStyle = TINTA; ctx.fillRect(0, 0, W, 22); ctx.fillRect(0, H - 22, W, 22)

  // planeta da frente, atrás da marca
  const cx = W / 2
  ctx.fillStyle = s.tinta
  ctx.beginPath(); ctx.arc(cx + 30, H * 0.62, H * 0.2, 0, Math.PI * 2); ctx.fill()
  ctx.save(); ctx.translate(cx + 30, H * 0.62); ctx.rotate(-0.25)
  ctx.strokeStyle = ESTRELA; ctx.lineWidth = 16
  ctx.beginPath(); ctx.ellipse(0, 0, H * 0.32, H * 0.06, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore()
  ctx.fillStyle = 'rgba(255,255,255,.14)'
  ctx.beginPath(); ctx.arc(cx + 2, H * 0.56, 22, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.arc(cx + 80, H * 0.7, 14, 0, Math.PI * 2); ctx.fill()

  // marca em pé, de baixo para cima
  const marca = 'ÓRBITA'
  ctx.save(); ctx.translate(cx - 50, H / 2); ctx.rotate(-Math.PI / 2)
  let tam = 200
  ctx.font = `900 ${tam}px "Unbounded Variable"`
  tam = tam * (H * 0.8) / ctx.measureText(marca).width
  ctx.font = `900 ${tam}px "Unbounded Variable"`
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillStyle = TINTA; ctx.fillText(marca, 7, 9)
  ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = TINTA; ctx.strokeText(marca, 0, 0)
  ctx.fillStyle = CREME; ctx.fillText(marca, 0, 0)
  ctx.restore()

  // sabor e volume
  pilula(ctx, cx + 100, H * 0.15, s.nome.toUpperCase(), '800 28px "Unbounded Variable"', CREME, TINTA)
  pilula(ctx, cx + 100, H * 0.87, '350 ml', '650 26px "Instrument Sans Variable"', s.tinta, CREME)
  ctx.fillStyle = RASTRO; estrela(ctx, cx + 150, H * 0.3, 18)

  // verso: um painel só, centralizado nas costas da lata (x = 0 = W, onde as pontas se encontram).
  // Desenhado nas duas pontas do canvas; cada metade é cortada pela borda e as duas formam o painel.
  const LARG = 330, MARGEM = 26, util = LARG - 2 * MARGEM
  const quebrar = (texto, fonte) => {
    ctx.font = fonte
    const linhas = []
    let atual = ''
    for (const p of texto.split(' ')) {
      const teste = atual ? `${atual} ${p}` : p
      if (ctx.measureText(teste).width > util && atual) { linhas.push(atual); atual = p } else atual = teste
    }
    if (atual) linhas.push(atual)
    return linhas
  }
  const fonteTexto = '500 22px "Instrument Sans Variable"'
  const blocos = [
    `Refrigerante gaseificado sabor ${s.nome.toLowerCase()}.`,
    `Água gaseificada, suco de ${s.nome.toLowerCase()}, açúcar e ácido cítrico.`,
    'Sirva a 4 °C. Marca fictícia.',
  ].map((t) => quebrar(t, fonteTexto))
  const verso = (centro) => {
    const x0 = centro - LARG / 2, topo = 70, alt = H - 140
    ctx.fillStyle = CREME
    ctx.beginPath(); ctx.roundRect(x0, topo, LARG, alt, 26); ctx.fill()
    ctx.lineWidth = 5; ctx.strokeStyle = TINTA; ctx.stroke()
    ctx.save()
    ctx.beginPath(); ctx.roundRect(x0, topo, LARG, alt, 26); ctx.clip()
    ctx.fillStyle = TINTA; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'
    let fonteTitulo = 30
    ctx.font = `800 ${fonteTitulo}px "Unbounded Variable"`
    while (ctx.measureText(s.planeta.toUpperCase()).width > util && fonteTitulo > 14) { fonteTitulo -= 1; ctx.font = `800 ${fonteTitulo}px "Unbounded Variable"` }
    let y = topo + 60
    ctx.fillText(s.planeta.toUpperCase(), x0 + MARGEM, y)
    ctx.font = fonteTexto
    y += 46
    for (const linhas of blocos) { for (const l of linhas) { ctx.fillText(l, x0 + MARGEM, y); y += 30 } y += 16 }
    const barrasY = topo + alt - 150
    for (let i = 0; i < 46; i++) { const w = [2, 3, 5][(i * 7) % 3]; ctx.fillRect(x0 + MARGEM + i * (util / 46), barrasY, w, 96) }
    ctx.font = '500 18px "Instrument Sans Variable"'
    ctx.fillText('7 891234 567890', x0 + MARGEM, barrasY + 122)
    ctx.restore()
  }
  verso(0); verso(W)

  return new Promise((ok) => c.toBlob((b) => ok({ canvas: c, url: URL.createObjectURL(b) }), 'image/png'))
}

export async function gerarRotulos(sabores) {
  return Promise.all(sabores.map(desenhar))
}

/** Faixa do ombro da lata: a cor escura do sabor com um texto que dá a volta. */
export function desenharFaixa(s) {
  const c = document.createElement('canvas')
  c.width = 2048; c.height = 128
  const ctx = c.getContext('2d')
  ctx.fillStyle = s.tinta; ctx.fillRect(0, 0, c.width, c.height)
  ctx.fillStyle = '#FFF4DE'
  ctx.font = '500 46px "Instrument Sans Variable"'
  ctx.textBaseline = 'middle'
  const frase = `ÓRBITA  ✦  REFRIGERANTE DE ${s.nome.toUpperCase()}  ✦  COM GÁS DE OUTRO PLANETA  ✦  `
  // a frase cabe um número inteiro de vezes na volta: sem emenda cortada
  const w = ctx.measureText(frase).width
  const vezes = Math.max(1, Math.round(c.width / w))
  ctx.setTransform(c.width / (vezes * w), 0, 0, 1, 0, 0)
  for (let i = 0; i < vezes; i++) ctx.fillText(frase, i * w, 70)
  return c
}
