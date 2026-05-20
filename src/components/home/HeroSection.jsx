import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Button from '../common/Button'

export default function HeroSection() {
  const navigate = useNavigate()

  return (
    <section className="hero">
      <div
        className="hero__bg"
        style={{ backgroundImage: 'url(/images/hero.jpg)' }}
      />
      <div className="hero__overlay" />

      <div className="hero__content">
        <h1 className="hero__title animate-fade-in-up">
          Explore <span>India</span>, Your Way
        </h1>
        <p className="hero__subtitle animate-fade-in-up stagger-2">
          Plan your perfect trip with smart suggestions, real-time weather, and budget tracking — all in one place.
        </p>
        <div className="animate-fade-in-up stagger-3">
          <Button
            variant="accent"
            size="lg"
            icon={ArrowRight}
            iconPosition="right"
            onClick={() => navigate('/plan')}
          >
            Start Planning
          </Button>
        </div>
      </div>

      <div className="hero__scroll" onClick={() => window.scrollTo({ top: window.innerHeight - 50, behavior: 'smooth' })}>
        <ChevronDown size={28} />
      </div>
    </section>
  )
}
