
import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import AuthorityDashboard from './pages/authority/AuthorityDashboard'
import CitizenDashboard from './pages/citizen/CitizenDashboard'
import AmbulanceDashboard from './pages/ambulance/AmbulanceDashboard'
import HospitalDashboard from './pages/hospital/HospitalDashboard'
import StaffDashboard from './pages/staff/StaffDashboard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/authority" element={<AuthorityDashboard />} />
      <Route path="/citizen" element={<CitizenDashboard />} />
      <Route path="/ambulance" element={<AmbulanceDashboard />} />
      <Route path="/hospital" element={<HospitalDashboard />} />

      {/* Traffic Staff Dashboard */}
      <Route path="/staff" element={<Navigate to="/staff/dashboard" replace />} />
      <Route path="/staff/dashboard" element={<StaffDashboard />} />
    </Routes>
  )
}

export default App
