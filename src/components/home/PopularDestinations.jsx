import { useNavigate } from 'react-router-dom'
import { destinations } from '../../data/destinations'
import Rating from '../common/Rating'
import Button from '../common/Button'
import { ArrowRight } from 'lucide-react'

export default function PopularDestinations() {
  const navigate = useNavigate()
  const topDestinations = [...destinations]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8)

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Popular Destinations</h2>
        <p className="section-subtitle">Discover India's most loved travel spots</p>

        <div className="destinations__grid">
          {topDestinations.map(dest => (
            <div
              key={dest.id}
              className="dest-card"
              onClick={() => navigate(`/explore/${dest.id}`)}
            >
              <img src={dest.image} alt={dest.name} className="dest-card__img" />
              <div className="dest-card__overlay" />
              <div className="dest-card__content">
                <h3 className="dest-card__name">{dest.name}</h3>
                <p className="dest-card__state">{dest.state}</p>
                <div className="dest-card__meta">
                  <Rating value={dest.rating} size="sm" />
                  <span className="dest-card__price">
                    From ₹{dest.avgDailyBudget.budget.toLocaleString()}/day
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="destinations__more">
          <Button
            variant="outline"
            icon={ArrowRight}
            iconPosition="right"
            onClick={() => navigate('/explore/goa')}
          >
            View All Destinations
          </Button>
        </div>
      </div>
    </section>
  )
}
