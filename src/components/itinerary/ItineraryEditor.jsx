import { useState } from 'react'
import { Plus } from 'lucide-react'
import Modal from '../common/Modal'
import Button from '../common/Button'

const categories = [
  { id: 'attraction', label: 'Attraction' }, { id: 'food', label: 'Food' },
  { id: 'shopping', label: 'Shopping' }, { id: 'transport', label: 'Transport' },
  { id: 'hotel', label: 'Hotel' }, { id: 'rest', label: 'Rest' }, { id: 'other', label: 'Other' }
]

export default function ItineraryEditor({ onAdd, totalDays = 1 }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', time: '10:00', type: 'attraction', cost: 0, description: '', day: 1 })

  const handleSubmit = () => {
    if (!form.name.trim()) return
    const [h, m] = form.time.split(':').map(Number)
    const ampm = h >= 12 ? 'PM' : 'AM'
    const hour12 = h > 12 ? h - 12 : h === 0 ? 12 : h
    const timeStr = `${hour12}:${m.toString().padStart(2, '0')} ${ampm}`

    onAdd?.({
      id: `custom_${Date.now()}`,
      time: timeStr,
      endTime: timeStr,
      name: form.name,
      type: form.type,
      description: form.description,
      cost: Number(form.cost) || 0,
      icon: 'plus',
      placeId: null,
      day: Number(form.day)
    })
    setForm({ name: '', time: '10:00', type: 'attraction', cost: 0, description: '', day: 1 })
    setOpen(false)
  }

  return (
    <>
      <Button variant="outline" icon={Plus} onClick={() => setOpen(true)}>Add Activity</Button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Add Activity">
        <div className="itin-editor-form">
          <div className="input-group">
            <label>Activity Name *</label>
            <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Visit Baga Beach" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div className="input-group">
              <label>Time</label>
              <input type="time" className="input" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
            </div>
            <div className="input-group">
              <label>Day</label>
              <select className="input" value={form.day} onChange={e => setForm({ ...form, day: e.target.value })}>
                {[...Array(totalDays)].map((_, i) => <option key={i + 1} value={i + 1}>Day {i + 1}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div className="input-group">
              <label>Category</label>
              <select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div className="input-group">
              <label>Estimated Cost (₹)</label>
              <input type="number" className="input" min="0" value={form.cost} onChange={e => setForm({ ...form, cost: e.target.value })} />
            </div>
          </div>
          <div className="input-group">
            <label>Notes</label>
            <textarea className="input" rows="2" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Optional details..." />
          </div>
          <Button variant="accent" onClick={handleSubmit}>Add to Itinerary</Button>
        </div>
      </Modal>
    </>
  )
}
