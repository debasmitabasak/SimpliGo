import { useState, useEffect, useCallback } from 'react'
import { Receipt } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTrip } from '../context/TripContext'
import { supabase } from '../lib/supabase'
import { destinations } from '../data/destinations'
import PageWrapper from '../components/layout/PageWrapper'
import ExpenseForm from '../components/expense/ExpenseForm'
import ExpenseList from '../components/expense/ExpenseList'
import ExpenseChart from '../components/expense/ExpenseChart'
import BudgetVsActual from '../components/expense/BudgetVsActual'
import '../styles/expense.css'
import '../styles/explorer.css'

export default function ExpenseTrackerPage() {
  const { user } = useAuth()
  const { trips, fetchUserTrips } = useTrip()
  const [selectedTrip, setSelectedTrip] = useState('')
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user?.id && trips.length === 0) fetchUserTrips(user.id)
  }, [user?.id, trips.length, fetchUserTrips])

  const fetchExpenses = useCallback(async () => {
    if (!selectedTrip) return
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .eq('trip_id', selectedTrip)
        .order('expense_date', { ascending: false })
      if (error) throw error
      setExpenses(data || [])
    } catch {
      setExpenses([])
    }
    setLoading(false)
  }, [selectedTrip])

  useEffect(() => { fetchExpenses() }, [fetchExpenses])

  const handleDelete = async (expenseId) => {
    try {
      await supabase.from('expenses').delete().eq('id', expenseId)
    } catch { /* fallback: local delete */ }
    setExpenses(prev => prev.filter(e => e.id !== expenseId))
  }

  const handleExpenseAdded = (localExpense) => {
    if (localExpense) {
      setExpenses(prev => [localExpense, ...prev])
    } else {
      fetchExpenses()
    }
  }

  const trip = trips.find(t => t.id === selectedTrip)
  const dest = trip ? destinations.find(d => d.id === trip.destination) : null

  return (
    <PageWrapper title="Expense Tracker">
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
          <Receipt size={24} /> Expense Tracker
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
          Track your spending and stay on budget
        </p>
      </div>

      {/* Trip Selector */}
      <div style={{ maxWidth: 500, margin: '0 auto var(--space-6)' }}>
        <div className="input-group">
          <label>Select a Trip</label>
          <select className="input" value={selectedTrip} onChange={e => setSelectedTrip(e.target.value)}>
            <option value="">Select a trip to track expenses</option>
            {trips.map(t => {
              const d = destinations.find(dd => dd.id === t.destination)
              return <option key={t.id} value={t.id}>{d?.name || t.destination} — {t.start_date}</option>
            })}
          </select>
        </div>
      </div>

      {selectedTrip && (
        <>
          <ExpenseForm tripId={selectedTrip} userId={user?.id} onExpenseAdded={handleExpenseAdded} />

          {expenses.length > 0 && <ExpenseChart expenses={expenses} />}

          {expenses.length > 0 && (
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <h2 style={{ marginBottom: 'var(--space-4)' }}>📊 Budget vs Actual</h2>
              <BudgetVsActual
                plannedBudget={trip?.estimated_budget || 25000}
                expenses={expenses}
                daysRemaining={3}
              />
            </div>
          )}

          <h2 style={{ marginBottom: 'var(--space-4)' }}>📝 All Expenses</h2>
          <ExpenseList expenses={expenses} onDelete={handleDelete} />
        </>
      )}

      {!selectedTrip && trips.length === 0 && (
        <div className="expense-empty">
          <div className="expense-empty__icon">✈️</div>
          <p>No trips found. Plan a trip first to start tracking expenses!</p>
        </div>
      )}
    </PageWrapper>
  )
}
