import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import Voltar from '../components/Voltar'
import { parcelas } from '../data/financeiro'
import { moeda } from '../utils/format'

const abertas = parcelas.filter((p) => p.status === 'pendente')
const opcoes = [1, 2, 3, 4, 5, 6]

export default function Negociacao() {
  const [selecionadas, setSelecionadas] = useState(abertas.map((p) => p.id))
  const [vezes, setVezes] = useState(1)
  const [confirmado, setConfirmado] = useState(false)

  const total = abertas
    .filter((p) => selecionadas.includes(p.id))
    .reduce((soma, p) => soma + p.valor, 0)

  function alternar(id) {
    setSelecionadas((atual) =>
      atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]
    )
  }

  function refazer() {
    setSelecionadas(abertas.map((p) => p.id))
    setVezes(1)
    setConfirmado(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <Voltar />
      <h1 className="text-2xl font-bold">Central de Negociação</h1>

      {abertas.length === 0 ? (
        <p className="rounded-2xl border border-line bg-white p-6 text-sm text-muted">
          Você não tem débitos em aberto.
        </p>
      ) : confirmado ? (
        <section className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-white p-6">
          <CheckCircle2 size={40} className="text-ok-fg" />
          <div>
            <h2 className="text-lg font-bold">Acordo registrado</h2>
            <p className="mt-1 text-sm text-muted">
              {vezes}x de {moeda(total / vezes)} · total de {moeda(total)}
            </p>
          </div>
          <button
            type="button"
            onClick={refazer}
            className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
          >
            Fazer nova simulação
          </button>
        </section>
      ) : (
        <>
          <section className="rounded-2xl border border-line bg-white">
            <h2 className="px-5 pt-5 text-xs font-semibold uppercase tracking-wider text-muted">
              1. Escolha as parcelas
            </h2>
            <ul className="mt-2 divide-y divide-line border-t border-line">
              {abertas.map((p) => (
                <li key={p.id}>
                  <label className="flex cursor-pointer items-center gap-4 p-5">
                    <input
                      type="checkbox"
                      checked={selecionadas.includes(p.id)}
                      onChange={() => alternar(p.id)}
                      className="size-5 accent-brand-700"
                    />
                    <span className="flex-1">
                      <span className="block font-semibold uppercase">
                        {p.descricao} · {p.competencia}
                      </span>
                      <span className="block text-sm text-muted">
                        Vencimento {p.vencimento}
                      </span>
                    </span>
                    <span className="font-bold">{moeda(p.valor)}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
              2. Escolha em quantas vezes
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {opcoes.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setVezes(n)}
                  className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                    vezes === n
                      ? 'border-brand-700 bg-brand-700 text-white'
                      : 'border-line text-muted hover:text-ink'
                  }`}
                >
                  {n}x
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Resumo
            </h2>
            <p className="mt-3 text-sm text-muted">Valor de cada parcela</p>
            <p className="text-3xl font-bold">
              {vezes}x de {moeda(total / vezes)}
            </p>
            <p className="mt-1 text-sm text-muted">
              Total negociado: {moeda(total)} · simulação sem juros (projeto conceito)
            </p>
            <button
              type="button"
              disabled={total === 0}
              onClick={() => setConfirmado(true)}
              className="mt-5 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirmar acordo
            </button>
          </section>
        </>
      )}
    </div>
  )
}