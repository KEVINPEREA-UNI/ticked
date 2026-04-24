import { useState } from 'react'
import Sidebar from '../../components/Sidebar'

export default function UsuarioEventos() {
  const [eventos, setEventos] = useState([])
  const [mostrarForm, setMostrarForm] = useState(false)
  const [form, setForm] = useState({ nombre: '', fecha: '', hora: '', lugar: '', precio: '', estado: 'Proximo' })

  const handleAgregar = () => {
    if (!form.nombre || !form.fecha) return
    setEventos([...eventos, { ...form }])
    setForm({ nombre: '', fecha: '', hora: '', lugar: '', precio: '', estado: 'Proximo' })
    setMostrarForm(false)
  }

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="usuario" />
      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Eventos</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Explora y compra entradas para eventos</p>
          </div>
          <button onClick={() => setMostrarForm(!mostrarForm)}
            style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer' }}>
            + Agregar Evento
          </button>
        </div>

        {mostrarForm && (
          <div style={{ background: '#1a1a1a', border: '1px solid #444', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
            <h3 style={{ margin: '0 0 20px' }}>Nuevo Evento</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              {[
                { label: 'Nombre', key: 'nombre', placeholder: 'Nombre del evento' },
                { label: 'Fecha', key: 'fecha', placeholder: 'ej: 04 may 2026' },
                { label: 'Hora', key: 'hora', placeholder: 'ej: 14:00' },
                { label: 'Lugar', key: 'lugar', placeholder: 'ej: Valledupar - Cesar' },
                { label: 'Precio', key: 'precio', placeholder: 'ej: 40000' },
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

        {eventos.length === 0 ? (
          <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '60px', textAlign: 'center' }}>
            <p style={{ color: '#555', fontSize: '16px', margin: 0 }}>No hay eventos aun. Agrega uno!</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {eventos.map((e, i) => (
              <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', overflow: 'hidden' }}>
                <div style={{ background: '#2a2a2a', height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', fontSize: '40px' }}>
                  🎟
                  <span style={{ position: 'absolute', top: '10px', right: '10px', background: e.estado === 'Proximo' ? '#1a3a5c' : '#2a2a2a', color: e.estado === 'Proximo' ? '#60a5fa' : '#888', borderRadius: '20px', padding: '2px 10px', fontSize: '11px' }}>
                    {e.estado}
                  </span>
                </div>
                <div style={{ padding: '16px' }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: '15px' }}>{e.nombre}</h3>
                  <p style={{ margin: '0 0 4px', color: '#888', fontSize: '13px' }}>{e.fecha} - {e.hora}</p>
                  <p style={{ margin: '0 0 12px', color: '#888', fontSize: '13px' }}>{e.lugar}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#a855f7', fontWeight: 'bold', fontSize: '15px' }}>$ {e.precio}</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button disabled={e.estado === 'Finalizado'}
                        style={{ background: e.estado === 'Proximo' ? '#7c3aed' : '#2a2a2a', color: e.estado === 'Proximo' ? 'white' : '#555', border: 'none', borderRadius: '6px', padding: '8px 16px', cursor: e.estado === 'Proximo' ? 'pointer' : 'not-allowed', fontSize: '13px' }}>
                        {e.estado === 'Proximo' ? 'Comprar' : 'Finalizado'}
                      </button>
                      <button onClick={() => setEventos(eventos.filter((_, j) => j !== i))}
                        style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '16px' }}>
                        X
                      </button>
                    </div>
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