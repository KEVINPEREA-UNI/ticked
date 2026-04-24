import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'

export default function OrgDashboard() {
  const navigate = useNavigate()
  const [eventos, setEventos] = useState([])

  const totalVentas = eventos.reduce((acc, e) => acc + (parseInt(e.ventas?.replace(/\D/g, '')) || 0), 0)
  const activos = eventos.filter(e => e.estado === 'Proximo').length
  const ultimo = eventos[eventos.length - 1]

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="organizador" />
      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Mi Dashboard</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Resumen de tus eventos y ventas</p>
          </div>
          <button onClick={() => navigate('/b/organizer/events')}
            style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer' }}>
            + Crear Evento
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Ventas Totales', value: `$ ${totalVentas.toLocaleString()}`, icon: 'fire' },
            { label: 'Entradas Vendidas', value: '0', icon: 'ticket' },
            { label: 'Eventos Activos', value: activos, icon: 'star' },
            { label: 'Total Eventos', value: eventos.length, icon: 'sparkle' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
              <p style={{ margin: '0 0 8px', color: '#888', fontSize: '13px' }}>{s.label}</p>
              <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Ultimo evento */}
        <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
          <h2 style={{ margin: '0 0 20px', fontSize: '16px' }}>Ultimo Evento Creado</h2>
          {!ultimo ? (
            <p style={{ color: '#555', fontSize: '14px', margin: 0 }}>No hay eventos creados aun.</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #333' }}>
                  {['Evento', 'Fecha', 'Estado', 'Acciones'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px', color: '#888', fontSize: '13px', fontWeight: 'normal' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '14px 10px', fontSize: '14px' }}>{ultimo.nombre}</td>
                  <td style={{ padding: '14px 10px', color: '#888', fontSize: '14px' }}>{ultimo.fecha}</td>
                  <td style={{ padding: '14px 10px' }}>
                    <span style={{ background: '#1a3a5c', color: '#60a5fa', borderRadius: '20px', padding: '3px 10px', fontSize: '12px' }}>
                      {ultimo.estado}
                    </span>
                  </td>
                  <td style={{ padding: '14px 10px' }}>
                    <button onClick={() => navigate('/b/organizer/events')}
                      style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 14px', cursor: 'pointer', fontSize: '13px' }}>
                      Ver Detalles
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          )}
        </div>

        {/* Eventos recientes */}
        <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
          <h2 style={{ margin: '0 0 20px', fontSize: '16px' }}>Mis Eventos Recientes</h2>
          {eventos.length === 0 ? (
            <p style={{ color: '#555', fontSize: '14px', margin: 0 }}>No hay eventos aun. Crea uno!</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #333' }}>
                  {['Nombre', 'Fecha', 'Estado', 'Ventas', 'Acciones'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px', color: '#888', fontSize: '13px', fontWeight: 'normal' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {eventos.map((e, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #222' }}>
                    <td style={{ padding: '12px 10px', fontSize: '14px' }}>{e.nombre}</td>
                    <td style={{ padding: '12px 10px', color: '#888', fontSize: '14px' }}>{e.fecha}</td>
                    <td style={{ padding: '12px 10px' }}>
                      <span style={{ background: e.estado === 'Proximo' ? '#1a3a5c' : '#2a2a2a', color: e.estado === 'Proximo' ? '#60a5fa' : '#888', borderRadius: '20px', padding: '3px 10px', fontSize: '12px' }}>
                        {e.estado}
                      </span>
                    </td>
                    <td style={{ padding: '12px 10px', color: '#4ade80', fontSize: '14px' }}>$ {e.ventas || 0}</td>
                    <td style={{ padding: '12px 10px' }}>
                      <button onClick={() => navigate('/b/organizer/events')}
                        style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '6px', padding: '4px 12px', cursor: 'pointer', fontSize: '12px' }}>
                        Ver
                      </button>
                    </td>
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