import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const usuarios = [
  { email: 'admin@ticked.com', password: '123456', rol: 'admin', ruta: '/b' },
  { email: 'organizador@ticked.com', password: '123456', rol: 'organizador', ruta: '/b/organizer/dashboard' },
  { email: 'taquillero@ticked.com', password: '123456', rol: 'taquillero', ruta: '/b/taquilla/dashboard' },
  { email: 'usuario@ticked.com', password: '123456', rol: 'usuario', ruta: '/u/dashboard' },
]

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {
    const usuario = usuarios.find(u => u.email === email && u.password === password)
    if (usuario) {
      navigate(usuario.ruta)
    } else {
      setError('Correo o contraseña incorrectos')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleLogin()
  }

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
      <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '400px', color: 'white' }}>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ color: '#a855f7', fontSize: '28px', margin: '0 0 8px' }}>Ticked</h1>
          <p style={{ color: '#888', margin: 0 }}>Inicia sesión en tu cuenta</p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '14px' }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => { setEmail(e.target.value); setError('') }}
            onKeyDown={handleKeyDown}
            placeholder="correo@ticked.com"
            style={{ width: '100%', padding: '12px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '14px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '14px' }}>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={e => { setPassword(e.target.value); setError('') }}
            onKeyDown={handleKeyDown}
            placeholder="••••••••"
            style={{ width: '100%', padding: '12px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '14px', boxSizing: 'border-box' }}
          />
        </div>

        {error && (
          <p style={{ color: '#f87171', fontSize: '13px', marginBottom: '16px', textAlign: 'center' }}>
            ⚠️ {error}
          </p>
        )}

        <button onClick={handleLogin}
          style={{ width: '100%', padding: '12px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', marginBottom: '16px' }}>
          Iniciar Sesión
        </button>

        <p style={{ textAlign: 'center', color: '#888', fontSize: '14px', margin: 0 }}>
          ¿No tienes cuenta?{' '}
          <span onClick={() => navigate('/register')} style={{ color: '#a855f7', cursor: 'pointer' }}>
            Regístrate
          </span>
        </p>
      </div>
    </div>
  )
}