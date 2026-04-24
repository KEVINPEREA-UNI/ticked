import { useState } from 'react'
import Sidebar from '../../components/Sidebar'

export default function OrgMisEventos() {
  const [eventos, setEventos] = useState([])
  const [mostrarForm, setMostrarForm] = useState(false)
  const [form, setForm] = useState({ nombre: '', fecha: '', hora: '', lugar: '', estado: 'Proximo', ventas: '' })
  const [busqueda, setBusqueda] = useState('')

  const handleAgregar = () => {
    if (!form.nombre || !form.fecha) return
    setEventos([...eventos, { ...form }])
    setForm({ nombre: '', fecha: '', hora: '', lugar: '', estado: 'Proximo', ventas: '' })
    setMostrarForm(false)
  }

  const filtrados = eventos.filter(e =>
    e.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    e.lugar.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="organizador" />
      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Mis Eventos</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Gestiona tus eventos creados</p>
          </div>
          <button onClick={() => setMostrarForm(!mostrarForm)}
            style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontSize: '14px' }}>
            + Crear Evento
          </button>
        </div>

        {/* Formulario */}
        {mostrarForm && (
          <div style={{ background: '#1a1a1a', border: '1px solid #444', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
            <h3 style={{ margin: '0 0 20px' }}>Nuevo Evento</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              {[
                { label: 'Nombre', key: 'nombre', placeholder: 'Nombre del evento' },
                { label: 'Fecha', key: 'fecha', placeholder: 'ej: 04 may 2026' },
                { label: 'Hora', key: 'hora', placeholder: 'ej: 14:00' },
                { label: 'Lugar', key: 'lugar', placeholder: 'ej: Valledupar - Cesar' },
                { label: 'Ventas', key: 'ventas', placeholder: 'ej: 50000' },
              ].map((f, i) => (
                <div key={i}>
                  <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '13px' }}>{f.label}</label>
                  <input value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    style={{ width: '100%', padding: '10px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '13px', boxSizing: 'border-box' }} />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '13px' }}>Estado</label>
                <select value={form.estado} onChange={e => setForm({ ...form, estado: e.target.value })}
                  style={{ width: '100%', padding: '10px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '13px', boxSizing: 'border-box' }}>
                  <option value="Proximo">Proximo</option>
                  <option value="Finalizado">Finalizado</option>
                </select>
              </div>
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

        <input value={busqueda} onChange={e => setBusqueda(e.target.value)}
          placeholder="Buscar eventos por nombre o lugar..."
          style={{ width: '100%', maxWidth: '500px', padding: '12px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: 'white', fontSize: '14px', marginBottom: '24px', boxSizing: 'border-box' }} />

        {filtrados.length === 0 ? (
          <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '60px', textAlign: 'center' }}>
            <p style={{ color: '#555', fontSize: '16px', margin: 0 }}>No hay eventos aun. Crea uno!</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
            {filtrados.map((e, i) => (
              <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', overflow: 'hidden' }}>
                <div style={{ background: '#2a2a2a', height: '130px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px' }}>
                  🎪
                </div>
                <div style={{ padding: '14px' }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: '14px' }}>{e.nombre}</h3>
                  <p style={{ margin: '0 0 4px', color: '#888', fontSize: '12px' }}>{e.fecha} - {e.hora}</p>
                  <p style={{ margin: '0 0 12px', color: '#888', fontSize: '12px' }}>{e.lugar}</p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ background: '#1e293b', color: '#60a5fa', border: 'none', borderRadius: '6px', padding: '8px 10px', cursor: 'pointer', fontSize: '14px' }}>
                      Ver
                    </button>
                    <button onClick={() => setEventos(eventos.filter((_, j) => j !== i))}
                      style={{ background: '#1e293b', color: '#f87171', border: 'none', borderRadius: '6px', padding: '8px 10px', cursor: 'pointer', fontSize: '14px' }}>
                      X
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}