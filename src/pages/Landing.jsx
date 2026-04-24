import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>
      {/* NAVBAR */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', borderBottom: '1px solid #222' }}>
        <h1 style={{ color: '#a855f7', fontSize: '24px', margin: 0 }}>Ticked</h1>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button onClick={() => navigate('/login')}
            style={{ background: 'transparent', color: 'white', border: 'none', cursor: 'pointer', fontSize: '16px' }}>
            Iniciar Sesión
          </button>
          <button onClick={() => navigate('/register')}
            style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontSize: '16px' }}>
            Comenzar
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ textAlign: 'center', padding: '100px 20px 60px' }}>
        <h2 style={{ fontSize: '56px', fontWeight: 'bold', margin: 0 }}>El Futuro de la</h2>
        <h2 style={{ fontSize: '56px', fontWeight: 'bold', background: 'linear-gradient(to right, #7c3aed, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: '0 0 20px' }}>
          Venta de Entradas
        </h2>
        <p style={{ color: '#888', fontSize: '18px', maxWidth: '500px', margin: '0 auto' }}>
          Gestiona eventos, controla ventas y monitorea la asistencia en tiempo real con nuestra solución premium de boletería.
        </p>
      </div>

      {/* EVENTOS */}
      <div style={{ padding: '0 40px 60px' }}>
        <h3 style={{ textAlign: 'center', fontSize: '28px', marginBottom: '30px' }}>Eventos Disponibles</h3>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { nombre: 'Pilonera 2026', fecha: '04 may 2026', lugar: 'Valledupar - Cesar' },
            { nombre: 'Partido Junior', fecha: '09 ene 2026', lugar: 'Valledupar - Cesar' },
            { nombre: 'Festival Vallenato 2025', fecha: '24 dic 2025', lugar: 'Valledupar - Cesar' },
          ].map((evento, i) => (
            <div key={i} onClick={() => navigate('/login')}
              style={{ background: '#1a1a1a', borderRadius: '12px', width: '260px', cursor: 'pointer', overflow: 'hidden', border: '1px solid #333' }}>
              <div style={{ background: '#2a2a2a', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <span style={{ fontSize: '40px' }}>🎟️</span>
                <span style={{ position: 'absolute', top: '10px', right: '10px', background: '#7c3aed', borderRadius: '20px', padding: '2px 10px', fontSize: '12px' }}>Próximo</span>
              </div>
              <div style={{ padding: '16px' }}>
                <h4 style={{ margin: '0 0 8px', fontSize: '16px' }}>{evento.nombre}</h4>
                <p style={{ margin: '0', color: '#888', fontSize: '13px' }}>📅 {evento.fecha}</p>
                <p style={{ margin: '4px 0 0', color: '#888', fontSize: '13px' }}>📍 {evento.lugar}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ROLES INFO */}
      <div style={{ background: '#111', padding: '60px 40px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '28px', marginBottom: '30px' }}>Roles de la Plataforma</h3>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { rol: 'Administrador', desc: 'Gestiona toda la plataforma, usuarios y reportes', icon: '👑' },
            { rol: 'Organizador', desc: 'Crea y administra eventos, controla ventas', icon: '🎪' },
            { rol: 'Taquillero', desc: 'Escanea boletas y verifica asistencia', icon: '🔍' },
            { rol: 'Usuario', desc: 'Compra entradas y gestiona sus boletas', icon: '🎫' },
          ].map((r, i) => (
            <div key={i} style={{ background: '#1a1a1a', borderRadius: '12px', padding: '24px', width: '200px', border: '1px solid #333' }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>{r.icon}</div>
              <h4 style={{ margin: '0 0 8px', color: '#a855f7' }}>{r.rol}</h4>
              <p style={{ margin: 0, color: '#888', fontSize: '13px' }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}