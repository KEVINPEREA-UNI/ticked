import { useState } from 'react'
import Sidebar from '../../components/Sidebar'

export default function UsuarioDashboard() {
  const [compras, setCompras] = useState([])
  const [mostrarForm, setMostrarForm] = useState(false)
  const [form, setForm] = useState({ evento: '', fecha: '', asistente: '', tipo: 'General', precio: '' })

  const handleAgregar = () => {
    if (!form.evento || !form.asistente) return
    const nueva = {
      evento: form.evento,
      fecha: form.fecha,
      pago: 'Tarjeta',
      estado: 'Completada',
      total: `$ ${form.precio || 0}`,
      boletas: [{ asistente: form.asistente, tipo: form.tipo, precio: `$ ${form.precio || 0}`, estado: 'Utilizada' }]
    }
    setCompras([...compras, nueva])
    setForm({ evento: '', fecha: '', asistente: '', tipo: 'General', precio: '' })
    setMostrarForm(false)
  }

  const totalGastado = compras.reduce((acc, c) => acc + (parseInt(c.total.replace(/\D/g, '')) || 0), 0)

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="usuario" />
      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Mis Boletas</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Tus compras y códigos QR</p>
          </div>
          <button onClick={() => setMostrarForm(!mostrarForm)}
            style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer' }}>
            + Agregar Boleta
          </button>
        </div>

        {/* Formulario */}
        {mostrarForm && (
          <div style={{ background: '#1a1a1a', border: '1px solid #444', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
            <h3 style={{ margin: '0 0 20px' }}>Nueva Boleta</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              {[
                { label: 'Evento', key: 'evento', placeholder: 'Nombre del evento' },
                { label: 'Fecha', key: 'fecha', placeholder: 'ej: 28 nov 2025, 10:42' },
                { label: 'Asistente', key: 'asistente', placeholder: 'Nombre del asistente' },
                { label: 'Precio', key: 'precio', placeholder: 'ej: 30000' },
              ].map((f, i) => (
                <div key={i}>
                  <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '13px' }}>{f.label}</label>
                  <input value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    style={{ width: '100%', padding: '10px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '13px', boxSizing: 'border-box' }} />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '13px' }}>Tipo de boleta</label>
              <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}
                style={{ padding: '10px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '13px' }}>
                <option>General</option>
                <option>VIP</option>
                <option>Preferencial</option>
                <option>Palco</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleAgregar}
                style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 24px', cursor: 'pointer' }}>
                Guardar
              </button>
              <button onClick={() => setMostrarForm(false)}
                style={{ background: '#2a2a2a', color: '#888', border: '1px solid #333', borderRadius: '8px', padding: '10px 24px', cursor: 'pointer' }}>
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: '🎫 Total Compras', value: compras.length },
            { label: '🔥 Total Gastado', value: `$ ${totalGastado.toLocaleString()}` },
          ].map((s, i) => (
            <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 8px', color: '#888', fontSize: '13px' }}>{s.label}</p>
              <p style={{ margin: 0, fontSize: '32px', fontWeight: 'bold' }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Lista */}
        {compras.length === 0 ? (
          <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '60px', textAlign: 'center' }}>
            <p style={{ color: '#555', fontSize: '16px', margin: 0 }}>No tienes boletas aún. ¡Agrega una!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {compras.map((c, i) => (
              <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                  <h3 style={{ margin: 0, fontSize: '16px' }}>{c.evento}</h3>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ color: '#888', fontSize: '13px' }}>📅 {c.fecha}</span>
                    <span style={{ color: '#4ade80', fontSize: '13px' }}>{c.estado}</span>
                    <span style={{ color: '#4ade80', fontSize: '13px', fontWeight: 'bold' }}>Total: {c.total}</span>
                    <button onClick={() => setCompras(compras.filter((_, j) => j !== i))}
                      style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '16px' }}>🗑️</button>
                  </div>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #333' }}>
                      {['ASISTENTE', 'TIPO', 'PRECIO', 'ESTADO', 'ACCIONES'].map(h => (
                        <th key={h} style={{ textAlign: 'left', padding: '10px', color: '#666', fontSize: '11px', fontWeight: 'normal' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {c.boletas.map((b, j) => (
                      <tr key={j}>
                        <td style={{ padding: '12px 10px', fontSize: '14px', fontWeight: 'bold' }}>{b.asistente}</td>
                        <td style={{ padding: '12px 10px', color: '#888', fontSize: '14px' }}>{b.tipo}</td>
                        <td style={{ padding: '12px 10px', color: '#4ade80', fontSize: '14px' }}>{b.precio}</td>
                        <td style={{ padding: '12px 10px' }}>
                          <span style={{ background: '#1a3a2a', color: '#4ade80', borderRadius: '20px', padding: '3px 10px', fontSize: '12px' }}>✓ {b.estado}</span>
                        </td>
                        <td style={{ padding: '12px 10px' }}>
                          <button style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 14px', cursor: 'pointer', fontSize: '13px' }}>
                            Ver QR
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}