import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'

export default function TaqDashboard() {
  const navigate = useNavigate()
  const [ingresos, setIngresos] = useState([])
  const [mostrarForm, setMostrarForm] = useState(false)
  const [form, setForm] = useState({ nombre: '', boleta: '', estado: 'Verificada' })

  const handleAgregar = () => {
    if (!form.nombre || !form.boleta) return
    setIngresos([...ingresos, { ...form, hora: new Date().toLocaleTimeString() }])
    setForm({ nombre: '', boleta: '', estado: 'Verificada' })
    setMostrarForm(false)
  }

  const verificadas = ingresos.filter(i => i.estado === 'Verificada').length
  const duplicadas = ingresos.filter(i => i.estado === 'Duplicada').length
  const falsas = ingresos.filter(i => i.estado === 'Falsa').length

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="taquillero" />
      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Dashboard de Taquilla</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Estadisticas del dia</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => setMostrarForm(!mostrarForm)}
              style={{ background: '#1a1a1a', color: 'white', border: '1px solid #333', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontSize: '14px' }}>
              + Registrar Ingreso
            </button>
            <button onClick={() => navigate('/b/taquilla/scanner')}
              style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontSize: '14px' }}>
              Escanear Boletas
            </button>
          </div>
        </div>

        {mostrarForm && (
          <div style={{ background: '#1a1a1a', border: '1px solid #444', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
            <h3 style={{ margin: '0 0 20px' }}>Registrar Ingreso</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              {[
                { label: 'Nombre asistente', key: 'nombre', placeholder: 'Nombre completo' },
                { label: 'Codigo boleta', key: 'boleta', placeholder: 'ej: TKT-2024-001' },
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
                  <option value="Verificada">Verificada</option>
                  <option value="Duplicada">Duplicada</option>
                  <option value="Falsa">Falsa</option>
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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'TOTAL INGRESOS', value: ingresos.length, color: '#4ade80' },
            { label: 'VERIFICADAS', value: verificadas, color: '#60a5fa' },
            { label: 'DUPLICADAS', value: duplicadas, color: '#fbbf24' },
            { label: 'FALSAS', value: falsas, color: '#f87171' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
              <p style={{ margin: '0 0 12px', color: '#888', fontSize: '12px' }}>{s.label}</p>
              <p style={{ margin: 0, fontSize: '36px', fontWeight: 'bold', color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
          <h2 style={{ margin: '0 0 20px', fontSize: '16px' }}>Ingresos Recientes</h2>
          {ingresos.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <p style={{ color: '#555', fontSize: '14px', margin: 0 }}>No hay ingresos registrados aun</p>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #333' }}>
                  {['Asistente', 'Boleta', 'Estado', 'Hora', 'Acciones'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px', color: '#888', fontSize: '13px', fontWeight: 'normal' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ingresos.map((ing, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #222' }}>
                    <td style={{ padding: '12px 10px', fontSize: '14px' }}>{ing.nombre}</td>
                    <td style={{ padding: '12px 10px', color: '#888', fontSize: '14px' }}>{ing.boleta}</td>
                    <td style={{ padding: '12px 10px' }}>
                      <span style={{
                        background: ing.estado === 'Verificada' ? '#064e3b' : ing.estado === 'Duplicada' ? '#451a03' : '#450a0a',
                        color: ing.estado === 'Verificada' ? '#4ade80' : ing.estado === 'Duplicada' ? '#fbbf24' : '#f87171',
                        borderRadius: '20px', padding: '3px 10px', fontSize: '12px'
                      }}>
                        {ing.estado}
                      </span>
                    </td>
                    <td style={{ padding: '12px 10px', color: '#888', fontSize: '14px' }}>{ing.hora}</td>
                    <td style={{ padding: '12px 10px' }}>
                      <button onClick={() => setIngresos(ingresos.filter((_, j) => j !== i))}
                        style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '16px' }}>
                        X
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