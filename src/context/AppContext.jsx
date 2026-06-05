import { createContext, useContext, useState } from 'react'
import { usuarioMock, programacaoHojeMock, registrosMock } from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [usuario] = useState(usuarioMock)
  const [programacao] = useState(programacaoHojeMock)
  const [registros, setRegistros] = useState(registrosMock)

  function addRegistro(dados) {
    const novo = {
      id: Date.now(),
      hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      status: 'sincronizado',
      equipe: usuario.equipe,
      gps: '-23.0897, -47.2149',
      fotos: dados.fotos || 0,
      ...dados,
    }
    setRegistros(prev => [novo, ...prev])
    return novo
  }

  return (
    <AppContext.Provider value={{ usuario, programacao, registros, addRegistro }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
