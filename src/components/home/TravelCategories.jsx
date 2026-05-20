import { travelCategories } from '../../data/categories'
import { Mountain, Users, Compass, Heart, Wallet, Sparkles } from 'lucide-react'

const iconMap = {
  Mountain, Users, Compass, Heart, Wallet, Sparkles
}

export default function TravelCategories() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">How Do You Want to Travel?</h2>
        <p className="section-subtitle">Choose your travel style</p>

        <div className="categories__grid">
          {travelCategories.map(cat => {
            const Icon = iconMap[cat.icon]
            return (
              <div
                key={cat.id}
                className="category-card"
                style={{ '--cat-gradient': cat.gradient }}
              >
                <div
                  className="category-card__icon"
                  style={{ background: cat.gradient }}
                >
                  {Icon && <Icon size={28} />}
                </div>
                <h3 className="category-card__name">{cat.name}</h3>
                <p className="category-card__desc">{cat.description}</p>
                <style>{`.category-card:hover::before { background: ${cat.gradient}; }`}</style>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
