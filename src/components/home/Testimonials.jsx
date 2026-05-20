import { testimonials } from '../../data/testimonials'
import { Quote } from 'lucide-react'
import Rating from '../common/Rating'

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">What Travelers Say</h2>
        <p className="section-subtitle">Real experiences from SimpliGo users</p>

        <div className="testimonials__grid">
          {testimonials.slice(0, 6).map(t => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-card__quote">
                <Quote size={28} />
              </div>
              <p className="testimonial-card__text">"{t.review}"</p>
              <div className="testimonial-card__footer">
                <div
                  className="testimonial-card__avatar"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div className="testimonial-card__info">
                  <div className="testimonial-card__name">{t.name}</div>
                  <div className="testimonial-card__dest">
                    {t.destination} · {t.travelType}
                  </div>
                </div>
                <Rating value={t.rating} size="sm" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
