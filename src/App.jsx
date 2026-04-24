import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import UsuarioDashboard from './pages/usuario/Dashboard'
import UsuarioEventos from './pages/usuario/Eventos'
import OrgDashboard from './pages/organizador/Dashboard'
import OrgMisEventos from './pages/organizador/MisEventos'
import OrgVentas from './pages/organizador/Ventas'
import TaqDashboard from './pages/taquillero/Dashboard'
import TaqScanner from './pages/taquillero/Scanner'
import AdminDashboard from './pages/admin/Dashboard'
import AdminEventos from './pages/admin/Eventos'
import AdminVentas from './pages/admin/Ventas'
import AdminReportes from './pages/admin/Reportes'
import AdminUsuarios from './pages/admin/Usuarios'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/u/dashboard" element={<UsuarioDashboard />} />
        <Route path="/u/eventos" element={<UsuarioEventos />} />
        <Route path="/b/organizer/dashboard" element={<OrgDashboard />} />
        <Route path="/b/organizer/events" element={<OrgMisEventos />} />
        <Route path="/b/organizer/sales" element={<OrgVentas />} />
        <Route path="/b/taquilla/dashboard" element={<TaqDashboard />} />
        <Route path="/b/taquilla/scanner" element={<TaqScanner />} />
        <Route path="/b" element={<AdminDashboard />} />
        <Route path="/b/events" element={<AdminEventos />} />
        <Route path="/b/sales" element={<AdminVentas />} />
        <Route path="/b/reports" element={<AdminReportes />} />
        <Route path="/b/users" element={<AdminUsuarios />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App