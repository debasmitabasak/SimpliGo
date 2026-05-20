import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle, MapPin, Compass, Plane } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'
import '../styles/auth.css'

const preferenceOptions = ['Adventure', 'Nature', 'Food', 'History', 'Shopping', 'Relaxation']

function getPasswordStrength(password) {
  if (!password) return { level: '', score: 0, text: '' }
  const hasLetters = /[a-zA-Z]/.test(password)
  const hasNumbers = /[0-9]/.test(password)
  const hasSymbols = /[^a-zA-Z0-9]/.test(password)

  if (password.length >= 10 && hasLetters && hasNumbers && hasSymbols) {
    return { level: 'strong', score: 3, text: 'Strong password' }
  }
  if (password.length >= 6 && hasLetters && hasNumbers) {
    return { level: 'medium', score: 2, text: 'Medium strength' }
  }
  return { level: 'weak', score: 1, text: 'Weak password' }
}

export default function RegisterPage() {
  const { signUp, user } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [preferences, setPreferences] = useState([])
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [success, setSuccess] = useState('')

  const strength = getPasswordStrength(form.password)

  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true })
  }, [user])

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const togglePreference = (pref) => {
    setPreferences(prev =>
      prev.includes(pref)
        ? prev.filter(p => p !== pref)
        : [...prev, pref]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.fullName || !form.email || !form.password || !form.confirmPassword) {
      setError('Please fill in all fields')
      return
    }
    if (form.fullName.length < 2) {
      setError('Name must be at least 2 characters')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    try {
      const data = await signUp(form.email, form.password, form.fullName)
      if (data.session) {
        // Email confirmation disabled — logged in immediately
        navigate('/dashboard', { replace: true })
      } else {
        // Email confirmation enabled — show success message
        setSuccess('Account created! Please check your email to confirm, then login.')
      }
    } catch (err) {
      setError(err.message || 'Failed to create account')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    document.title = 'Register — SimpliGo'
  }, [])

  return (
    <div className="auth-page">
      <div className="auth-form-side">
        <div className="auth-form-container animate-fade-in">
          <h1>Create Account</h1>
          <p className="auth-subtitle">Join SimpliGo and start planning smarter trips</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="reg-name">Full Name</label>
              <input
                id="reg-name"
                type="text"
                className="input"
                placeholder="Your full name"
                value={form.fullName}
                onChange={e => handleChange('fullName', e.target.value)}
                required
                minLength={2}
              />
            </div>

            <div className="input-group">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                type="email"
                className="input"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => handleChange('email', e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="reg-password">Password</label>
              <div className="password-wrapper">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  className="input"
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={e => handleChange('password', e.target.value)}
                  required
                  minLength={6}
                  style={{ paddingRight: '44px' }}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {form.password && (
                <>
                  <div className={`password-strength ${strength.level === 'medium' ? 'password-strength--medium' : ''} ${strength.level === 'strong' ? 'password-strength--strong' : ''}`}>
                    <div className={`password-strength__bar ${strength.score >= 1 ? 'password-strength__bar--active' : ''}`} />
                    <div className={`password-strength__bar ${strength.score >= 2 ? 'password-strength__bar--active' : ''}`} />
                    <div className={`password-strength__bar ${strength.score >= 3 ? 'password-strength__bar--active' : ''}`} />
                  </div>
                  <p className="password-strength__text">{strength.text}</p>
                </>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="reg-confirm">Confirm Password</label>
              <div className="password-wrapper">
                <input
                  id="reg-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  className="input"
                  placeholder="Repeat your password"
                  value={form.confirmPassword}
                  onChange={e => handleChange('confirmPassword', e.target.value)}
                  required
                  style={{ paddingRight: '44px' }}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="input-group">
              <label>Travel Preferences <span style={{ color: 'var(--text-tertiary)', fontWeight: 'var(--fw-regular)' }}>(optional)</span></label>
              <div className="auth-chips">
                {preferenceOptions.map(pref => (
                  <button
                    key={pref}
                    type="button"
                    className={`chip ${preferences.includes(pref) ? 'chip--selected' : ''}`}
                    onClick={() => togglePreference(pref)}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>

            {success && (
              <div className="auth-error" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)', borderColor: 'var(--success)' }}>
                ✅ {success}
              </div>
            )}

            {error && (
              <div className="auth-error">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <Button variant="primary" size="lg" type="submit" loading={loading} disabled={!!success} style={{ width: '100%', justifyContent: 'center' }}>
              {success ? 'Account Created!' : 'Create Account'}
            </Button>
          </form>

          <p className="auth-bottom-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>

      <div className="auth-decoration">
        <div className="auth-decoration__icons">
          <Compass size={52} className="auth-decoration__icon animate-float" style={{ top: '12%', right: '18%' }} />
          <Plane size={44} className="auth-decoration__icon animate-float stagger-2" style={{ top: '55%', left: '12%' }} />
          <MapPin size={36} className="auth-decoration__icon animate-float stagger-3" style={{ bottom: '15%', right: '22%' }} />
          <MapPin size={28} className="auth-decoration__icon animate-float stagger-4" style={{ top: '40%', left: '30%' }} />
        </div>
        <h2>Start Your Journey</h2>
        <p>Plan trips smarter with SimpliGo</p>
      </div>
    </div>
  )
}
