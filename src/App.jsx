import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import Boletim from './pages/Boletim'
import Financeiro from './pages/Financeiro'
import Frequencia from './pages/Frequencia'
import SituacaoCurricular from './pages/SituacaoCurricular'
import HorasPac from './pages/HorasPac'
import Turma from './pages/Turma'
import Carteirinha from './pages/Carteirinha'
import Historico from './pages/Historico'
import Grade from './pages/Grade'
import SegundaChamada from './pages/SegundaChamada'
import Negociacao from './pages/Negociacao'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="boletim" element={<Boletim />} />
        <Route path="financeiro" element={<Financeiro />} />
        <Route path="frequencia" element={<Frequencia />} />
        <Route path="situacao-curricular" element={<SituacaoCurricular />} />
        <Route path="horas-pac" element={<HorasPac />} />
        <Route path="turma" element={<Turma />} />
        <Route path="carteirinha" element={<Carteirinha />} />
        <Route path="historico" element={<Historico />} />
        <Route path="grade" element={<Grade />} />
        <Route path="segunda-chamada" element={<SegundaChamada />} />
        <Route path="negociacao" element={<Negociacao />} />
      </Route>
    </Routes>
  )
}