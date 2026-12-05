/** abertura-math.js — progresso da abertura (0–100) pelas tarefas concluídas. */
export const PESOS = { fontes: 30, rotulos: 30, cena: 40 }

export const progressoCarga = (feitas = {}) =>
  Object.entries(PESOS).reduce((soma, [tarefa, peso]) => soma + (feitas[tarefa] ? peso : 0), 0)
