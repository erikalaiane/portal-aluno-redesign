import Stat from '../components/Stat'
import StatusPill from '../components/StatusPill'
import Voltar from '../components/Voltar'
import { historico } from '../data/historico'

const fmt = (n) => n.toFixed(1).replace('.', ',')
const media = (lista) => lista.reduce((soma, d) => soma + d.nota, 0) / lista.length

const todas = historico.flatMap((p) => p.disciplinas)

export default function Historico() {
  return (
    <div className="flex flex-col gap-6">
      <Voltar />
      <h1 className="text-2xl font-bold">Histórico escolar</h1>

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat label="Coeficiente de rendimento (CR)" value={fmt(media(todas))} />
        <Stat label="Disciplinas cursadas" value={todas.length} />
        <Stat label="Aprovação" value="100%" />
      </section>

      {historico.map((p) => (
        <section
          key={p.numero}
          className="overflow-hidden rounded-2xl border border-line bg-white"
        >
          <div className="flex items-center justify-between px-5 pt-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
              {p.numero}º período
            </h2>
            <span className="text-sm text-muted">Média {fmt(media(p.disciplinas))}</span>
          </div>

          <ul className="mt-2 divide-y divide-line border-t border-line">
            {p.disciplinas.map((d) => (
              <li
                key={d.nome}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <span className="font-medium">{d.nome}</span>
                <div className="flex items-center gap-4">
                  <span className="font-bold">{fmt(d.nota)}</span>
                  <StatusPill tone="ok">Aprovado</StatusPill>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}