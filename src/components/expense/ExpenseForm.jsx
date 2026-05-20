import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import Button from '../common/Button'
import { Plus } from 'lucide-react'

const categories = [
  { id: 'food', label: '🍽️ Food' },
  { id: 'transport', label: '🚗 Transport' },
  { id: 'hotel', label: '🏨 Hotel' },
  { id: 'shopping', label: '🛍️ Shopping' },
  { id: 'misc', label: '📋 Miscellaneous' }
]

export default function ExpenseForm({ tripId, userId, onExpenseAdded }) {
  const [form, setForm] = useState({ category: 'food', amount: '', date: new Date().toISOString().split('T')[0], description: '' })
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(false)

  const handleSubmit = async () => {
    if (!form.amount || Number(form.amount) <= 0) return
    setSubmitting(true)

    try {
      const { error } = await supabase.from('expenses').insert({
        trip_id: tripId,
        user_id: userId,
        category: form.category,
        amount: Number(form.amount),
        description: form.description || categories.find(c => c.id === form.category)?.label || '',
        expense_date: form.date
      })

      if (error) throw error
      setForm({ category: 'food', amount: '', date: new Date().toISOString().split('T')[0], description: '' })
      setToast(true)
      setTimeout(() => setToast(false), 2500)
      onExpenseAdded?.()
    } catch (err) {
      console.error('Failed to add expense:', err)
      // Fallback: add locally
      onExpenseAdded?.({
        id: `local-${Date.now()}`,
        category: form.category,
        amount: Number(form.amount),
        description: form.description || categories.find(c => c.id === form.category)?.label || '',
        expense_date: form.date
      })
      setForm({ category: 'food', amount: '', date: new Date().toISOString().split('T')[0], description: '' })
    }
    setSubmitting(false)
  }

  return (
    <>
      <div className="expense-form">
        <div className="input-group">
          <label>Category</label>
          <select className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </div>
        <div className="input-group">
          <label>Amount (₹)</label>
          <input type="number" className="input" min="0" placeholder="0" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        </div>
        <div className="input-group">
          <label>Date</label>
          <input type="date" className="input" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
        </div>
        <div className="input-group">
          <label>Description</label>
          <input className="input" placeholder="e.g. Lunch at beach cafe" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        </div>
        <Button variant="accent" icon={Plus} onClick={handleSubmit} disabled={submitting}>Add</Button>
      </div>
      {toast && <div className="expense-toast">✅ Expense added!</div>}
    </>
  )
}
