
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight
} from 'lucide-react'

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleRegister = (e) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    alert('Registration page is working! Backend integration will be added later.')
  }

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="brand">
          <ShieldCheck size={32} />
          <span>SmartTraffic AI</span>
        </div>

        <div className="hero-content">
          <span className="eyebrow">INTELLIGENT MOBILITY PLATFORM</span>
          <h1>Join the Future<br />of Smart Mobility.</h1>
          <p>
            Create your account and become part of an intelligent
            traffic and emergency response network.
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
            SmartTraffic AI
          </div>

          <span className="form-label">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="form-description">
            Enter your details to register on the platform.
          </p>

          <form onSubmit={handleRegister}>
            <label>Full name</label>
            <div className="input-wrapper">
              <User size={19} />
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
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
                required
              />
            </div>

            <label>Phone number</label>
            <div className="input-wrapper">
              <Phone size={19} />
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <label>Select your role</label>
            <select
              className="role-select"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select your role</option>
              <option value="traffic">Traffic Authority</option>
              <option value="citizen">Public Citizen</option>
              <option value="ambulance">Ambulance Driver</option>
              <option value="hospital">Hospital</option>
            </select>

            <label>Password</label>
            <div className="input-wrapper">
              <Lock size={19} />
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
                required
              />
            </div>

            <label>Confirm password</label>
            <div className="input-wrapper">
              <Lock size={19} />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength={8}
                required
              />
            </div>

            <button className="auth-button" type="submit">
              Create Account
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>

          <p className="security-note">
            <ShieldCheck size={15} />
            Secure access to SmartTraffic AI
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
