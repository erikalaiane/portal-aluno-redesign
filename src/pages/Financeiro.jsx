import { useState } from 'react'
import StatusPill from '../components/StatusPill'
import ParcelaCard from '../components/ParcelaCard'
import { curso, parcelas } from '../data/financeiro'
import { moeda } from '../utils/format'

const filtros = [
  { id: 'todas', label: 'Todas' },
  { id: 'pendente', label: 'Em aberto' },
  { id: 'paga', label: 'Pagas' },
]

export default function Financeiro() {
  const [filtro, setFiltro] = useState('todas')

  const abertas = parcelas.filter((p) => p.status === 'pendente')
  const totalAberto = abertas.reduce((soma, p) => soma + p.valor, 0)
  const lista =
    filtro === 'todas' ? parcelas : parcelas.filter((p) => p.status === filtro)

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Financeiro</h1>

      <section className="rounded-2xl border border-line bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="text-sm text-muted">Total em aberto</p>
          {abertas.length > 0 ? (
            <StatusPill tone="warn">{abertas.length} em aberto</StatusPill>
          ) : (
            <StatusPill tone="ok">Em dia</StatusPill>
          )}
        </div>
        <p className="mt-1 text-4xl font-bold">{moeda(totalAberto)}</p>
        <p className="mt-2 text-sm text-muted">
          {abertas.length} parcela(s) em aberto · {curso}
        </p>
      </section>

      <div className="inline-flex self-start rounded-xl border border-line bg-white p-1">
        {filtros.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFiltro(f.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              filtro === f.id ? 'bg-brand-700 text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {lista.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {lista.map((p) => (
            <ParcelaCard key={p.id} parcela={p} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-line bg-white p-6 text-sm text-muted">
          Nenhuma parcela encontrada.
        </p>
      )}
    </div>
  )
}