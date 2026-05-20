import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle, KeyRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'
import '../styles/auth.css'

export default function ResetPasswordPage() {
  const { resetPassword } = useAuth()

  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!email) {
      setError('Please enter your email')
      return
    }

    setLoading(true)
    try {
      await resetPassword(email)
      setSuccess(true)
    } catch (err) {
      setError(err.message || 'Failed to send reset email')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    document.title = 'Reset Password — SimpliGo'
  }, [])

  return (
    <div className="reset-page">
      <div className="reset-card animate-fade-in">
        <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-circle)', background: 'var(--primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-4)', color: 'var(--primary)' }}>
          <KeyRound size={28} />
        </div>

        <h1>Reset Password</h1>
        <p className="auth-subtitle">Enter your email and we'll send you a reset link</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="reset-email">Email Address</label>
            <input
              id="reset-email"
              type="email"
              className="input"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="auth-error">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          {success && (
            <div className="auth-success">
              <CheckCircle size={16} />
              Check your email for a password reset link
            </div>
          )}

          <Button variant="primary" size="lg" type="submit" loading={loading} style={{ width: '100%', justifyContent: 'center' }}>
            Send Reset Link
          </Button>
        </form>

        <p className="auth-bottom-link">
          <Link to="/login">← Back to Login</Link>
        </p>
      </div>
    </div>
  )
}
