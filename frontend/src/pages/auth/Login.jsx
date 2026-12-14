
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  User,
  Lock,
  ArrowRight,
  Loader2,
  AlertCircle,
} from 'lucide-react'

import api from '../../api/axiosClient'

function Login() {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const dashboardRoutes = {
    traffic_admin: '/authority',
    traffic_staff: '/staff/dashboard',
    public: '/citizen',
    ambulance: '/ambulance',
    hospital: '/hospital',
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      // Step 1: Authenticate with Django.
      // Django sets the HttpOnly authentication cookies.
      const loginResponse = await api.post(
        '/api/accounts/login/',
        {
          username: username.trim(),
          password,
        }
      )

      // Step 2: Retrieve authenticated user information.
      const meResponse = await api.get('/api/accounts/me/')

      const loginData = loginResponse.data || {}
      const userData = meResponse.data?.user || meResponse.data

      // Step 3: Check mandatory password change.
      const mustChangePassword =
        loginData.must_change_password === true ||
        userData?.must_change_password === true

      if (mustChangePassword) {
        navigate('/change-password', { replace: true })
        return
      }

      // Step 4: Redirect according to the backend role.
      const role = userData?.role
      const destination = dashboardRoutes[role]

      if (!destination) {
        setError(
          'Your account role is not recognized. Please contact the administrator.'
        )
        return
      }

      navigate(destination, { replace: true })

    } catch (err) {
      console.error('Login error:', err)

      if (err.response?.status === 401) {
        setError('Invalid username or password.')
      } else if (err.response?.status === 403) {
        setError(
          'Access denied. Please check your account or security verification.'
        )
      } else if (!err.response) {
        setError(
          'Unable to connect to the server. Please check whether the backend is running.'
        )
      } else {
        const data = err.response.data

        const message =
          data?.detail ||
          data?.message ||
          data?.non_field_errors?.[0] ||
          'Login failed. Please try again.'

        setError(
          typeof message === 'string'
            ? message
            : 'Please check your login details.'
        )
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-left">
        <div className="brand">
          <ShieldCheck size={32} />
          <span>IntelliTraffic AI</span>
        </div>

        <div className="hero-content">
          <span className="eyebrow">
            INTELLIGENT MOBILITY PLATFORM
          </span>

          <h1>
            Smarter Roads.<br />
            Safer Journeys.
          </h1>

          <p>
            AI-powered traffic intelligence and emergency
            response management for a smarter tomorrow.
          </p>
        </div>

        <div className="hero-footer">
          AI-POWERED EMERGENCY MOBILITY & TRAFFIC INTELLIGENCE
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">

          <div className="mobile-brand">
            <ShieldCheck size={28} />
            IntelliTraffic AI
          </div>

          <span className="form-label">
            WELCOME BACK
          </span>

          <h2>Sign in to your account</h2>

          <p className="form-description">
            Enter your username and password to access your dashboard.
          </p>

          {error && (
            <div className="login-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>

            <label>Username / Staff ID</label>

            <div className="input-wrapper">
              <User size={19} />

              <input
                type="text"
                placeholder="Enter your username or Staff ID"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
                disabled={loading}
              />
            </div>

            <label>Password</label>

            <div className="input-wrapper">
              <Lock size={19} />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                disabled={loading}
              />
            </div>

            <button
              className="auth-button"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={18} />
                </>
              )}
            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?{' '}
            <Link to="/register">Create citizen account</Link>
          </p>

          <p className="security-note">
            <ShieldCheck size={15} />
            Secure access to IntelliTraffic AI
          </p>

        </div>
      </div>

    </div>
  )
}

export default Login
