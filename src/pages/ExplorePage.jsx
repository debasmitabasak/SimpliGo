import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Star, MapPin } from 'lucide-react'
import { destinations } from '../data/destinations'
import PageWrapper from '../components/layout/PageWrapper'
import '../styles/explorer.css'

export default function ExplorePage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  useEffect(() => {
    document.title = 'Explore Destinations — SimpliGo'
  }, [])

  const filtered = destinations.filter(d =>
    d.name.toLowerCase().includes(query.toLowerCase()) ||
    d.state.toLowerCase().includes(query.toLowerCase()) ||
    d.tags?.some(t => t.toLowerCase().includes(query.toLowerCase()))
  )

  return (
    <PageWrapper title="Explore Destinations">
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--fs-2xl)', fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-2)' }}>
          Explore <span style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Destinations</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-md)', maxWidth: 520, margin: '0 auto var(--space-6)' }}>
          Discover breathtaking places across India
        </p>
        <div style={{ position: 'relative', maxWidth: 420, margin: '0 auto' }}>
          <Search size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)', pointerEvents: 'none' }} />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by name, state, or tag..."
            style={{
              width: '100%',
              padding: 'var(--space-3) var(--space-4)',
              paddingLeft: 42,
              borderRadius: 'var(--radius-pill)',
              border: '1.5px solid var(--border-light)',
              background: 'var(--bg-card)',
              fontSize: 'var(--fs-sm)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-body)',
              transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)'
            }}
            onFocus={e => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px var(--primary-50)' }}
            onBlur={e => { e.target.style.borderColor = 'var(--border-light)'; e.target.style.boxShadow = 'none' }}
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="attractions-grid">
          {filtered.map(dest => (
            <div
              key={dest.id}
              className="attr-card"
              onClick={() => navigate(`/explore/${dest.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ position: 'relative' }}>
                <img className="attr-card__img" src={dest.image} alt={dest.name} loading="lazy" />
                <div style={{ position: 'absolute', top: 'var(--space-3)', right: 'var(--space-3)' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    padding: '2px 10px', borderRadius: 'var(--radius-pill)',
                    background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
                    color: '#fff', fontSize: 'var(--fs-xs)', fontWeight: 'var(--fw-semibold)'
                  }}>
                    <Star size={12} fill="#fbbf24" stroke="#fbbf24" /> {dest.rating}
                  </span>
                </div>
              </div>
              <div className="attr-card__body">
                <div className="attr-card__name">{dest.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>
                  <MapPin size={12} /> {dest.state}
                </div>
                {dest.tags?.length > 0 && (
                  <div style={{ display: 'flex', gap: 'var(--space-1)', flexWrap: 'wrap' }}>
                    {dest.tags.slice(0, 3).map(tag => (
                      <span key={tag} style={{
                        fontSize: 'var(--fs-xs)', padding: '2px 8px',
                        borderRadius: 'var(--radius-pill)',
                        background: 'var(--primary-50)', color: 'var(--primary)',
                        fontWeight: 'var(--fw-medium)'
                      }}>{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 'var(--space-12)' }}>
          No destinations match your search.
        </p>
      )}
    </PageWrapper>
  )
}
