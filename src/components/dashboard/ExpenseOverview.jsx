import { Link } from 'react-router-dom'
import { Receipt } from 'lucide-react'
import { formatDate } from '../../utils/dateUtils'

const catEmojis = { food: '🍽️', transport: '🚗', hotel: '🏨', shopping: '🛍️', misc: '📋' }

export default function ExpenseOverview({ recentExpenses = [] }) {
  const last5 = recentExpenses.slice(0, 5)

  return (
    <div className="expense-mini">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--fs-md)', margin: 0 }}>
          <Receipt size={18} /> Recent Expenses
        </h3>
        <Link to="/expenses" style={{ fontSize: 'var(--fs-xs)', color: 'var(--primary)' }}>View All →</Link>
      </div>
      {last5.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)', textAlign: 'center', padding: 'var(--space-4)' }}>No expenses tracked yet</p>
      ) : (
        last5.map(expense => (
          <div key={expense.id} className="expense-mini__item">
            <div className="expense-mini__icon">{catEmojis[expense.category] || '📋'}</div>
            <div className="expense-mini__desc">{expense.description || expense.category}</div>
            <div className="expense-mini__amount">₹{expense.amount.toLocaleString()}</div>
          </div>
        ))
      )}
    </div>
  )
}
