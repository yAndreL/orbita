/** bichos-math.js — contas puras do motor dos personagens (testadas em tests/bichos.test.js). */

/**
 * Piscadas: devolve uma função (t, i) com a abertura do olho i (0 fechado, 1 aberto). Os olhos piscam
 * fora de sincronia e, às vezes, duas vezes seguidas. `sorte` é trocável nos testes.
 */
export function piscador(sorte = Math.random) {
  let proxima = 1 + sorte() * 2, dupla = false
  return (t, i = 0) => {
    if (t > proxima + 0.75) { proxima = t + 2 + sorte() * 3; dupla = sorte() < 0.3 }
    const fase = (k) => { const x = (t - proxima - i * 0.035 - k * 0.28) / 0.17; return x > 0 && x < 1 ? Math.sin(Math.PI * x) : 0 }
    return Math.max(0, 1 - Math.max(fase(0), dupla ? fase(1) : 0))
  }
}

/** Direção do olhar: do centro do personagem até o ponteiro, de −1 a 1, sem passar do limite do olho. */
export function direcao(dx, dy, alcance = 260) {
  const dist = Math.hypot(dx, dy) || 1, k = Math.min(1, dist / alcance)
  return [(dx / dist) * k, (dy / dist) * k]
}
