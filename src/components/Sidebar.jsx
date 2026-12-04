import { NavLink } from 'react-router-dom'
import {
  Home,
  FileText,
  Wallet,
  CalendarCheck,
  GraduationCap,
  Timer,
  Users,
} from 'lucide-react'

const items = [
  { label: 'Início', to: '/', icon: Home },
  { label: 'Boletim', to: '/boletim', icon: FileText },
  { label: 'Financeiro', to: '/financeiro', icon: Wallet },
  { label: 'Frequência', to: '/frequencia', icon: CalendarCheck },
  { label: 'Situação curricular', to: '/situacao-curricular', icon: GraduationCap },
  { label: 'Horas PAC', to: '/horas-pac', icon: Timer },
  { label: 'Turma', to: '/turma', icon: Users },
]

const base = 'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium'

function IconTile({ icon: Icon, active }) {
  return (
    <span
      className={`grid size-9 place-items-center rounded-xl ${
        active ? 'bg-brand-700 text-white' : 'bg-brand-50 text-brand-700'
      }`}
    >
      <Icon size={18} />
    </span>
  )
}

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 self-start rounded-2xl border border-line bg-white p-3 md:block">
      <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-muted">
        Menu
      </p>

      <nav className="flex flex-col gap-1">
        {items.map((item) =>
          item.to ? (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `${base} transition ${
                  isActive ? 'bg-brand-50 text-brand-800' : 'text-ink hover:bg-surface'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <IconTile icon={item.icon} active={isActive} />
                  {item.label}
                </>
              )}
            </NavLink>
          ) : (
            <div
              key={item.label}
              title="Em breve"
              className={`${base} cursor-not-allowed text-muted opacity-60`}
            >
              <IconTile icon={item.icon} />
              {item.label}
            </div>
          )
        )}
      </nav>
    </aside>
  )
}