import { useState } from 'react'
import { Plus } from 'lucide-react'
import Stat from '../components/Stat'
import StatusPill from '../components/StatusPill'
import { atividades as inicial, categorias, metaHoras } from '../data/pac'

const somar = (lista) => lista.reduce((soma, a) => soma + a.horas, 0)

const campo =
  'w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100'

const vazio = { titulo: '', categoria: categorias[0], horas: '' }

export default function HorasPac() {
  const [atividades, setAtividades] = useState(inicial)
  const [aberto, setAberto] = useState(false)
  const [form, setForm] = useState(vazio)

  const validadas = somar(atividades.filter((a) => a.status === 'validada'))
  const emAnalise = somar(atividades.filter((a) => a.status === 'analise'))
  const faltam = Math.max(0, metaHoras - validadas)
  const progresso = Math.min(100, Math.round((validadas / metaHoras) * 100))

  function atualizar(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function enviar(e) {
    e.preventDefault()
    const horas = Number(form.horas)
    if (!form.titulo.trim() || horas <= 0) return

    setAtividades([
      {
        id: Date.now(),
        titulo: form.titulo.trim(),
        categoria: form.categoria,
        horas,
        data: new Date().toLocaleDateString('pt-BR'),
        status: 'analise',
      },
      ...atividades,
    ])
    setForm(vazio)
    setAberto(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Horas PAC</h1>
        <button
          type="button"
          onClick={() => setAberto(!aberto)}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
        >
          <Plus size={18} />
          Enviar comprovante
        </button>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat label="Horas validadas" value={`${validadas} h`} />
        <Stat label="Em análise" value={`${emAnalise} h`} />
        <Stat label="Faltam" value={`${faltam} h`} />
      </section>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">
            {validadas} h de {metaHoras} h exigidas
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

      {aberto && (
        <form
          onSubmit={enviar}
          className="grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2"
        >
          <label className="text-sm font-semibold sm:col-span-2">
            Atividade
            <input
              name="titulo"
              value={form.titulo}
              onChange={atualizar}
              placeholder="Ex.: Curso de React"
              className={`${campo} mt-1.5 font-normal`}
              required
            />
          </label>

          <label className="text-sm font-semibold">
            Categoria
            <select
              name="categoria"
              value={form.categoria}
              onChange={atualizar}
              className={`${campo} mt-1.5 font-normal`}
            >
              {categorias.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-semibold">
            Horas
            <input
              name="horas"
              type="number"
              min="1"
              value={form.horas}
              onChange={atualizar}
              className={`${campo} mt-1.5 font-normal`}
              required
            />
          </label>

          <div className="flex justify-end gap-2 sm:col-span-2">
            <button
              type="button"
              onClick={() => setAberto(false)}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-muted transition hover:bg-surface"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              Enviar
            </button>
          </div>
        </form>
      )}

      <section className="overflow-hidden rounded-2xl border border-line bg-white">
        <h2 className="px-5 pt-5 text-xs font-semibold uppercase tracking-wider text-muted">
          Atividades
        </h2>

        <ul className="mt-2 divide-y divide-line border-t border-line">
          {atividades.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div className="min-w-0">
                <p className="font-semibold">{a.titulo}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {a.categoria} · {a.data}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold">{a.horas} h</span>
                <StatusPill tone={a.status === 'validada' ? 'ok' : 'warn'}>
                  {a.status === 'validada' ? 'Validada' : 'Em análise'}
                </StatusPill>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}