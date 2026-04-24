import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import { useApp } from '../../context/AppContext'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { eventos, usuarios, ventas } = useApp()

  const totalVentas = ventas.reduce((acc, v) => acc + (v.total || 0), 0)
  const totalEntradas = ventas.reduce((acc, v) => acc + (v.cantidad || 0), 0)
  const eventosActivos = eventos.filter(e => e.estado === 'Activo').length
  const nuevosClientes = usuarios.filter(u => u.rol === 'Usuario').length

  const stats = [
    { label: 'Ventas Totales', value: `$ ${totalVentas.toLocaleString('es-CO')}`, icon: '💰' },
    { label: 'Entradas Vendidas', value: totalEntradas, icon: '🎫' },
    { label: 'Eventos Activos', value: eventosActivos, icon: '🎪' },
    { label: 'Nuevos Clientes', value: nuevosClientes, icon: '👥' },
  ]

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="admin" />

      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Panel de Control</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Bienvenido de nuevo, aquí está lo que sucede hoy.</p>
          </div>
          <button onClick={() => navigate('/b/events')}
            style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer' }}>
            🔄 Actualizar
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
              <p style={{ margin: '0 0 8px', color: '#888', fontSize: '13px' }}>{s.icon} {s.label}</p>
              <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tabla eventos */}
        <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
          <h2 style={{ margin: '0 0 20px', fontSize: '18px' }}>Eventos Recientes</h2>

          {eventos.length === 0 ? (
            <p style={{ color: '#555', textAlign: 'center', padding: '40px 0' }}>No hay eventos aún.</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #333' }}>
                  {['Evento', 'Fecha', 'Estado', 'Ventas'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px', color: '#888', fontSize: '13px', fontWeight: 'normal' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {eventos.map((e) => (
                  <tr key={e.id} style={{ borderBottom: '1px solid #222' }}>
                    <td style={{ padding: '14px 10px', fontWeight: 'bold', fontSize: '14px' }}>{e.nombre}</td>
                    <td style={{ padding: '14px 10px', color: '#888', fontSize: '14px' }}>{e.fecha}</td>
                    <td style={{ padding: '14px 10px' }}>
                      <span style={{ background: e.estado === 'Activo' ? '#1a3a5c' : '#2a2a2a', color: e.estado === 'Activo' ? '#60a5fa' : '#888', borderRadius: '20px', padding: '4px 12px', fontSize: '12px' }}>
                        {e.estado}
                      </span>
                    </td>
                    <td style={{ padding: '14px 10px', color: '#888', fontSize: '14px' }}>$ 0</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  )
}