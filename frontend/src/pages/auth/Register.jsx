
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  Loader2,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

import api from '../../api/axiosClient'

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    password_confirm: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const passwordsMismatch =
    formData.password_confirm.length > 0 &&
    formData.password !== formData.password_confirm

  const phoneError =
  formData.phone.length > 0 && formData.phone.length !== 10
  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10)

      setFormData((previous) => ({
        ...previous,
        phone: digitsOnly
      }))
    } else {
      setFormData((previous) => ({
        ...previous,
        [name]: value
      }))
    }

    setError('')
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.phone.length !== 10) {
      setError('Phone number must contain exactly 10 digits.')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (formData.password !== formData.password_confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      await api.post('/api/accounts/register/', formData)
      setSuccess(true)

    } catch (err) {
      console.error('Registration error:', err)

      if (!err.response) {
        setError(
          'Cannot connect to the backend. Please make sure the Django server is running.'
        )
      } else {
        const data = err.response.data

        const messages = Object.entries(data || {}).flatMap(
          ([field, value]) => {
            const values = Array.isArray(value) ? value : [value]

            return values.map((message) =>
              `${field.replaceAll('_', ' ')}: ${String(message)}`
            )
          }
        )

        setError(
          messages.join(' ') ||
          'Registration failed. Please check your details.'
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
            Join the Future<br />
            of Smart Mobility.
          </h1>

          <p>
            Create your citizen account and become part of
            an intelligent traffic and emergency response network.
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

          {success ? (
            <div className="registration-success">
              <CheckCircle size={48} color="#16a34a" />

              <span className="form-label">
                REGISTRATION COMPLETE
              </span>

              <h2>Account created successfully!</h2>

              <p className="form-description">
                Your citizen account has been registered.
                You can now sign in using your username and password.
              </p>

              <button
                className="auth-button"
                type="button"
                onClick={() => navigate('/login', { replace: true })}
              >
                Continue to Login
                <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <>
              <span className="form-label">
                CITIZEN REGISTRATION
              </span>

              <h2>Create your account</h2>

              <p className="form-description">
                Enter your details to register on IntelliTraffic AI.
              </p>

              {error && (
                <div className="login-error">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleRegister}>

                <label>First name</label>
                <div className="input-wrapper">
                  <User size={19} />
                  <input
                    type="text"
                    name="first_name"
                    placeholder="Enter your first name"
                    value={formData.first_name}
                    onChange={handleChange}
                    autoComplete="given-name"
                    required
                    disabled={loading}
                  />
                </div>

                <label>Last name</label>
                <div className="input-wrapper">
                  <User size={19} />
                  <input
                    type="text"
                    name="last_name"
                    placeholder="Enter your last name"
                    value={formData.last_name}
                    onChange={handleChange}
                    autoComplete="family-name"
                    required
                    disabled={loading}
                  />
                </div>

                <label>Username</label>
                <div className="input-wrapper">
                  <User size={19} />
                  <input
                    type="text"
                    name="username"
                    placeholder="Choose a username"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                    required
                    disabled={loading}
                  />
                </div>

                <label>Email address</label>
                <div className="input-wrapper">
                  <Mail size={19} />
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    disabled={loading}
                  />
                </div>

                <label>Phone number</label>

              <div className="input-wrapper">
                <Phone size={19} />

                 <input
                   type="tel"
                   name="phone"
                   placeholder="Enter 10-digit phone number"
                   value={formData.phone}
                   onChange={handleChange}
                   inputMode="numeric"
                   maxLength={10}
                   required
                   disabled={loading}
                />
              </div>

                   {phoneError && (
                   <p className="field-error">
                   <AlertCircle size={15} />
                    Enter 10 digits. You have entered {formData.phone.length}.
                    </p>
                   )}

                   {formData.phone.length === 10 && (
                  <p className="field-success">
                  <CheckCircle size={15} />
                   Valid 10-digit phone number.
                   </p>
                  )}

                {formData.phone.length > 0 && formData.phone.length !== 10 && (
                <p className="field-error">
                    <AlertCircle size={15} />
                     Phone number must contain exactly 10 digits.
                     Currently entered: {formData.phone.length}
                </p>
               )}

                {formData.phone.length === 10 && (
                <p className="field-success">
                <CheckCircle size={15} />
                     Valid phone number.
                </p>
      )}

                <label>Password</label>
                <div className="input-wrapper">
                  <Lock size={19} />
                  <input
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                    disabled={loading}
                  />
                </div>

                <label>Confirm password</label>
                <div className="input-wrapper">
                  <Lock size={19} />
                  <input
                    type="password"
                    name="password_confirm"
                    placeholder="Re-enter your password"
                    value={formData.password_confirm}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                    disabled={loading}
                  />
                </div>

                {passwordsMismatch && (
                  <p className="field-error">
                    <AlertCircle size={15} />
                    Passwords do not match.
                  </p>
                )}

                {!passwordsMismatch &&
                  formData.password_confirm.length > 0 &&
                  formData.password.length >= 8 && (
                    <p className="field-success">
                      <CheckCircle size={15} />
                      Passwords match.
                    </p>
                  )}

                <button
                  className="auth-button"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create Citizen Account
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

              </form>

              <p className="auth-switch">
                Already have an account?{' '}
                <Link to="/login">Sign in</Link>
              </p>
            </>
          )}

          <p className="security-note">
            <ShieldCheck size={15} />
            Secure access to IntelliTraffic AI
          </p>

        </div>
      </div>
    </div>
  )
}

export default Register
