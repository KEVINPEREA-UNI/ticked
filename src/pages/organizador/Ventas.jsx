import { useState } from 'react'
import Sidebar from '../../components/Sidebar'

const diasSemana = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom']

export default function OrgVentas() {
  const [ventas, setVentas] = useState([])
  const [mostrarForm, setMostrarForm] = useState(false)
  const [form, setForm] = useState({ evento: '', dia: 'Lun', monto: '', entradas: '' })

  const handleAgregar = () => {
    if (!form.evento || !form.monto) return
    setVentas([...ventas, { ...form }])
    setForm({ evento: '', dia: 'Lun', monto: '', entradas: '' })
    setMostrarForm(false)
  }

  const totalVentas = ventas.reduce((acc, v) => acc + (parseInt(v.monto) || 0), 0)
  const totalEntradas = ventas.reduce((acc, v) => acc + (parseInt(v.entradas) || 0), 0)

  const resumenDias = diasSemana.map(dia => ({
    dia,
    total: ventas.filter(v => v.dia === dia).reduce((acc, v) => acc + (parseInt(v.monto) || 0), 0),
    entradas: ventas.filter(v => v.dia === dia).reduce((acc, v) => acc + (parseInt(v.entradas) || 0), 0),
  }))

  const maxMonto = Math.max(...resumenDias.map(d => d.total), 1)

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="organizador" />
      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Mis Ventas</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Resumen financiero de tus eventos</p>
          </div>
          <button onClick={() => setMostrarForm(!mostrarForm)}
            style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer' }}>
            + Registrar Venta
          </button>
        </div>

        {/* Formulario */}
        {mostrarForm && (
          <div style={{ background: '#1a1a1a', border: '1px solid #444', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
            <h3 style={{ margin: '0 0 20px' }}>Nueva Venta</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              {[
                { label: 'Evento', key: 'evento', placeholder: 'Nombre del evento' },
                { label: 'Monto ($)', key: 'monto', placeholder: 'ej: 50000' },
                { label: 'Entradas vendidas', key: 'entradas', placeholder: 'ej: 5' },
              ].map((f, i) => (
                <div key={i}>
                  <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '13px' }}>{f.label}</label>
                  <input value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    style={{ width: '100%', padding: '10px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '13px', boxSizing: 'border-box' }} />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '13px' }}>Dia de la semana</label>
                <select value={form.dia} onChange={e => setForm({ ...form, dia: e.target.value })}
                  style={{ width: '100%', padding: '10px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '13px', boxSizing: 'border-box' }}>
                  {diasSemana.map(d => <option key={d} value={d}>{d}</option>)}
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

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Total Ventas', value: `$ ${totalVentas.toLocaleString()}` },
            { label: 'Entradas Vendidas', value: totalEntradas },
            { label: 'Total Eventos', value: [...new Set(ventas.map(v => v.evento))].length },
          ].map((s, i) => (
            <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
              <p style={{ margin: '0 0 8px', color: '#888', fontSize: '13px' }}>{s.label}</p>
              <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{s.value}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '20px' }}>
          {/* Grafica */}
          <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
            <h2 style={{ margin: '0 0 20px', fontSize: '16px' }}>Ingresos esta semana</h2>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '160px', borderBottom: '1px solid #333', marginBottom: '12px' }}>
              {resumenDias.map((d, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', height: '100%', justifyContent: 'flex-end' }}>
                  <div style={{ width: '100%', background: '#7c3aed', borderRadius: '4px 4px 0 0', height: `${(d.total / maxMonto) * 120}px`, minHeight: d.total > 0 ? '4px' : '2px', opacity: d.total > 0 ? 1 : 0.2 }} />
                  <span style={{ color: '#666', fontSize: '11px' }}>{d.dia}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#666', fontSize: '13px' }}>Total esta semana:</span>
              <span style={{ color: '#4ade80', fontSize: '13px', fontWeight: 'bold' }}>$ {totalVentas.toLocaleString()}</span>
            </div>
          </div>

          {/* Resumen */}
          <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
            <h2 style={{ margin: '0 0 20px', fontSize: '16px' }}>Resumen Semanal</h2>
            {resumenDias.map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #222' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '14px' }}>{r.dia}</p>
                  <p style={{ margin: 0, color: '#666', fontSize: '12px' }}>{r.entradas} entradas</p>
                </div>
                <span style={{ color: r.total > 0 ? '#4ade80' : '#888', fontSize: '14px' }}>$ {r.total.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}