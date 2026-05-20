import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'
import { ArrowRight } from 'lucide-react'

const inspirations = [
  {
    title: 'Beach Paradise in Goa',
    price: '₹8,000 for 3 days',
    image: '/images/goa.jpg',
    dest: 'goa'
  },
  {
    title: 'Royal Heritage of Rajasthan',
    price: '₹12,000 for 4 days',
    image: '/images/jaipur.jpg',
    dest: 'jaipur'
  },
  {
    title: 'Mountain Escape to Manali',
    price: '₹10,000 for 5 days',
    image: '/images/manali.jpg',
    dest: 'manali'
  }
]

export default function InspirationCards() {
  const navigate = useNavigate()

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Get Inspired</h2>
        <p className="section-subtitle">Curated trip ideas to spark your wanderlust</p>

        <div className="inspiration__grid">
          {inspirations.map(item => (
            <div
              key={item.dest}
              className="inspiration-card"
              onClick={() => navigate(`/explore/${item.dest}`)}
            >
              <img src={item.image} alt={item.title} className="inspiration-card__img" />
              <div className="inspiration-card__overlay" />
              <div className="inspiration-card__content">
                <h3 className="inspiration-card__title">{item.title}</h3>
                <p className="inspiration-card__price">{item.price}</p>
                <Button variant="accent" size="sm" icon={ArrowRight} iconPosition="right">
                  Explore
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
