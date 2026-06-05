import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import StatusBar from './components/StatusBar'
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import NovoRegistro from './pages/NovoRegistro'
import Sucesso from './pages/Sucesso'
import Historico from './pages/Historico'
import Perfil from './pages/Perfil'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div style={{ maxWidth: 430, margin: '0 auto', minHeight: '100vh', background: 'var(--bg)', position: 'relative' }}>
          <StatusBar />
          <Routes>
            <Route path="/" element={<><Home /><BottomNav /></>} />
            <Route path="/novo" element={<NovoRegistro />} />
            <Route path="/sucesso" element={<Sucesso />} />
            <Route path="/historico" element={<Historico />} />
            <Route path="/perfil" element={<><Perfil /><BottomNav /></>} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}
