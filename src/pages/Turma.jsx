import Info from '../components/Info'
import StatusPill from '../components/StatusPill'
import { docentes, turma } from '../data/turma'

const iniciais = (nome) =>
  nome
    .replace(/^Profa?\.\s/, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')

export default function Turma() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Turma</h1>
        <StatusPill tone="neutral">{turma.codigo}</StatusPill>
      </div>

      <section className="grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
        <Info label="Turma" value={turma.codigo} />
        <Info label="Período" value={turma.periodo} />
        <Info label="Modalidade" value={turma.modalidade} />
        <Info label="Nº na turma" value={turma.numero} />
        <Info label="Vigência" value={turma.vigencia} />
        <Info label="Disciplinas" value={docentes.length} />
      </section>

      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
          Disciplinas e professores
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {docentes.map((d) => (
            <article
              key={d.disciplina}
              className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                {iniciais(d.professor)}
              </span>
              <div className="min-w-0">
                <p className="font-semibold">{d.disciplina}</p>
                <p className="text-sm text-muted">{d.professor}</p>
                <p className="mt-1 text-xs text-muted">
                  {d.carga} h · {d.encontro} (ao vivo)
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}