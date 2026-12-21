/**
 * lacre-math.js — contas puras do lacre da lata (testadas em tests/lacre.test.js).
 * Num lacre de verdade a lingueta fica presa ao rebite e o anel dobra numa linha à frente dela:
 * atrás da dobra tudo sobe, na frente a ponta desce para dentro do bocal e empurra a plaqueta.
 */
const limitar = (v, a, b) => Math.min(b, Math.max(a, v))
const suave = (a, b, v) => { const t = limitar((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }

export const ANEL_MAX = 1.2 // rad (~69°): em pé, sem deitar para a frente
export const PLAQUETA_MAX = 1.95 // rad: dobrada para dentro e para trás, embaixo do painel

/** Ângulos do anel e da plaqueta com a abertura t (0 a 1; a mola pode passar um pouco disso). */
export function angulosDoLacre(t) {
  const u = limitar(t, 0, 1.06)
  const anel = u * ANEL_MAX
  // a plaqueta vai sempre à frente da ponta do anel: as duas nunca ocupam o mesmo lugar
  return { anel, plaqueta: Math.min(PLAQUETA_MAX, anel * 1.75) }
}

/** Quanto um ponto da aba (x, z do arquivo) acompanha o anel: 0 na lingueta e no rebite, 1 no anel e na ponta. */
export function pesoDoAnel(x, z, m) {
  // o rasgo é um U de cabeça para baixo: reto dos lados e em arco em volta do rebite
  const r = z < m.rebiteZ ? Math.hypot(x, z - m.rebiteZ) : Math.abs(x)
  // a lingueta curva aos poucos até a linha da dobra, em vez de quebrar numa aresta
  return Math.max(suave(m.curvaIni, m.dobra + 0.004, z), suave(m.rasgoDentro, m.rasgoFora, r))
}

/** Gira [y, z] em volta da dobra, pelo ângulo a. */
export const girarNaDobra = (y, z, y0, z0, a) => {
  const c = Math.cos(a), s = Math.sin(a), dy = y - y0, dz = z - z0
  return [y0 + dy * c - dz * s, z0 + dy * s + dz * c]
}
