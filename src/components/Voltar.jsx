import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Voltar({ to = '/', label = 'Início' }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
    >
      <ArrowLeft size={16} />
      {label}
    </Link>
  )
}