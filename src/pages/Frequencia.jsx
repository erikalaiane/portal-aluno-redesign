import StatusPill from '../components/StatusPill'
import Stat from '../components/Stat'
import { disciplinas, presencaAtencao, presencaMinima } from '../data/frequencia'

const totalAulas = disciplinas.reduce((soma, d) => soma + d.aulas, 0)
const totalFaltas = disciplinas.reduce((soma, d) => soma + d.faltas, 0)
const presencaGeral = Math.round(100 - (totalFaltas / totalAulas) * 100)

const presenca = (d) => 100 - (d.faltas / d.aulas) * 100

export default function Frequencia() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Frequência</h1>

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat label="Presença geral" value={`${presencaGeral}%`} />
        <Stat label="Total de faltas" value={totalFaltas} />
        <Stat label="Presença mínima exigida" value={`${presencaMinima}%`} />
      </section>

      <section className="rounded-2xl border border-line bg-white">
        <h2 className="px-5 pt-5 text-xs font-semibold uppercase tracking-wider text-muted">
          Por disciplina
        </h2>

        <ul className="divide-y divide-line">
          {disciplinas.map((d) => {
            const p = presenca(d)
            const atencao = p < presencaAtencao

            return (
              <li key={d.nome} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold">{d.nome}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {d.faltas} falta(s) em {d.aulas} aulas
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold">{Math.round(p)}%</span>
                    <StatusPill tone={atencao ? 'warn' : 'ok'}>
                      {atencao ? 'Atenção' : 'Regular'}
                    </StatusPill>
                  </div>
                </div>

                <div className="relative mt-3 h-2 rounded-full bg-surface">
                  <div
                    className={`h-full rounded-full ${atencao ? 'bg-warn-fg' : 'bg-ok-fg'}`}
                    style={{ width: `${p}%` }}
                  />
                  <div
                    className="absolute -inset-y-1 w-px bg-ink/40"
                    style={{ left: `${presencaMinima}%` }}
                    title={`Presença mínima: ${presencaMinima}%`}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
} 