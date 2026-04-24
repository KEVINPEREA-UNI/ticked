import { useState } from 'react'
import Sidebar from '../../components/Sidebar'

const usuariosData = [
  { id: 4, email: 'Josericardorodriguez@unicesar.edu.co', nombre: 'Jose Rodriguez', documento: '951847236', rol: 'Organizador', estado: 'Activo', fecha: '26/11/2025' },
  { id: 3, email: 'xbella6873@gmail.com', nombre: 'Isabella Manjares', documento: '321654987', rol: 'Taquillero', estado: 'Activo', fecha: '26/11/2025' },
  { id: 2, email: 'kevinperea@gmail.com', nombre: 'Kevin Perea', documento: '123456789', rol: 'Usuario', estado: 'Activo', fecha: '25/11/2025' },
  { id: 1, email: 'admin@gmail.com', nombre: 'Administrador', documento: '000000000', rol: 'Admin', estado: 'Activo', fecha: '24/11/2025' },
]

const rolColor = {
  Organizador: { bg: '#1a3a5c', color: '#60a5fa' },
  Taquillero: { bg: '#064e3b', color: '#34d399' },
  Usuario: { bg: '#1e1b4b', color: '#a78bfa' },
  Admin: { bg: '#450a0a', color: '#f87171' },
}

export default function AdminUsuarios() {
  const [busqueda, setBusqueda] = useState('')
  const [rolFiltro, setRolFiltro] = useState('todos')

  const filtrados = usuariosData.filter(u => {
    const matchBusqueda = u.email.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.nombre.toLowerCase().includes(busqueda.toLowerCase())
    const matchRol = rolFiltro === 'todos' || u.rol.toLowerCase() === rolFiltro
    return matchBusqueda && matchRol
  })

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="admin" />

      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h1 style={{ margin: 0, fontSize: '28px' }}>Gestión de Usuarios</h1>
          <button style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontSize: '14px' }}>
            + Nuevo Usuario
          </button>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <input
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            placeholder="Buscar por email, nombre o apellido..."
            style={{ flex: 1, minWidth: '260px', padding: '10px 14px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: 'white', fontSize: '14px' }}
          />
          <button style={{ padding: '10px 20px', background: '#2a2a2a', color: 'white', border: '1px solid #333', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
            Buscar
          </button>
          <select value={rolFiltro} onChange={e => setRolFiltro(e.target.value)}
            style={{ padding: '10px 14px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: 'white', fontSize: '14px' }}>
            <option value="todos">Todos los roles</option>
            <option value="admin">Admin</option>
            <option value="organizador">Organizador</option>
            <option value="taquillero">Taquillero</option>
            <option value="usuario">Usuario</option>
          </select>
        </div>

        {/* Tabla */}
        <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #333', background: '#111' }}>
                {['ID', 'Email', 'Nombre Completo', 'Documento', 'Rol', 'Estado', 'Fecha Creación', 'Acciones'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: '#888', fontSize: '13px', fontWeight: 'normal' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtrados.map((u, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #222' }}>
                  <td style={{ padding: '14px 16px', color: '#888', fontSize: '14px' }}>{u.id}</td>
                  <td style={{ padding: '14px 16px', fontSize: '13px' }}>{u.email}</td>
                  <td style={{ padding: '14px 16px', fontSize: '14px' }}>{u.nombre}</td>
                  <td style={{ padding: '14px 16px', color: '#888', fontSize: '14px' }}>{u.documento}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ background: rolColor[u.rol]?.bg, color: rolColor[u.rol]?.color, borderRadius: '20px', padding: '4px 12px', fontSize: '12px' }}>
                      {u.rol}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ background: '#064e3b', color: '#34d399', borderRadius: '20px', padding: '4px 12px', fontSize: '12px' }}>
                      {u.estado}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#888', fontSize: '14px' }}>{u.fecha}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px' }}>✏️</button>
                      <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px' }}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #222' }}>
            <span style={{ color: '#888', fontSize: '13px' }}>Mostrando {filtrados.length} de {usuariosData.length} usuarios</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ padding: '6px 14px', background: '#2a2a2a', color: '#888', border: '1px solid #333', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>← Anterior</button>
              <span style={{ padding: '6px 14px', color: '#888', fontSize: '13px' }}>Página 1 de 1</span>
              <button style={{ padding: '6px 14px', background: '#2a2a2a', color: '#888', border: '1px solid #333', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>Siguiente →</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}