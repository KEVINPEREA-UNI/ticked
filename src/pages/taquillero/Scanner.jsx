import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'

export default function TaqScanner() {
  const navigate = useNavigate()
  const [modo, setModo] = useState('camara')
  const [codigoManual, setCodigoManual] = useState('')
  const [escaneando, setEscaneando] = useState(true)

  return (
    <div style={{ display: 'flex', background: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Sidebar rol="taquillero" />

      <main style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>Verificación de Boletas</h1>
            <p style={{ margin: '4px 0 0', color: '#888' }}>Escanea o ingresa el código QR</p>
          </div>
          <button onClick={() => navigate('/b/taquilla/dashboard')}
            style={{ background: '#1a1a1a', color: 'white', border: '1px solid #333', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontSize: '14px' }}>
            📊 Ver Dashboard
          </button>
        </div>

        <div style={{ maxWidth: '600px', margin: '0 auto', background: '#1a1a1a', border: '1px solid #333', borderRadius: '16px', padding: '32px' }}>
          
          {/* Tabs */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', justifyContent: 'center' }}>
            <button onClick={() => setModo('camara')}
              style={{ padding: '10px 24px', background: modo === 'camara' ? '#7c3aed' : '#2a2a2a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
              📷 Cámara
            </button>
            <button onClick={() => setModo('manual')}
              style={{ padding: '10px 24px', background: modo === 'manual' ? '#7c3aed' : '#2a2a2a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
              ⌨️ Manual
            </button>
          </div>

          {modo === 'camara' ? (
            <>
              {/* Visor cámara simulado */}
              <div style={{ background: '#000', borderRadius: '12px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', marginBottom: '16px' }}>
                {/* Esquinas del escáner */}
                {[
                  { top: '20%', left: '20%', borderTop: '3px solid white', borderLeft: '3px solid white' },
                  { top: '20%', right: '20%', borderTop: '3px solid white', borderRight: '3px solid white' },
                  { bottom: '20%', left: '20%', borderBottom: '3px solid white', borderLeft: '3px solid white' },
                  { bottom: '20%', right: '20%', borderBottom: '3px solid white', borderRight: '3px solid white' },
                ].map((s, i) => (
                  <div key={i} style={{ position: 'absolute', width: '30px', height: '30px', ...s }} />
                ))}
              </div>
              <p style={{ textAlign: 'center', color: '#888', fontSize: '13px', marginBottom: '16px' }}>
                Apunta la cámara hacia el código QR
              </p>
              <button onClick={() => setEscaneando(!escaneando)}
                style={{ width: '100%', padding: '12px', background: escaneando ? '#7f1d1d' : '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '15px' }}>
                {escaneando ? '⏹️ Detener Escáner' : '▶️ Iniciar Escáner'}
              </button>
            </>
          ) : (
            <>
              <p style={{ color: '#888', fontSize: '14px', marginBottom: '12px' }}>Ingresa el código QR manualmente:</p>
              <input
                value={codigoManual}
                onChange={e => setCodigoManual(e.target.value)}
                placeholder="Ej: TKT-2024-XXXX"
                style={{ width: '100%', padding: '12px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '14px', marginBottom: '16px', boxSizing: 'border-box' }}
              />
              <button
                style={{ width: '100%', padding: '12px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '15px' }}>
                🔍 Verificar Boleta
              </button>
            </>
          )}
        </div>
      </main>
    </div>
  )
}