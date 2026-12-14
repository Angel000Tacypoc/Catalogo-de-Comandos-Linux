import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import WildcardsPage from './pages/WildcardsPage'
import OperatorsPage from './pages/OperatorsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/wildcards" element={<WildcardsPage />} />
      <Route path="/operators" element={<OperatorsPage />} />
    </Routes>
  )
}
