import { useState } from 'react'
import Sidebar from '../../components/Sidebar'

export default function AdminReportes() {
  const [periodo, setPeriodo] = useState('ultimo_mes')

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="admin" />

      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '32px' }}>📊</span>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Generador de Reportes</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Crea reportes detallados en PDF con información completa del sistema</p>
          </div>
        </div>

        <div style={{ background: 'linear-gradient(135deg, #4c1d95, #7c3aed)', borderRadius: '12px', padding: '32px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', flexWrap: 'wrap' }}>
            {[
              { icon: '📈', label: 'Análisis Financiero' },
              { icon: '🎪', label: 'Estadísticas de Eventos' },
              { icon: '👥', label: 'Métricas de Usuarios' },
              { icon: '🏆', label: 'Top Organizadores' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <span style={{ fontSize: '32px' }}>{r.icon}</span>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)' }}>{r.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: '12px', padding: '32px', color: '#111' }}>
          <h2 style={{ margin: '0 0 24px', fontSize: '18px' }}>📅 Configuración del Reporte</h2>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>Periodo de Tiempo</label>
            <select value={periodo} onChange={e => setPeriodo(e.target.value)}
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}>
              <option value="ultimo_mes">📅 Ultimo Mes</option>
              <option value="ultima_semana">📅 Última Semana</option>
              <option value="ultimo_año">📅 Último Año</option>
              <option value="personalizado">📅 Personalizado</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
            {['Fecha Inicio', 'Fecha Fin'].map((label, i) => (
              <div key={i}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 'bold' }}>{label}</label>
                <input type="date"
                  style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box' }} />
              </div>
            ))}
          </div>

          <button style={{ width: '100%', padding: '14px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', marginBottom: '20px' }}>
            📄 Generar Reporte PDF
          </button>

          <div style={{ background: '#eff6ff', borderRadius: '8px', padding: '16px', border: '1px solid #bfdbfe' }}>
            <p style={{ margin: '0 0 10px', color: '#1e40af', fontSize: '14px', fontWeight: 'bold' }}>ℹ️ El reporte incluye:</p>
            <div style={{ color: '#374151', fontSize: '13px', lineHeight: '2' }}>
              <p style={{ margin: '0 0 4px' }}>• <strong>Resumen Financiero:</strong> Ventas totales, comisiones y ganancias</p>
              <p style={{ margin: '0 0 4px' }}>• <strong>Estadísticas de Eventos:</strong> Total, activos, finalizados y cancelados</p>
              <p style={{ margin: '0 0 4px' }}>• <strong>Métricas de Usuarios:</strong> Total, nuevos, activos y organizadores</p>
              <p style={{ margin: '0 0 4px' }}>• <strong>Detalle de Eventos:</strong> Tabla completa con ingresos por evento</p>
              <p style={{ margin: 0 }}>• <strong>Top 10 Organizadores:</strong> Ranking por ventas y eventos</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}