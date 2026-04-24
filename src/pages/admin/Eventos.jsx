import { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import { useApp } from '../../context/AppContext'

const campoVacio = {
  nombre: '', fecha: '', hora: '', lugar: '',
  organizador: '', aforo: '', estado: 'Activo', tickets: ''
}

export default function AdminEventos() {
  const { eventos, agregarEvento, eliminarEvento } = useApp()
  const [busqueda, setBusqueda] = useState('')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(campoVacio)

  const filtrados = eventos.filter(e =>
    e.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    e.lugar.toLowerCase().includes(busqueda.toLowerCase())
  )

  const handleGuardar = () => {
    if (!form.nombre || !form.fecha || !form.lugar) return
    agregarEvento({
      ...form,
      aforo: Number(form.aforo),
      tickets: form.tickets.split(',').map(t => t.trim()).filter(Boolean)
    })
    setForm(campoVacio)
    setModal(false)
  }

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="admin" />

      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Gestión de Eventos</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Administra todos los eventos del sistema</p>
          </div>
          <button onClick={() => setModal(true)}
            style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontSize: '14px' }}>
            + Crear Evento
          </button>
        </div>

        <input
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          placeholder="Buscar eventos por nombre o lugar..."
          style={{ width: '100%', maxWidth: '500px', padding: '12px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: 'white', fontSize: '14px', marginBottom: '24px', boxSizing: 'border-box' }}
        />

        {filtrados.length === 0 && (
          <div style={{ textAlign: 'center', color: '#555', marginTop: '80px' }}>
            <p style={{ fontSize: '48px' }}>🎪</p>
            <p style={{ fontSize: '16px' }}>No hay eventos aún. ¡Crea el primero!</p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
          {filtrados.map((e) => (
            <div key={e.id} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', overflow: 'hidden' }}>
              <div style={{ background: '#2a2a2a', height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', fontSize: '40px' }}>
                🎪
                <span style={{ position: 'absolute', top: '10px', right: '10px', background: e.estado === 'Activo' ? '#166534' : '#374151', color: e.estado === 'Activo' ? '#4ade80' : '#9ca3af', borderRadius: '20px', padding: '2px 10px', fontSize: '11px' }}>
                  {e.estado}
                </span>
              </div>
              <div style={{ padding: '16px' }}>
                <h3 style={{ margin: '0 0 8px', fontSize: '15px' }}>{e.nombre}</h3>
                <p style={{ margin: '0 0 4px', color: '#888', fontSize: '13px' }}>📅 {e.fecha} · {e.hora}</p>
                <p style={{ margin: '0 0 4px', color: '#888', fontSize: '13px' }}>📍 {e.lugar}</p>
                <p style={{ margin: '0 0 8px', color: '#888', fontSize: '13px' }}>👤 {e.organizador}</p>
                <p style={{ margin: '0 0 8px', color: '#888', fontSize: '13px' }}>Aforo: <strong style={{ color: 'white' }}>{e.aforo}</strong></p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '12px' }}>
                  {e.tickets.map((t, j) => (
                    <span key={j} style={{ background: '#2a1a4a', color: '#a855f7', borderRadius: '6px', padding: '2px 8px', fontSize: '11px' }}>{t}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => eliminarEvento(e.id)}
                    style={{ background: '#1e293b', color: '#f87171', border: 'none', borderRadius: '6px', padding: '8px 12px', cursor: 'pointer', fontSize: '16px' }}>🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Modal crear evento */}
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '32px', width: '100%', maxWidth: '480px', color: 'white' }}>
            <h2 style={{ margin: '0 0 24px', fontSize: '20px' }}>Crear Evento</h2>

            {[
              { label: 'Nombre del evento', key: 'nombre', type: 'text' },
              { label: 'Fecha', key: 'fecha', type: 'date' },
              { label: 'Hora', key: 'hora', type: 'time' },
              { label: 'Lugar', key: 'lugar', type: 'text' },
              { label: 'Organizador', key: 'organizador', type: 'text' },
              { label: 'Aforo', key: 'aforo', type: 'number' },
            ].map(({ label, key, type }) => (
              <div key={key} style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', color: '#aaa' }}>{label}</label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                  style={{ width: '100%', padding: '10px', background: '#111', border: '1px solid #333', borderRadius: '8px', color: 'white', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>
            ))}

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', color: '#aaa' }}>Estado</label>
              <select value={form.estado} onChange={e => setForm(prev => ({ ...prev, estado: e.target.value }))}
                style={{ width: '100%', padding: '10px', background: '#111', border: '1px solid #333', borderRadius: '8px', color: 'white', fontSize: '14px' }}>
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
              </select>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', color: '#aaa' }}>Tickets (separados por coma, ej: General: $30000, VIP: $70000)</label>
              <input
                type="text"
                value={form.tickets}
                onChange={e => setForm(prev => ({ ...prev, tickets: e.target.value }))}
                placeholder="General: $30000, VIP: $70000"
                style={{ width: '100%', padding: '10px', background: '#111', border: '1px solid #333', borderRadius: '8px', color: 'white', fontSize: '14px', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setModal(false)}
                style={{ flex: 1, padding: '12px', background: '#2a2a2a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
                Cancelar
              </button>
              <button onClick={handleGuardar}
                style={{ flex: 1, padding: '12px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}