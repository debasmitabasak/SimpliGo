import { useState } from 'react'
import { Calculator } from 'lucide-react'
import { destinations, sourceCities } from '../data/destinations'
import { calculateTotalBudget } from '../utils/budgetCalculator'
import { useTrip } from '../context/TripContext'
import PageWrapper from '../components/layout/PageWrapper'
import BudgetBreakdown from '../components/planner/BudgetBreakdown'
import Button from '../components/common/Button'
import '../styles/planner.css'

export default function BudgetCalculatorPage() {
  const { activeTrip } = useTrip()

  const [form, setForm] = useState({
    source: activeTrip?.source || '',
    destination: activeTrip?.destination || '',
    days: 4,
    travelers: activeTrip?.travelers || 2,
    budgetTier: activeTrip?.budget_tier || 'standard',
    transportMode: 'train',
    transportTier: 'ac3'
  })
  const [budget, setBudget] = useState(null)

  const handleCalculate = () => {
    const result = calculateTotalBudget({
      sourceId: form.source.toLowerCase(),
      destinationId: form.destination,
      days: Number(form.days),
      travelers: Number(form.travelers),
      budgetTier: form.budgetTier,
      transportMode: form.transportMode,
      transportTier: form.transportTier
    })
    setBudget(result)
  }

  // Calculate savings tips
  const savingsTips = budget ? (() => {
    const budgetCalc = calculateTotalBudget({ ...form, budgetTier: 'budget', sourceId: form.source.toLowerCase(), destinationId: form.destination, days: Number(form.days), travelers: Number(form.travelers) })
    const standardCalc = calculateTotalBudget({ ...form, budgetTier: 'standard', sourceId: form.source.toLowerCase(), destinationId: form.destination, days: Number(form.days), travelers: Number(form.travelers) })
    const premiumCalc = calculateTotalBudget({ ...form, budgetTier: 'premium', sourceId: form.source.toLowerCase(), destinationId: form.destination, days: Number(form.days), travelers: Number(form.travelers) })
    return { budget: budgetCalc?.total || 0, standard: standardCalc?.total || 0, premium: premiumCalc?.total || 0 }
  })() : null

  return (
    <PageWrapper title="Budget Calculator">
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
          <Calculator size={24} /> Budget Calculator
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
          Estimate your trip costs with precision
        </p>
      </div>

      {/* Input Section */}
      <div style={{ maxWidth: 700, margin: '0 auto var(--space-8)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', background: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          <div className="input-group">
            <label>From</label>
            <select className="input" value={form.source} onChange={e => setForm({ ...form, source: e.target.value })}>
              <option value="">Select city</option>
              {sourceCities.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="input-group">
            <label>Destination</label>
            <select className="input" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })}>
              <option value="">Select destination</option>
              {destinations.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="input-group">
            <label>Days</label>
            <input type="number" className="input" min="1" max="30" value={form.days} onChange={e => setForm({ ...form, days: e.target.value })} />
          </div>
          <div className="input-group">
            <label>Travelers</label>
            <input type="number" className="input" min="1" max="10" value={form.travelers} onChange={e => setForm({ ...form, travelers: e.target.value })} />
          </div>
          <div className="input-group">
            <label>Budget Tier</label>
            <select className="input" value={form.budgetTier} onChange={e => setForm({ ...form, budgetTier: e.target.value })}>
              <option value="budget">₹ Budget</option>
              <option value="standard">₹₹ Standard</option>
              <option value="premium">₹₹₹ Premium</option>
            </select>
          </div>
          <div className="input-group">
            <label>Transport Mode</label>
            <select className="input" value={form.transportMode} onChange={e => setForm({ ...form, transportMode: e.target.value })}>
              <option value="flight">Flight</option>
              <option value="train">Train</option>
              <option value="bus">Bus</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop: 'var(--space-5)', textAlign: 'center' }}>
          <Button variant="accent" size="lg" icon={Calculator} onClick={handleCalculate}>Calculate Budget</Button>
        </div>
      </div>

      {/* Results */}
      {budget && (
        <>
          <BudgetBreakdown budget={budget} />

          {/* Savings Tips */}
          {savingsTips && (
            <div style={{ maxWidth: 700, margin: 'var(--space-8) auto 0', padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)', background: 'var(--bg-secondary)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>💡 Compare Tiers</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)' }}>
                {[
                  { label: 'Budget', total: savingsTips.budget, emoji: '₹' },
                  { label: 'Standard', total: savingsTips.standard, emoji: '₹₹' },
                  { label: 'Premium', total: savingsTips.premium, emoji: '₹₹₹' }
                ].map(tier => (
                  <div key={tier.label} style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--bg-card)', textAlign: 'center', border: form.budgetTier === tier.label.toLowerCase() ? '2px solid var(--primary)' : '1px solid var(--border-light)' }}>
                    <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)' }}>{tier.emoji} {tier.label}</div>
                    <div style={{ fontSize: 'var(--fs-lg)', fontWeight: 'var(--fw-bold)', color: 'var(--primary)', marginTop: 'var(--space-2)' }}>₹{tier.total.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </PageWrapper>
  )
}
