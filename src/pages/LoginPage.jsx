import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle, MapPin, Compass, Plane } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'
import '../styles/auth.css'

export default function LoginPage() {
  const { signIn, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const from = location.state?.from || '/dashboard'

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate(from, { replace: true })
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)
    try {
      await signIn(email, password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    document.title = 'Login — SimpliGo'
  }, [])

  return (
    <div className="auth-page">
      <div className="auth-form-side">
        <div className="auth-form-container animate-fade-in">
          <h1>Welcome Back</h1>
          <p className="auth-subtitle">Sign in to continue planning your trips</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="login-password">Password</label>
              <div className="password-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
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
            </div>

            <div className="auth-row">
              <label className="auth-remember">
                <input type="checkbox" />
                Remember me
              </label>
              <Link to="/reset-password" className="auth-forgot">Forgot Password?</Link>
            </div>

            {error && (
              <div className="auth-error">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <Button variant="primary" size="lg" type="submit" loading={loading} style={{ width: '100%', justifyContent: 'center' }}>
              Login
            </Button>
          </form>

          <p className="auth-bottom-link">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>

      <div className="auth-decoration">
        <div className="auth-decoration__icons">
          <MapPin size={48} className="auth-decoration__icon animate-float" style={{ top: '15%', left: '10%' }} />
          <Compass size={56} className="auth-decoration__icon animate-float stagger-2" style={{ top: '60%', right: '15%' }} />
          <Plane size={40} className="auth-decoration__icon animate-float stagger-3" style={{ bottom: '20%', left: '20%' }} />
          <MapPin size={32} className="auth-decoration__icon animate-float stagger-4" style={{ top: '35%', right: '25%' }} />
        </div>
        <h2>Welcome Back, Explorer!</h2>
        <p>Your next adventure awaits</p>
      </div>
    </div>
  )
}
