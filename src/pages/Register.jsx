import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ nombre: '', email: '', documento: '', password: '', rol: 'usuario' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
      <div style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '420px', color: 'white' }}>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ color: '#a855f7', fontSize: '28px', margin: '0 0 8px' }}>Ticked</h1>
          <p style={{ color: '#888', margin: 0 }}>Crea tu cuenta</p>
        </div>

        {[
          { label: 'Nombre completo', name: 'nombre', type: 'text', placeholder: 'Juan Pérez' },
          { label: 'Email', name: 'email', type: 'email', placeholder: 'correo@ejemplo.com' },
          { label: 'Documento', name: 'documento', type: 'text', placeholder: '123456789' },
          { label: 'Contraseña', name: 'password', type: 'password', placeholder: '••••••••' },
        ].map((field, i) => (
          <div key={i} style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '14px' }}>{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              style={{ width: '100%', padding: '12px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '14px', boxSizing: 'border-box' }}
            />
          </div>
        ))}

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '6px', color: '#ccc', fontSize: '14px' }}>Rol</label>
          <select name="rol" value={form.rol} onChange={handleChange}
            style={{ width: '100%', padding: '12px', background: '#2a2a2a', border: '1px solid #444', borderRadius: '8px', color: 'white', fontSize: '14px', boxSizing: 'border-box' }}>
            <option value="usuario">🎫 Usuario</option>
            <option value="organizador">🎪 Organizador</option>
            <option value="taquillero">🔍 Taquillero</option>
          </select>
        </div>

        <button onClick={() => navigate('/login')}
          style={{ width: '100%', padding: '12px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', marginBottom: '16px' }}>
          Crear Cuenta
        </button>

        <p style={{ textAlign: 'center', color: '#888', fontSize: '14px', margin: 0 }}>
          ¿Ya tienes cuenta?{' '}
          <span onClick={() => navigate('/login')} style={{ color: '#a855f7', cursor: 'pointer' }}>
            Inicia sesión
          </span>
        </p>
      </div>
    </div>
  )
}