import { useMemo } from 'react'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Plane, Building2, UtensilsCrossed, Landmark, ShoppingBag, Bus, ShieldAlert } from 'lucide-react'

ChartJS.register(ArcElement, Tooltip, Legend)

const categories = [
  { key: 'transport', label: 'Transport', color: '#3B82F6', icon: Plane },
  { key: 'accommodation', label: 'Accommodation', color: '#8B5CF6', icon: Building2 },
  { key: 'food', label: 'Food', color: '#F59E0B', icon: UtensilsCrossed },
  { key: 'attractions', label: 'Attractions', color: '#10B981', icon: Landmark },
  { key: 'shopping', label: 'Shopping', color: '#EC4899', icon: ShoppingBag },
  { key: 'localTransport', label: 'Local Transport', color: '#06B6D4', icon: Bus },
  { key: 'emergency', label: 'Emergency Buffer', color: '#6B7280', icon: ShieldAlert }
]

export default function BudgetBreakdown({ budget }) {
  if (!budget) return null

  const chartData = useMemo(() => ({
    labels: categories.map(c => c.label),
    datasets: [{
      data: categories.map(c => budget.breakdown[c.key]),
      backgroundColor: categories.map(c => c.color),
      borderWidth: 0,
      hoverOffset: 8
    }]
  }), [budget])

  const chartOptions = {
    cutout: '65%',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ₹${ctx.raw.toLocaleString()}`
        }
      }
    },
    maintainAspectRatio: true
  }

  return (
    <div>
      <div className="budget-chart-container">
        <div className="budget-chart">
          <Doughnut data={chartData} options={chartOptions} />
          <div className="budget-chart__center">
            <div className="budget-chart__center-label">Total</div>
            <div className="budget-chart__center-value">₹{budget.total.toLocaleString()}</div>
          </div>
        </div>

        <div className="budget-items">
          {categories.map(cat => {
            const amount = budget.breakdown[cat.key]
            if (!amount) return null
            const Icon = cat.icon
            return (
              <div key={cat.key} className="budget-item">
                <div className="budget-item__left">
                  <div className="budget-item__dot" style={{ background: cat.color }} />
                  <Icon size={14} style={{ color: 'var(--text-tertiary)' }} />
                  <span className="budget-item__name">{cat.label}</span>
                </div>
                <span className="budget-item__amount">₹{amount.toLocaleString()}</span>
              </div>
            )
          })}
          <div className="budget-item budget-item--total">
            <div className="budget-item__left">
              <span className="budget-item__name">Total Estimated Budget</span>
            </div>
            <span className="budget-item__amount">₹{budget.total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="budget-summary-cards">
        <div className="budget-summary-card">
          <div className="budget-summary-card__value">₹{budget.total.toLocaleString()}</div>
          <div className="budget-summary-card__label">Total Budget</div>
        </div>
        <div className="budget-summary-card">
          <div className="budget-summary-card__value">₹{budget.perPerson.toLocaleString()}</div>
          <div className="budget-summary-card__label">Per Person</div>
        </div>
        <div className="budget-summary-card">
          <div className="budget-summary-card__value">₹{budget.dailyAverage.toLocaleString()}</div>
          <div className="budget-summary-card__label">Daily Average</div>
        </div>
      </div>
    </div>
  )
}
