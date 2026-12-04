import StatusPill from '../components/StatusPill'
import { aluno, disciplinas } from '../data/boletim'

const fmt = (n) => (n == null ? '—' : n.toFixed(1).replace('.', ','))

const comNota = disciplinas.filter((d) => d.media != null)
const mediaParcial = comNota.length
  ? comNota.reduce((soma, d) => soma + d.media, 0) / comNota.length
  : null
const totalFaltas = disciplinas.reduce((soma, d) => soma + (d.faltas ?? 0), 0)

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  )
}

function Resultado({ valor }) {
  if (valor === 'Aprovado') return <StatusPill tone="ok">Aprovado</StatusPill>
  return <StatusPill tone="warn">Em andamento</StatusPill>
}

export default function Boletim() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Boletim</h1>
        <StatusPill tone="neutral">Período {aluno.periodo}</StatusPill>
      </div>

      <section className="grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
        <Info label="Aluno" value={aluno.nome} />
        <Info label="Curso" value={aluno.curso} />
        <Info label="Turma" value={aluno.turma} />
        <Info label="Matrícula" value={aluno.matricula} />
        <Info label="Período" value={aluno.periodo} />
        <Info label="Vigência" value={aluno.vigencia} />
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat label="Disciplinas no período" value={disciplinas.length} />
        <Stat label="Média parcial" value={fmt(mediaParcial)} />
        <Stat label="Faltas" value={totalFaltas} />
      </section>

      <section className="rounded-2xl border border-line bg-white">
        <h2 className="px-5 pt-5 text-xs font-semibold uppercase tracking-wider text-muted">
          Notas
        </h2>

        <div className="overflow-x-auto p-2">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-muted">
                <th className="px-3 py-3 font-semibold">Disciplina</th>
                <th className="px-3 py-3 text-center font-semibold">AV</th>
                <th className="px-3 py-3 text-center font-semibold">Faltas</th>
                <th className="px-3 py-3 text-center font-semibold">Média final</th>
                <th className="px-3 py-3 font-semibold">Resultado</th>
              </tr>
            </thead>
            <tbody>
              {disciplinas.map((d) => (
                <tr key={d.nome} className="border-t border-line">
                  <td className="px-3 py-4 font-medium">{d.nome}</td>
                  <td className="px-3 py-4 text-center">{fmt(d.av)}</td>
                  <td className="px-3 py-4 text-center">{d.faltas ?? '—'}</td>
                  <td className="px-3 py-4 text-center font-bold">{fmt(d.media)}</td>
                  <td className="px-3 py-4">
                    <Resultado valor={d.resultado} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}