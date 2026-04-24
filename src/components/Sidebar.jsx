import { useNavigate, useLocation } from 'react-router-dom'

const menus = {
  admin: [
    { label: 'Inicio', path: '/b', icon: '🏠' },
    { label: 'Eventos', path: '/b/events', icon: '🎪' },
    { label: 'Ventas', path: '/b/sales', icon: '💰' },
    { label: 'Reportes', path: '/b/reports', icon: '📊' },
    { label: 'Gestión de Usuarios', path: '/b/users', icon: '👥' },
  ],
  organizador: [
    { label: 'Inicio', path: '/b/organizer/dashboard', icon: '🏠' },
    { label: 'Mis Eventos', path: '/b/organizer/events', icon: '🎪' },
    { label: 'Ventas', path: '/b/organizer/sales', icon: '💰' },
  ],
  taquillero: [
    { label: 'Dashboard', path: '/b/taquilla/dashboard', icon: '📊' },
    { label: 'Escanear Boletas', path: '/b/taquilla/scanner', icon: '🔍' },
  ],
  usuario: [
    { label: 'Mis Boletas', path: '/u/dashboard', icon: '🎫' },
    { label: 'Eventos', path: '/u/eventos', icon: '🎪' },
  ],
}

const usuarios = {
  admin: { nombre: 'Administrador', email: 'admin@gmail.com' },
  organizador: { nombre: 'Jose', email: 'josericardorodriguez@unicesar.edu.co' },
  taquillero: { nombre: 'Isabella', email: 'xbella6873@gmail.com' },
  usuario: { nombre: 'Kevin', email: 'kevinperea@gmail.com' },
}

export default function Sidebar({ rol }) {
  const navigate = useNavigate()
  const location = useLocation()
  const items = menus[rol] || []
  const user = usuarios[rol] || {}

  return (
    <div style={{ width: '180px', minHeight: '100vh', background: '#111', borderRight: '1px solid #222', display: 'flex', flexDirection: 'column', padding: '16px 0', fontFamily: 'sans-serif', flexShrink: 0 }}>
      
      {/* Logo */}
      <div style={{ padding: '0 16px 20px', borderBottom: '1px solid #222' }}>
        <div style={{ background: '#7c3aed', borderRadius: '8px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '16px' }}>
          T
        </div>
      </div>

      {/* Usuario */}
      <div style={{ padding: '16px', borderBottom: '1px solid #222' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: '#7c3aed', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '14px', fontWeight: 'bold', flexShrink: 0 }}>
            {user.nombre?.[0]}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <p style={{ margin: 0, color: 'white', fontSize: '13px', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.nombre}</p>
            <p style={{ margin: 0, color: '#666', fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</p>
          </div>
        </div>
      </div>

      {/* Menú */}
      <nav style={{ flex: 1, padding: '16px 8px' }}>
        {items.map((item, i) => {
          const active = location.pathname === item.path
          return (
            <div key={i} onClick={() => navigate(item.path)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 8px', borderRadius: '8px', marginBottom: '4px', cursor: 'pointer', background: active ? '#2a1a4a' : 'transparent', color: active ? '#a855f7' : '#aaa', fontSize: '13px' }}>
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          )
        })}
      </nav>

      {/* Salir */}
      <div style={{ padding: '16px 8px', borderTop: '1px solid #222' }}>
        <div onClick={() => navigate('/login')}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 8px', borderRadius: '8px', cursor: 'pointer', color: '#888', fontSize: '13px' }}>
          <span>🚪</span>
          <span>Salir</span>
        </div>
      </div>
    </div>
  )
}