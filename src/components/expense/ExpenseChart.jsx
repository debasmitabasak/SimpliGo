import { useMemo } from 'react'
import { Doughnut, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const catColors = { food: '#F59E0B', transport: '#3B82F6', hotel: '#8B5CF6', shopping: '#EC4899', misc: '#6B7280' }
const catLabels = { food: 'Food', transport: 'Transport', hotel: 'Hotel', shopping: 'Shopping', misc: 'Misc' }

export default function ExpenseChart({ expenses = [] }) {
  const byCategory = useMemo(() => {
    const map = {}
    expenses.forEach(e => { map[e.category] = (map[e.category] || 0) + e.amount })
    return map
  }, [expenses])

  const total = Object.values(byCategory).reduce((s, v) => s + v, 0)

  const doughnutData = {
    labels: Object.keys(byCategory).map(k => catLabels[k] || k),
    datasets: [{ data: Object.values(byCategory), backgroundColor: Object.keys(byCategory).map(k => catColors[k] || '#6B7280'), borderWidth: 0, hoverOffset: 8 }]
  }

  // Daily spending bar chart
  const byDate = useMemo(() => {
    const map = {}
    expenses.forEach(e => {
      if (!map[e.expense_date]) map[e.expense_date] = {}
      map[e.expense_date][e.category] = (map[e.expense_date][e.category] || 0) + e.amount
    })
    return map
  }, [expenses])

  const dates = Object.keys(byDate).sort()
  const cats = [...new Set(expenses.map(e => e.category))]

  const barData = {
    labels: dates.map(d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })),
    datasets: cats.map(cat => ({
      label: catLabels[cat] || cat,
      data: dates.map(d => byDate[d][cat] || 0),
      backgroundColor: catColors[cat] || '#6B7280',
      borderRadius: 4
    }))
  }

  if (!expenses.length) return null

  return (
    <div className="expense-charts">
      <div className="expense-chart-card">
        <h3>Expenses by Category</h3>
        <div style={{ maxWidth: 250, margin: '0 auto', position: 'relative' }}>
          <Doughnut data={doughnutData} options={{ cutout: '60%', plugins: { legend: { position: 'bottom' } } }} />
          <div style={{ position: 'absolute', top: '45%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>Total</div>
            <div style={{ fontSize: 'var(--fs-lg)', fontWeight: 'var(--fw-bold)' }}>₹{total.toLocaleString()}</div>
          </div>
        </div>
      </div>
      <div className="expense-chart-card">
        <h3>Daily Spending</h3>
        <Bar data={barData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } }, scales: { x: { stacked: true }, y: { stacked: true, ticks: { callback: v => `₹${v}` } } } }} />
      </div>
    </div>
  )
}
