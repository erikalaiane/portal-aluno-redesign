import StatusPill from '../components/StatusPill'
import Voltar from '../components/Voltar'
import { docentes } from '../data/turma'

const dias = ['Segundas', 'Terças', 'Quartas', 'Quintas', 'Sextas']

const aulas = docentes.map((d) => {
  const [dia, hora] = d.encontro.split(', ')
  return { ...d, dia, hora }
})

const hoje = new Date().getDay() - 1 // 0 = segunda, 4 = sexta

export default function Grade() {
  return (
    <div className="flex flex-col gap-6">
      <Voltar />
      <h1 className="text-2xl font-bold">Grade semanal</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {dias.map((dia, i) => {
          const doDia = aulas.filter((a) => a.dia === dia)
          const ehHoje = i === hoje

          return (
            <section
              key={dia}
              className={`rounded-2xl border bg-white p-4 ${
                ehHoje ? 'border-brand-600' : 'border-line'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-bold">{dia.slice(0, -1)}</h2>
                {ehHoje && <StatusPill tone="ok">Hoje</StatusPill>}
              </div>

              {doDia.length > 0 ? (
                <ul className="mt-3 flex flex-col gap-2">
                  {doDia.map((a) => (
                    <li key={a.disciplina} className="rounded-xl bg-brand-50 p-3">
                      <p className="text-xs font-bold text-brand-700">{a.hora}</p>
                      <p className="mt-0.5 text-sm font-semibold">{a.disciplina}</p>
                      <p className="mt-0.5 text-xs text-muted">{a.professor}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-muted">Sem aulas</p>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}