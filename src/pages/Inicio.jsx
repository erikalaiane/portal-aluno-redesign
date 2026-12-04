import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  ChevronRight,
  FileText,
  GraduationCap,
  Handshake,
  QrCode,
  Timer,
  Wallet,
} from 'lucide-react'
import StatusPill from '../components/StatusPill'
import { aluno, disciplinas } from '../data/boletim'
import { parcelas } from '../data/financeiro'
import { moeda } from '../utils/format'

const atalhos = [
  { label: 'Boletim', to: '/boletim', icon: FileText },
  { label: 'Financeiro', to: '/financeiro', icon: Wallet },
  { label: 'Frequência', to: '/frequencia', icon: CalendarCheck },
  { label: 'Grade', to: '/grade', icon: CalendarDays },
]

const servicos = [
  { titulo: 'Carteirinha de estudante', descricao: 'Documento digital e validação', icon: QrCode, to: '/carteirinha' },
  { titulo: 'Central de Negociação', descricao: 'Parcelar ou renegociar débitos', icon: Handshake, to: '/negociacao' },
  { titulo: 'Histórico escolar', descricao: 'Disciplinas cursadas e CR', icon: GraduationCap, to: '/historico' },
  { titulo: 'Segunda chamada de AV', descricao: 'Solicitar nova data de avaliação', icon: CalendarClock, to: '/segunda-chamada' },
  { titulo: 'Horas PAC', descricao: 'Enviar comprovante de atividade complementar', icon: Timer, to: '/horas-pac' },
]

const comNota = disciplinas.filter((d) => d.media != null)
const mediaParcial = comNota.length
  ? comNota.reduce((soma, d) => soma + d.media, 0) / comNota.length
  : null
const totalFaltas = disciplinas.reduce((soma, d) => soma + (d.faltas ?? 0), 0)

const abertas = parcelas.filter((p) => p.status === 'pendente')
const totalAberto = abertas.reduce((soma, p) => soma + p.valor, 0)
const proxima = abertas[0]

const label = 'text-xs font-semibold uppercase tracking-wider text-muted'

function Tile({ icon: Icon, className = '' }) {
  return (
    <span className={`grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ${className}`}>
      <Icon size={22} />
    </span>
  )
}

export default function Inicio() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Olá, Marina 👋</h1>
        <p className="mt-1 text-sm text-muted">
          {aluno.curso} · Turma {aluno.turma}
        </p>
      </div>

      <section className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
        <BadgeCheck size={36} className="text-ok-fg" />
        <div>
          <p className="text-sm text-muted">Matrícula ativa · válida até</p>
          <p className="text-xl font-bold">{aluno.vigencia.split(' a ')[1]}</p>
        </div>
      </section>

      <section>
        <h2 className={`${label} mb-3`}>Atalhos</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {atalhos.map(({ label: nome, to, icon: Icon }) =>
            to ? (
              <Link
                key={nome}
                to={to}
                className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-white p-5 text-sm font-semibold transition hover:border-brand-600 hover:bg-brand-50/40"
              >
                <Tile icon={Icon} />
                {nome}
              </Link>
            ) : (
              <div
                key={nome}
                title="Em breve"
                className="flex cursor-not-allowed flex-col items-center gap-3 rounded-2xl border border-line bg-white p-5 text-sm font-semibold text-muted opacity-60"
              >
                <Tile icon={Icon} />
                {nome}
              </div>
            )
          )}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-white p-6">
          <h2 className={label}>Boletim · {aluno.periodo}</h2>
          <div className="mt-3 flex gap-8">
            <div>
              <p className="text-sm text-muted">Média parcial</p>
              <p className="text-3xl font-bold">
                {mediaParcial == null ? '—' : mediaParcial.toFixed(1).replace('.', ',')}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted">Faltas</p>
              <p className="text-3xl font-bold">{totalFaltas}</p>
            </div>
          </div>
          <Link
            to="/boletim"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
          >
            Ver boletim <ArrowRight size={16} />
          </Link>
        </article>

        <article className="rounded-2xl border border-line bg-white p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 className={label}>Financeiro</h2>
            {abertas.length > 0 ? (
              <StatusPill tone="warn">{abertas.length} em aberto</StatusPill>
            ) : (
              <StatusPill tone="ok">Em dia</StatusPill>
            )}
          </div>
          <p className="mt-3 text-sm text-muted">Total em aberto</p>
          <p className="text-3xl font-bold">{moeda(totalAberto)}</p>
          {proxima && (
            <p className="mt-1 text-sm text-muted">Vence em {proxima.vencimento}</p>
          )}
          <Link
            to="/financeiro"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
          >
            Ver financeiro <ArrowRight size={16} />
          </Link>
        </article>
      </section>

      <section>
        <h2 className={`${label} mb-3`}>Serviços</h2>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {servicos.map(({ titulo, descricao, icon, to }) => (
            <li key={titulo}>
                <Link
                to={to}
                className="flex w-full items-center gap-4 p-4 transition hover:bg-brand-50/40"
                >
                <Tile icon={icon} />
                <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{titulo}</span>
                    <span className="block text-sm text-muted">{descricao}</span>
                </span>
                <ChevronRight size={20} className="shrink-0 text-muted" />
                </Link>
            </li>
            ))}
        </ul>
      </section>
    </div>
  )
}