import { useState } from 'react'
import { Check, Copy, Receipt } from 'lucide-react'
import StatusPill from './StatusPill'
import { moeda } from '../utils/format'

export default function ParcelaCard({ parcela }) {
  const [copiado, setCopiado] = useState(false)
  const pendente = parcela.status === 'pendente'

  async function copiar() {
    try {
      await navigator.clipboard.writeText(parcela.codigo)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      // o navegador pode bloquear o acesso à área de transferência
    }
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
        <div className="flex-1 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-bold uppercase tracking-tight">
              {parcela.descricao} · {parcela.competencia}
            </h3>
            <p className="mt-1 text-sm text-muted">Vencimento {parcela.vencimento}</p>
          </div>
          <p className="text-lg font-bold">{moeda(parcela.valor)}</p>
        </div>

        <div className="mt-3">
          <StatusPill tone={pendente ? 'warn' : 'ok'}>
            {pendente ? 'Pendente' : 'Paga'}
          </StatusPill>
        </div>

        {pendente && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-surface p-3">
            <code className="min-w-0 flex-1 truncate text-sm text-muted">
              {parcela.codigo}
            </code>
            <button
              type="button"
              onClick={copiar}
              aria-label="Copiar código de barras"
              title={copiado ? 'Copiado!' : 'Copiar código'}
              className="grid size-9 shrink-0 place-items-center rounded-lg text-brand-700 transition hover:bg-brand-50"
            >
              {copiado ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        className="flex w-full items-center justify-center gap-2 border-t border-line py-3.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
      >
        <Receipt size={18} />
        Ver detalhes do boleto
      </button>
    </article>
  )
}