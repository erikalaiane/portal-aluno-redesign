import { periodos } from './curriculo'

const notas = {
  1: [8.5, 9.0, 7.5, 9.2, 8.0],
  2: [8.0, 7.8, 8.6, 7.2, 9.4],
  3: [9.1, 8.2, 7.0, 8.8, 7.6],
  4: [8.7, 9.3, 8.1, 8.9, 9.0],
}

export const historico = periodos
  .filter((p) => p.status === 'concluido')
  .map((p) => ({
    numero: p.numero,
    disciplinas: p.disciplinas.map((nome, i) => ({
      nome,
      nota: notas[p.numero][i],
    })),
  }))