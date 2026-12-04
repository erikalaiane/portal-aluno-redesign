import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import Boletim from './pages/Boletim'
import Financeiro from './pages/Financeiro'
import Frequencia from './pages/Frequencia'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="boletim" element={<Boletim />} />
        <Route path="financeiro" element={<Financeiro />} />
        <Route path="frequencia" element={<Frequencia />} />
      </Route>
    </Routes>
  )
}