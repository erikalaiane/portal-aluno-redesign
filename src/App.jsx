import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Pagina from './pages/Pagina'
import Boletim from './pages/Boletim'
import Financeiro from './pages/Financeiro'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Pagina titulo="Início" />} />
        <Route path="boletim" element={<Pagina titulo="Boletim" />} />
        <Route path="financeiro" element={<Pagina titulo="Financeiro" />} />
        <Route path="frequencia" element={<Pagina titulo="Frequência" />} />
        <Route path="boletim" element={<Boletim />} />
        <Route path="financeiro" element={<Financeiro />} />
      </Route>
    </Routes>
  )
}