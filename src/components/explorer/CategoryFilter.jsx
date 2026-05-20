const categoryMap = {
  all: { label: 'All', emoji: '🌟' },
  historical: { label: 'Historical', emoji: '🏛️', types: ['museum', 'church', 'hindu_temple', 'mosque'] },
  nature: { label: 'Nature', emoji: '🌿', types: ['park', 'natural_feature', 'zoo'] },
  religious: { label: 'Religious', emoji: '🕉️', types: ['hindu_temple', 'mosque', 'church', 'place_of_worship'] },
  entertainment: { label: 'Entertainment', emoji: '🎭', types: ['amusement_park', 'movie_theater', 'night_club'] },
  adventure: { label: 'Adventure', emoji: '🏔️', types: ['campground', 'stadium'] },
  shopping: { label: 'Shopping', emoji: '🛍️', types: ['shopping_mall', 'store', 'market'] }
}

export const categories = Object.keys(categoryMap)

export function getCategoryForTypes(types = []) {
  for (const [key, cat] of Object.entries(categoryMap)) {
    if (key === 'all') continue
    if (cat.types?.some(t => types.includes(t))) return key
  }
  return 'all'
}

export function getCategoryLabel(key) {
  return categoryMap[key]?.label || 'All'
}

export function filterByCategory(places, category) {
  if (category === 'all') return places
  const types = categoryMap[category]?.types || []
  return places.filter(p => p.types?.some(t => types.includes(t)))
}

export default function CategoryFilter({ activeCategory = 'all', onChange }) {
  return (
    <div className="category-filter">
      {Object.entries(categoryMap).map(([key, cat]) => (
        <button
          key={key}
          className={`category-pill ${activeCategory === key ? 'category-pill--active' : ''}`}
          onClick={() => onChange(key)}
        >
          <span>{cat.emoji}</span> {cat.label}
        </button>
      ))}
    </div>
  )
}
