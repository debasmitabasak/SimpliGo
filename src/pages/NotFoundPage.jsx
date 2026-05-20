import { useNavigate } from 'react-router-dom'
import { MapPin, Compass, Map } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import Button from '../components/common/Button'

export default function NotFoundPage() {
  const navigate = useNavigate()
  useSEO({ title: 'Page Not Found', description: 'The page you are looking for does not exist.' })

  return (
    <div style={{
      minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: 'var(--space-8)', textAlign: 'center', position: 'relative', overflow: 'hidden'
    }}>
      {/* Floating icons */}
      <div style={{ position: 'absolute', top: '15%', left: '10%', color: 'var(--primary-50)', opacity: 0.3 }} className="animate-float">
        <MapPin size={48} />
      </div>
      <div style={{ position: 'absolute', top: '25%', right: '12%', color: 'var(--primary-50)', opacity: 0.25, animationDelay: '1s' }} className="animate-float stagger-3">
        <Compass size={56} />
      </div>
      <div style={{ position: 'absolute', bottom: '20%', left: '18%', color: 'var(--primary-50)', opacity: 0.2, animationDelay: '2s' }} className="animate-float stagger-5">
        <Map size={44} />
      </div>

      {/* 404 Text */}
      <h1 style={{
        fontSize: 'clamp(6rem, 15vw, 12rem)', fontWeight: 'var(--fw-black, 900)',
        fontFamily: 'var(--font-heading)',
        background: 'linear-gradient(135deg, var(--primary), var(--accent))',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        lineHeight: 1, marginBottom: 'var(--space-4)'
      }}>
        404
      </h1>

      <h2 style={{ fontSize: 'var(--fs-2xl)', fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-3)' }}>
        Looks like you're lost! 🧭
      </h2>

      <p style={{ color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto var(--space-6)', fontSize: 'var(--fs-md)', lineHeight: 'var(--lh-relaxed)' }}>
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </p>

      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Button variant="primary" size="lg" onClick={() => navigate('/')}>Go Home</Button>
        <Button variant="outline" size="lg" onClick={() => navigate('/plan')}>Plan a Trip</Button>
      </div>
    </div>
  )
}
