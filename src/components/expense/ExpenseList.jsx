import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { formatDate } from '../../utils/dateUtils'

const catEmojis = { food: '🍽️', transport: '🚗', hotel: '🏨', shopping: '🛍️', misc: '📋' }
const filters = ['all', 'food', 'transport', 'hotel', 'shopping', 'misc']

export default function ExpenseList({ expenses = [], onDelete }) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all' ? expenses : expenses.filter(e => e.category === activeFilter)

  return (
    <div>
      {/* Filter pills */}
      <div className="category-filter" style={{ marginBottom: 'var(--space-4)' }}>
        {filters.map(f => (
          <button key={f} className={`category-pill ${activeFilter === f ? 'category-pill--active' : ''}`} onClick={() => setActiveFilter(f)}>
            {f === 'all' ? 'All' : `${catEmojis[f]} ${f.charAt(0).toUpperCase() + f.slice(1)}`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="expense-empty">
          <div className="expense-empty__icon">📝</div>
          <p>No expenses recorded yet</p>
          <p style={{ fontSize: 'var(--fs-xs)', marginTop: 'var(--space-2)' }}>Add your first expense above</p>
        </div>
      ) : (
        filtered.map(expense => (
          <div key={expense.id} className={`expense-card expense-card--${expense.category}`}>
            <div className="expense-card__icon">{catEmojis[expense.category] || '📋'}</div>
            <div className="expense-card__content">
              <div className="expense-card__desc">{expense.description || expense.category}</div>
              <div className="expense-card__date">{formatDate(expense.expense_date)}</div>
            </div>
            <div className="expense-card__amount">₹{expense.amount.toLocaleString()}</div>
            <button className="expense-card__delete" onClick={() => onDelete?.(expense.id)} title="Delete">
              <Trash2 size={12} />
            </button>
          </div>
        ))
      )}
    </div>
  )
}
