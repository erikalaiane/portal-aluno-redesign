import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import Voltar from '../components/Voltar'
import { disciplinas } from '../data/boletim'
import { campo } from '../utils/estilos'

const vazio = { disciplina: disciplinas[0].nome, data: '', motivo: '' }

export default function SegundaChamada() {
  const [form, setForm] = useState(vazio)
  const [protocolo, setProtocolo] = useState(null)

  function atualizar(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function enviar(e) {
    e.preventDefault()
    setProtocolo(`2026${String(Date.now()).slice(-6)}`)
  }

  function novaSolicitacao() {
    setForm(vazio)
    setProtocolo(null)
  }

  return (
    <div className="flex flex-col gap-6">
      <Voltar />
      <h1 className="text-2xl font-bold">Segunda chamada de AV</h1>

      {protocolo ? (
        <section className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-white p-6">
          <CheckCircle2 size={40} className="text-ok-fg" />
          <div>
            <h2 className="text-lg font-bold">Solicitação enviada</h2>
            <p className="mt-1 text-sm text-muted">
              Protocolo <span className="font-semibold text-ink">{protocolo}</span> ·{' '}
              {form.disciplina}
            </p>
            <p className="mt-1 text-sm text-muted">
              A secretaria responde em até 5 dias úteis.
            </p>
          </div>
          <button
            type="button"
            onClick={novaSolicitacao}
            className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
          >
            Nova solicitação
          </button>
        </section>
      ) : (
        <form
          onSubmit={enviar}
          className="grid gap-4 rounded-2xl border border-line bg-white p-6 sm:grid-cols-2"
        >
          <label className="text-sm font-semibold sm:col-span-2">
            Disciplina
            <select
              name="disciplina"
              value={form.disciplina}
              onChange={atualizar}
              className={`${campo} mt-1.5 font-normal`}
            >
              {disciplinas.map((d) => (
                <option key={d.nome}>{d.nome}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-semibold sm:col-span-2">
            Data da avaliação perdida
            <input
              name="data"
              type="date"
              value={form.data}
              onChange={atualizar}
              className={`${campo} mt-1.5 font-normal`}
              required
            />
          </label>

          <label className="text-sm font-semibold sm:col-span-2">
            Motivo
            <textarea
              name="motivo"
              rows={4}
              value={form.motivo}
              onChange={atualizar}
              placeholder="Conte brevemente o que aconteceu"
              className={`${campo} mt-1.5 font-normal`}
              required
            />
          </label>

          <div className="flex justify-end sm:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              Enviar solicitação
            </button>
          </div>
        </form>
      )}
    </div>
  )
}