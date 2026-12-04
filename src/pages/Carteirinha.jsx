import { useState } from 'react'
import { QrCode, ShieldCheck, Camera } from 'lucide-react'
import StatusPill from '../components/StatusPill'
import Voltar from '../components/Voltar'
import { aluno } from '../data/boletim'

const iniciais = aluno.nome
  .split(' ')
  .slice(0, 2)
  .map((parte) => parte[0])
  .join('')

const validade = aluno.vigencia.split(' a ')[1]

const rotulo = 'text-xs uppercase tracking-wider text-white/70'

export default function Carteirinha() {

  // Estado da foto
  const [foto, setFoto] = useState(null)

  // Selecionar foto
  function handleFoto(event) {
    const arquivo = event.target.files[0]

    if (arquivo) {
      setFoto(URL.createObjectURL(arquivo))
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <Voltar />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Carteirinha de estudante</h1>
        <StatusPill tone="ok">Ativa</StatusPill>
      </div>

      <article className="mx-auto w-full max-w-md rounded-3xl bg-linear-to-br from-brand-600 to-brand-800 p-6 text-white shadow-lg">
        <div className="flex items-center justify-between gap-3">
        <img
            src="/logo-branca.png"
            alt="UniCarioca"
            className="h-10 w-auto object-contain"
        />

        <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold tracking-wide text-brand-700">
            MATRICULADO
        </span>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <label className="group relative grid size-20 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-2xl bg-white/20 text-2xl font-bold">
            {foto ? (
                <img
                src={foto}
                alt="Foto do estudante"
                className="size-full object-cover"
                />
            ) : (
                iniciais
            )}

            <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                <Camera size={22} className="text-white" />
            </span>

            <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFoto}
            />
            </label>
          <div className="min-w-0">
            <p className="text-lg font-bold leading-tight">{aluno.nome}</p>
            <p className="mt-1 text-sm text-white/80">{aluno.curso}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className={rotulo}>Matrícula</dt>
            <dd className="mt-1 font-semibold">{aluno.matricula}</dd>
          </div>
          <div>
            <dt className={rotulo}>Válida até</dt>
            <dd className="mt-1 font-semibold">{validade}</dd>
          </div>
        </dl>

        <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-4 text-ink">
          <QrCode size={72} className="shrink-0" />
          <p className="text-sm text-muted">Apresente este QR Code para validar o documento.</p>
        </div>
      </article>

      <p className="mx-auto flex items-center gap-2 text-sm text-muted">
        <ShieldCheck size={16} />
        Documento fictício, apenas para demonstração.
      </p>
    </div>
  )
}