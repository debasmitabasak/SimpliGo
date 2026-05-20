import { useState } from 'react'
import Button from '../common/Button'
import { X } from 'lucide-react'

const priceOptions = [
  { id: 'all', label: 'All' },
  { id: '1', label: '₹ Budget' },
  { id: '2', label: '₹₹ Mid-range' },
  { id: '3', label: '₹₹₹ Upscale' },
  { id: '4', label: '₹₹₹₹ Luxury' }
]

const ratingOptions = [
  { id: '0', label: 'Any Rating' },
  { id: '3', label: '3+ Stars' },
  { id: '4', label: '4+ Stars' },
  { id: '4.5', label: '4.5+ Stars' }
]

export default function HotelFilter({ filters, onChange, onClear }) {
  return (
    <div style={{ padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)', background: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
        <h3 style={{ margin: 0, fontSize: 'var(--fs-md)' }}>Filters</h3>
        <Button variant="ghost" size="sm" icon={X} onClick={onClear}>Clear</Button>
      </div>

      <div style={{ marginBottom: 'var(--space-5)' }}>
        <label style={{ fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-sm)', display: 'block', marginBottom: 'var(--space-2)' }}>Budget</label>
        {priceOptions.map(opt => (
          <label key={opt.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) 0', fontSize: 'var(--fs-sm)', cursor: 'pointer' }}>
            <input
              type="radio"
              name="price"
              checked={filters.price === opt.id}
              onChange={() => onChange({ ...filters, price: opt.id })}
            />
            {opt.label}
          </label>
        ))}
      </div>

      <div style={{ marginBottom: 'var(--space-5)' }}>
        <label style={{ fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-sm)', display: 'block', marginBottom: 'var(--space-2)' }}>Minimum Rating</label>
        {ratingOptions.map(opt => (
          <label key={opt.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) 0', fontSize: 'var(--fs-sm)', cursor: 'pointer' }}>
            <input
              type="radio"
              name="rating"
              checked={filters.rating === opt.id}
              onChange={() => onChange({ ...filters, rating: opt.id })}
            />
            {opt.label}
          </label>
        ))}
      </div>

      <div>
        <label style={{ fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-sm)', display: 'block', marginBottom: 'var(--space-2)' }}>Sort By</label>
        <select
          className="input"
          value={filters.sort}
          onChange={e => onChange({ ...filters, sort: e.target.value })}
          style={{ fontSize: 'var(--fs-sm)' }}
        >
          <option value="rating">Rating (High to Low)</option>
          <option value="price-asc">Price (Low to High)</option>
          <option value="price-desc">Price (High to Low)</option>
        </select>
      </div>
    </div>
  )
}
