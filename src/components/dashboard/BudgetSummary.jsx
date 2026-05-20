import { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'
import { destinations } from '../../data/destinations'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function BudgetSummary({ trips = [], expenses = [] }) {
  const totalPlanned = useMemo(() => trips.reduce((s, t) => s + (t.estimated_budget || 0), 0), [trips])
  const totalSpent = useMemo(() => expenses.reduce((s, e) => s + (e.amount || 0), 0), [expenses])
  const avgCost = trips.length > 0 ? Math.round(totalPlanned / trips.length) : 0
  const isOver = totalSpent > totalPlanned

  const chartData = {
    labels: trips.slice(0, 5).map(t => {
      const d = destinations.find(dd => dd.id === t.destination)
      return d?.name || t.destination
    }),
    datasets: [
      { label: 'Planned', data: trips.slice(0, 5).map(t => t.estimated_budget || 0), backgroundColor: 'rgba(99, 102, 241, 0.6)', borderRadius: 4 },
      { label: 'Spent', data: trips.slice(0, 5).map(t => expenses.filter(e => e.trip_id === t.id).reduce((s, e) => s + e.amount, 0)), backgroundColor: 'rgba(16, 185, 129, 0.6)', borderRadius: 4 }
    ]
  }

  return (
    <div className="budget-summary">
      <h3 style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--fs-md)' }}>💰 Budget Overview</h3>
      <div className="budget-summary__stats">
        <div className="budget-summary__stat">
          <div className="budget-summary__stat-value">₹{totalPlanned.toLocaleString()}</div>
          <div className="budget-summary__stat-label">Total Planned</div>
        </div>
        <div className="budget-summary__stat">
          <div className="budget-summary__stat-value" style={{ color: isOver ? 'var(--danger)' : 'var(--success)' }}>₹{totalSpent.toLocaleString()}</div>
          <div className="budget-summary__stat-label">Total Spent</div>
        </div>
        <div className="budget-summary__stat">
          <div className="budget-summary__stat-value">₹{avgCost.toLocaleString()}</div>
          <div className="budget-summary__stat-label">Avg Trip Cost</div>
        </div>
      </div>
      {trips.length > 0 && (
        <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } }, scales: { y: { ticks: { callback: v => `₹${v / 1000}k` } } } }} height={120} />
      )}
    </div>
  )
}
