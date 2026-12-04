import { CheckCircle2, ChevronDown, Clock } from 'lucide-react'
import Stat from '../components/Stat'
import StatusPill from '../components/StatusPill'
import { cargaTotal, periodos } from '../data/curriculo'

const concluidos = periodos.filter((p) => p.status === 'concluido')
const horasConcluidas = concluidos.reduce((soma, p) => soma + p.horas, 0)
const horasRestantes = cargaTotal - horasConcluidas
const progresso = Math.round((horasConcluidas / cargaTotal) * 100)

const horas = (n) => `${n.toLocaleString('pt-BR')} h`

export default function SituacaoCurricular() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Situação curricular</h1>

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat label="Horas concluídas" value={horas(horasConcluidas)} />
        <Stat label="Horas restantes" value={horas(horasRestantes)} />
        <Stat label="Períodos concluídos" value={`${concluidos.length} de ${periodos.length}`} />
      </section>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">
            {horas(horasConcluidas)} de {horas(cargaTotal)}
          </span>
          <span className="font-bold">{progresso}%</span>
        </div>
        <div className="mt-3 h-3 rounded-full bg-surface">
          <div
            className="h-full rounded-full bg-brand-700"
            style={{ width: `${progresso}%` }}
          />
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-line bg-white">
        <h2 className="px-5 pt-5 text-xs font-semibold uppercase tracking-wider text-muted">
          Por período
        </h2>

        <div className="mt-2 divide-y divide-line border-t border-line">
          {periodos.map((p) => {
            const concluido = p.status === 'concluido'

            return (
              <details key={p.numero} open={!concluido} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 transition hover:bg-brand-50/40 [&::-webkit-details-marker]:hidden">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-lg font-bold text-brand-700">
                    {p.numero}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{p.numero}º período</span>
                    <span className="block text-sm text-muted">
                      {p.disciplinas.length} disciplinas · {p.horas} h
                    </span>
                  </span>
                  <StatusPill tone={concluido ? 'ok' : 'warn'}>
                    {concluido ? 'Concluído' : 'Em andamento'}
                  </StatusPill>
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-muted transition group-open:rotate-180"
                  />
                </summary>

                <ul className="grid gap-2 px-5 pb-5 sm:grid-cols-2">
                  {p.disciplinas.map((nome) => (
                    <li
                      key={nome}
                      className="flex items-center gap-2 rounded-xl bg-surface px-3 py-2.5 text-sm"
                    >
                      {concluido ? (
                        <CheckCircle2 size={16} className="shrink-0 text-ok-fg" />
                      ) : (
                        <Clock size={16} className="shrink-0 text-warn-fg" />
                      )}
                      {nome}
                    </li>
                  ))}
                </ul>
              </details>
            )
          })}
        </div>
      </section>
    </div>
  )
}