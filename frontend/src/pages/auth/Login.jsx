
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  User,
  Lock,
  ArrowRight,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff,
  Activity,
  Radio,
  Zap,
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

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // TEMPORARY CITIZEN DEMO LOGIN
      if (
        username.trim() === 'citizen' &&
        password === 'citizen123'
      ) {
        navigate('/citizen', { replace: true })
        return
      }

      // REAL BACKEND LOGIN
      const loginResponse = await api.post(
        '/api/accounts/login/',
        {
          username: username.trim(),
          password,
        }
      )

      const meResponse = await api.get('/api/accounts/me/')

      const loginData = loginResponse.data || {}
      const userData = meResponse.data?.user || meResponse.data

      const mustChangePassword =
        loginData.must_change_password === true ||
        userData?.must_change_password === true

      if (mustChangePassword) {
        navigate('/change-password', { replace: true })
        return
      }

      const role = userData?.role
      const destination = dashboardRoutes[role]

      if (!destination) {
        setError('Your account role is not recognized.')
        return
      }

      navigate(destination, { replace: true })
    } catch (err) {
      console.error('Login error:', err)

      if (err.response?.status === 401) {
        setError('Invalid username or password.')
      } else if (err.response?.status === 403) {
        setError('Access denied. Please check your account.')
      } else if (!err.response) {
        setError(
          'Unable to connect to the server. Use the demo credentials to test the frontend.'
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
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-visual-grid" />

        <header className="auth-brand">
          <div className="auth-brand-icon">
            <ShieldCheck size={27} strokeWidth={2.2} />
          </div>
          <div>
            <span className="auth-brand-name">IntelliTraffic</span>
            <span className="auth-brand-tag">AI MOBILITY INTELLIGENCE</span>
          </div>
        </header>

        <div className="auth-hero">
          <div className="auth-live-pill">
            <span className="auth-live-dot" />
            INTELLIGENT MOBILITY PLATFORM
          </div>

          <h1>
            Smarter roads.
            <br />
            <span>Safer journeys.</span>
          </h1>

          <p>
            Bringing traffic intelligence, emergency response
            and connected mobility together through AI.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature">
              <div className="auth-feature-icon">
                <Activity size={19} />
              </div>
              <div>
                <strong>Traffic intelligence</strong>
                <span>Monitor and understand road conditions.</span>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">
                <Radio size={19} />
              </div>
              <div>
                <strong>Real-time coordination</strong>
                <span>Connect authorities and emergency teams.</span>
              </div>
            </div>

            <div className="auth-feature">
              <div className="auth-feature-icon">
                <Zap size={19} />
              </div>
              <div>
                <strong>AI-powered decisions</strong>
                <span>Support faster and smarter responses.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-visual-footer">
          <span>AI-POWERED EMERGENCY MOBILITY</span>
          <span className="auth-footer-line" />
          <span>BUILT FOR SAFER CITIES</span>
        </div>

        <div className="auth-orbit auth-orbit-one" />
        <div className="auth-orbit auth-orbit-two" />
      </section>

      <section className="auth-form-side">
        <div className="auth-mobile-brand">
          <div className="auth-brand-icon">
            <ShieldCheck size={25} />
          </div>
          <span>IntelliTraffic AI</span>
        </div>

        <div className="auth-card">
          <div className="auth-form-heading">
            <span className="auth-overline">WELCOME BACK</span>
            <h2>Sign in to continue<span>.</span></h2>
            <p>
              Enter your credentials to access your IntelliTraffic
              workspace.
            </p>
          </div>

          <div className="auth-demo-notice">
            <div className="auth-demo-icon">
              <ShieldCheck size={19} />
            </div>
            <div>
              <strong>Frontend demo access</strong>
              <span>
                Username: <b>citizen</b> &nbsp;·&nbsp;
                Password: <b>citizen123</b>
              </span>
            </div>
          </div>

          {error && (
            <div className="login-error" role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleLogin}>
            <div className="auth-field">
              <label htmlFor="login-username">
                Username / Staff ID
              </label>

              <div className="auth-input-wrap">
                <User size={19} />
                <input
                  id="login-username"
                  type="text"
                  placeholder="Enter your username or Staff ID"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>

              <div className="auth-input-wrap">
                <Lock size={19} />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  disabled={loading}
                />

                <button
                  className="auth-password-toggle"
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="auth-spinner" />
                  Signing you in...
                </>
              ) : (
                <>
                  Sign in to dashboard
                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          <div className="auth-register-link">
            <span>New to IntelliTraffic?</span>
            <Link to="/register">
              Create citizen account <ArrowRight size={15} />
            </Link>
          </div>

          <div className="auth-security">
            <ShieldCheck size={16} />
            <span>Secure access to IntelliTraffic AI</span>
          </div>
        </div>

        <p className="auth-copyright">
          © 2026 IntelliTraffic AI. Intelligent mobility for safer cities.
        </p>
      </section>
    </main>
  )
}

export default Login
