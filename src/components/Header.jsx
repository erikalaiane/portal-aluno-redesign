import { Bell } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-brand-700 text-white">
      <div className="mx-auto flex h-20 max-w-350 items-center justify-between px-6">
            <div className="flex items-center gap-5">
                <img
                src="/logo-branca.png"
                alt="UniCarioca"
                className="h-14 w-auto"
                />
                <span className="hidden border-l border-white/30 pl-5 text-lg font-bold tracking-tight sm:block">
                Portal do Aluno
                </span>
            </div>

            <div className="flex items-center gap-5">
                <button
                aria-label="Notificações"
                className="rounded-full p-2 transition hover:bg-white/10"
                >
                <Bell size={22} />
                </button>

                <div className="text-right leading-tight">
                <p className="text-sm font-semibold">MARINA SOUZA LIMA</p>
                <p className="text-xs text-white/70">ANÁLISE E DES. SISTEMAS</p>
                </div>

                <div className="grid size-12 place-items-center rounded-full bg-white/20 text-sm font-bold">
                ML
                </div>
            </div>
            </div>
    </header>
  )
}