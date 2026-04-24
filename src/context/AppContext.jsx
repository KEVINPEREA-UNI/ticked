import { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [usuarios, setUsuarios] = useState([])
  const [eventos, setEventos] = useState([])
  const [ventas, setVentas] = useState([])

  // --- Usuarios ---
  const agregarUsuario = (usuario) => {
    const nuevo = { ...usuario, id: Date.now(), fecha: new Date().toLocaleDateString('es-CO'), estado: 'Activo' }
    setUsuarios(prev => [nuevo, ...prev])
  }
  const editarUsuario = (id, datos) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, ...datos } : u))
  }
  const eliminarUsuario = (id) => {
    setUsuarios(prev => prev.filter(u => u.id !== id))
  }

  // --- Eventos ---
  const agregarEvento = (evento) => {
    const nuevo = { ...evento, id: Date.now() }
    setEventos(prev => [nuevo, ...prev])
  }
  const editarEvento = (id, datos) => {
    setEventos(prev => prev.map(e => e.id === id ? { ...e, ...datos } : e))
  }
  const eliminarEvento = (id) => {
    setEventos(prev => prev.filter(e => e.id !== id))
  }

  return (
    <AppContext.Provider value={{
      usuarios, agregarUsuario, editarUsuario, eliminarUsuario,
      eventos, agregarEvento, editarEvento, eliminarEvento,
      ventas, setVentas,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}