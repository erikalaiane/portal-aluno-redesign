import { Bell } from 'lucide-react'

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between bg-brand-700 px-6 text-white">
      <div className="flex items-center gap-4">
        <img src="/logo-branca.png" alt="UniCarioca" className="h-11 w-auto" />
        <span className="hidden border-l border-white/30 pl-4 text-sm font-semibold sm:block">
            Portal do Aluno
        </span>
        </div>
      <div className="flex items-center gap-4">
        <button
          aria-label="Notificações"
          className="rounded-full p-2 transition hover:bg-white/10"
        >
          <Bell size={20} />
        </button>

        <div className="text-right leading-tight">
          <p className="text-sm font-semibold">MARINA SOUZA LIMA</p>
          <p className="text-xs text-white/70">ANÁLISE E DES. SISTEMAS</p>
        </div>

        <div className="grid size-10 place-items-center rounded-full bg-white/20 text-sm font-bold">
          ML
        </div>
      </div>
    </header>
  )
}