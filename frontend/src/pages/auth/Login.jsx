
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import {
  ShieldCheck,
  UserRound,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  LoaderCircle,
} from 'lucide-react'
import api from '../../api/axiosClient'

function Login() {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const dashboardRoutes = {
    traffic_admin: '/authority',
    traffic_staff: '/staff/dashboard',
    public: '/citizen',
    ambulance: '/ambulance',
    hospital: '/hospital',
  }

  const getErrorMessage = (error) => {
    const data = error.response?.data

    if (!error.response) {
      return 'Unable to connect to the server. Please check your connection and try again.'
    }

    if (error.response.status === 401) {
      return 'Invalid username or password. Please try again.'
    }

    if (error.response.status === 403) {
      return 'Access denied. Please contact the administrator if you need assistance.'
    }

    if (typeof data?.detail === 'string') {
      return data.detail
    }

    if (typeof data?.message === 'string') {
      return data.message
    }

    if (Array.isArray(data?.non_field_errors)) {
      return data.non_field_errors.join(' ')
    }

    if (data && typeof data === 'object') {
      const firstField = Object.keys(data)[0]
      const firstError = data[firstField]

      if (Array.isArray(firstError)) {
        return firstError.join(' ')
      }

      if (typeof firstError === 'string') {
        return firstError
      }
    }

    return 'Login failed. Please try again.'
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    setError('')

    if (!username.trim() || !password) {
      setError('Please enter your username and password.')
      return
    }

    setLoading(true)

    try {
      // Step 1: Send login credentials to Django.
      // Django should set the authentication cookies.
      const loginResponse = await api.post('/api/accounts/login/', {
        username: username.trim(),
        password,
      })

      // Step 2: Get the authenticated user's information.
      const userResponse = await api.get('/api/accounts/me/')

      const user = userResponse.data?.user ?? userResponse.data

      if (!user || !user.role) {
        throw new Error(
          'The server did not return the authenticated user role. Please contact the development team.'
        )
      }

      // Step 3: Check whether the user must change their password.
      const mustChangePassword =
        loginResponse.data?.must_change_password === true ||
        user.must_change_password === true

      if (mustChangePassword) {
        navigate('/change-password', { replace: true })
        return
      }

      // Step 4: Redirect according to the backend role.
      const destination = dashboardRoutes[user.role]

      if (!destination) {
        throw new Error(
          'Your account role is not recognised by the frontend. Please contact the administrator.'
        )
      }

      navigate(destination, { replace: true })
    } catch (err) {
      setError(err.message || getErrorMessage(err))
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
            Smarter Roads.
            <br />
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

          <span className="form-label">WELCOME BACK</span>

          <h2>Sign in to your account</h2>

          <p className="form-description">
            Enter your username and password to access your dashboard.
          </p>

          {error && (
            <div
              role="alert"
              className="login-error"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '9px',
                padding: '12px',
                marginBottom: '18px',
                borderRadius: '9px',
                background: '#FEF2F2',
                color: '#B91C1C',
                border: '1px solid #FECACA',
                fontSize: '14px',
              }}
            >
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <label htmlFor="username">Username / Staff ID</label>

            <div className="input-wrapper">
              <UserRound size={19} />

              <input
                id="username"
                type="text"
                placeholder="Enter your username or staff ID"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <label htmlFor="password">Password</label>

            <div className="input-wrapper">
              <Lock size={19} />

              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'inherit',
                }}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <button
              className="auth-button"
              type="submit"
              disabled={loading}
              style={{
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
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
            Are you a new citizen?{' '}
            <Link to="/register">Create a citizen account</Link>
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
