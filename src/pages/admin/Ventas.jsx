import Sidebar from '../../components/Sidebar'
import { useApp } from '../../context/AppContext'

const diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
const nombresDias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

export default function AdminVentas() {
  const { ventas } = useApp()

  const totalIngresos = ventas.reduce((acc, v) => acc + (v.total || 0), 0)
  const totalEntradas = ventas.reduce((acc, v) => acc + (v.cantidad || 0), 0)
  const promedio = totalEntradas > 0 ? totalIngresos / totalEntradas : 0

  // Agrupar ventas por día de la semana
  const ventasPorDia = nombresDias.map((dia, i) => {
    const delDia = ventas.filter(v => new Date(v.fecha).getDay() === (i + 1) % 7)
    return {
      dia,
      entradas: delDia.reduce((acc, v) => acc + (v.cantidad || 0), 0),
      total: delDia.reduce((acc, v) => acc + (v.total || 0), 0),
    }
  })

  const maxTotal = Math.max(...ventasPorDia.map(d => d.total), 1)

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="admin" />

      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ margin: 0, fontSize: '28px' }}>Ventas y Ganancias</h1>
          <p style={{ margin: '4px 0 0', color: '#888' }}>Resumen financiero de tus eventos.</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Ingresos Totales', value: `$ ${totalIngresos.toLocaleString('es-CO')}`, sub: 'Acumulado' },
            { label: 'Entradas Vendidas', value: totalEntradas, sub: 'Total vendido' },
            { label: 'Precio Promedio', value: `$ ${promedio.toLocaleString('es-CO', { maximumFractionDigits: 0 })}`, sub: 'Por entrada' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
              <p style={{ margin: '0 0 8px', color: '#888', fontSize: '13px' }}>{s.label}</p>
              <p style={{ margin: '0 0 4px', fontSize: '26px', fontWeight: 'bold' }}>{s.value}</p>
              <p style={{ margin: 0, color: '#666', fontSize: '12px' }}>{s.sub}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '20px' }}>
          {/* Gráfica */}
          <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
            <h2 style={{ margin: '0 0 20px', fontSize: '16px' }}>Ingresos de la Semana</h2>

            {totalIngresos === 0 ? (
              <p style={{ color: '#555', textAlign: 'center', padding: '60px 0' }}>No hay ventas registradas aún.</p>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '16px', height: '160px', borderBottom: '1px solid #333', marginBottom: '12px' }}>
                  {ventasPorDia.map((d, i) => (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', height: '100%', justifyContent: 'flex-end' }}>
                      <div style={{ width: '100%', height: `${(d.total / maxTotal) * 140}px`, background: '#7c3aed', borderRadius: '4px 4px 0 0', minHeight: d.total > 0 ? '4px' : '0' }} />
                      <span style={{ color: '#666', fontSize: '12px' }}>{diasSemana[i]}</span>
                    </div>
                  ))}
                </div>
                <p style={{ color: '#666', fontSize: '12px', margin: 0 }}>🔵 Semana actual: Lunes a Domingo</p>
              </>
            )}
          </div>

          {/* Resumen */}
          <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
            <h2 style={{ margin: '0 0 20px', fontSize: '16px' }}>Resumen Semanal</h2>
            {ventasPorDia.map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #222' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '14px' }}>{r.dia}</p>
                  <p style={{ margin: 0, color: '#666', fontSize: '12px' }}>{r.entradas} entradas</p>
                </div>
                <span style={{ color: r.total > 0 ? '#4ade80' : '#888', fontSize: '14px' }}>
                  $ {r.total.toLocaleString('es-CO')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}