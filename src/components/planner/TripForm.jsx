import { useState } from 'react'
import { destinations, sourceCities } from '../../data/destinations'
import { getDaysBetween } from '../../utils/dateUtils'
import Button from '../common/Button'
import { Check, MapPin, Calendar, Wallet, Sparkles, ArrowRight, ArrowLeft, User, Users, UserPlus, Heart } from 'lucide-react'

const steps = ['Where', 'When', 'Style', 'Interests']

const budgetOptions = [
  { id: 'budget', title: 'Budget', symbol: '₹', range: '₹800-1,500/day', desc: 'Basic stays, local food' },
  { id: 'standard', title: 'Standard', symbol: '₹₹', range: '₹2,000-4,000/day', desc: 'Comfortable stays, dining out' },
  { id: 'premium', title: 'Premium', symbol: '₹₹₹', range: '₹5,000-10,000/day', desc: 'Luxury stays, fine dining' }
]

const travelTypes = [
  { id: 'solo', title: 'Solo', icon: User },
  { id: 'family', title: 'Family', icon: Users },
  { id: 'friends', title: 'Friends', icon: UserPlus },
  { id: 'couple', title: 'Couple', icon: Heart }
]

const interests = [
  { id: 'food', label: 'Food', emoji: '🍽️' },
  { id: 'adventure', label: 'Adventure', emoji: '🏔️' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️' },
  { id: 'nature', label: 'Nature', emoji: '🌿' },
  { id: 'historical', label: 'Historical', emoji: '🏛️' },
  { id: 'relaxation', label: 'Relaxation', emoji: '🧘' }
]

const today = new Date().toISOString().split('T')[0]

export default function TripForm({ onSubmit }) {
  const [step, setStep] = useState(0)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    source: '',
    destination: '',
    startDate: '',
    endDate: '',
    travelers: 2,
    budgetTier: '',
    travelType: '',
    interests: []
  })

  const update = (field, value) => setForm(prev => {
    const next = { ...prev, [field]: value }
    // Auto-clear travel type if it becomes invalid after traveler count changes
    if (field === 'travelers') {
      const v = value
      if (v === 1 && prev.travelType !== 'solo') next.travelType = ''
      if (v > 1 && prev.travelType === 'solo') next.travelType = ''
      if (v > 2 && (prev.travelType === 'solo' || prev.travelType === 'couple')) next.travelType = ''
    }
    return next
  })

  const validate = () => {
    setError('')
    if (step === 0) {
      if (!form.source) return setError('Select a source city'), false
      if (!form.destination) return setError('Select a destination'), false
      if (form.source === form.destination) return setError('Source and destination must differ'), false
    }
    if (step === 1) {
      if (!form.startDate) return setError('Select a start date'), false
      if (!form.endDate) return setError('Select an end date'), false
      if (form.endDate < form.startDate) return setError('End date must be after start date'), false
      if (form.startDate < today) return setError('Start date cannot be in the past'), false
    }
    if (step === 2) {
      if (!form.budgetTier) return setError('Select a budget range'), false
      if (!form.travelType) return setError('Select a travel type'), false
    }
    if (step === 3) {
      if (form.interests.length === 0) return setError('Select at least one interest'), false
    }
    return true
  }

  const next = () => { if (validate()) setStep(s => Math.min(s + 1, 3)) }
  const back = () => { setError(''); setStep(s => Math.max(s - 1, 0)) }

  const handleSubmit = () => {
    if (!validate()) return
    const dest = destinations.find(d => d.id === form.destination)
    const src = sourceCities.find(c => c.name === form.source)
    onSubmit({
      ...form,
      destinationData: dest,
      sourceData: src,
      days: getDaysBetween(form.startDate, form.endDate)
    })
  }

  const toggleInterest = (id) => {
    update('interests', form.interests.includes(id)
      ? form.interests.filter(i => i !== id)
      : [...form.interests, id]
    )
  }

  const days = form.startDate && form.endDate && form.endDate >= form.startDate
    ? getDaysBetween(form.startDate, form.endDate) : 0
  const nights = Math.max(days - 1, 0)

  // Filter travel types based on number of travelers
  const filteredTravelTypes = travelTypes.filter(t => {
    if (form.travelers === 1) return t.id === 'solo'
    if (form.travelers === 2) return true // show all for 2 travelers
    if (form.travelers > 2) return t.id !== 'solo' && t.id !== 'couple'
    return true
  })

  return (
    <div className="trip-form">
      {/* Step Progress */}
      <div className="step-progress">
        {steps.map((label, i) => (
          <div key={label} className="step-progress__item">
            <div className="step-progress__step">
              <div className={`step-progress__circle ${i === step ? 'step-progress__circle--active' : ''} ${i < step ? 'step-progress__circle--completed' : ''}`}>
                {i < step ? <Check size={16} /> : i + 1}
              </div>
              <span className="step-progress__label">{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`step-progress__line ${i < step ? 'step-progress__line--completed' : ''}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="trip-form__step" key={step}>
        {step === 0 && (
          <>
            <h2><MapPin size={20} style={{ display: 'inline', marginRight: 8 }} />Where are you headed?</h2>
            <p>Choose your starting city and dream destination</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <div className="input-group">
                <label>Traveling From</label>
                <select className="input" value={form.source} onChange={e => update('source', e.target.value)}>
                  <option value="">Select city</option>
                  {sourceCities.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label>Destination</label>
                <select className="input" value={form.destination} onChange={e => update('destination', e.target.value)}>
                  <option value="">Select destination</option>
                  {destinations.map(d => <option key={d.id} value={d.id}>{d.name}, {d.state}</option>)}
                </select>
              </div>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2><Calendar size={20} style={{ display: 'inline', marginRight: 8 }} />When & Who?</h2>
            <p>Pick your travel dates and group size</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className="input-group">
                <label>Start Date</label>
                <input type="date" className="input" min={today} value={form.startDate} onChange={e => update('startDate', e.target.value)} />
              </div>
              <div className="input-group">
                <label>End Date</label>
                <input type="date" className="input" min={form.startDate || today} value={form.endDate} onChange={e => update('endDate', e.target.value)} />
              </div>
            </div>
            {days > 0 && (
              <div className="trip-days-badge">
                <Calendar size={14} /> {days} day{days > 1 ? 's' : ''}, {nights} night{nights !== 1 ? 's' : ''}
              </div>
            )}
            <div className="input-group" style={{ marginTop: 'var(--space-5)' }}>
              <label>Number of Travelers</label>
              <div className="traveler-counter">
                <button className="traveler-counter__btn" type="button" onClick={() => update('travelers', Math.max(1, form.travelers - 1))}>−</button>
                <span className="traveler-counter__value">{form.travelers}</span>
                <button className="traveler-counter__btn" type="button" onClick={() => update('travelers', Math.min(10, form.travelers + 1))}>+</button>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2><Wallet size={20} style={{ display: 'inline', marginRight: 8 }} />Travel Style</h2>
            <p>Select your budget and travel type</p>
            <div className="input-group">
              <label>Budget Range</label>
              <div className="radio-cards radio-cards--3">
                {budgetOptions.map(opt => (
                  <div key={opt.id} className={`radio-card ${form.budgetTier === opt.id ? 'radio-card--selected' : ''}`} onClick={() => update('budgetTier', opt.id)}>
                    <div className="radio-card__icon">{opt.symbol}</div>
                    <div className="radio-card__title">{opt.title}</div>
                    <div className="radio-card__price">{opt.range}</div>
                    <div className="radio-card__subtitle">{opt.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="input-group" style={{ marginTop: 'var(--space-6)' }}>
              <label>Travel Type</label>
              <div className={`radio-cards radio-cards--${filteredTravelTypes.length}`}>
                {filteredTravelTypes.map(t => (
                  <div key={t.id} className={`radio-card ${form.travelType === t.id ? 'radio-card--selected' : ''}`} onClick={() => update('travelType', t.id)}>
                    <div className="radio-card__icon"><t.icon size={24} /></div>
                    <div className="radio-card__title">{t.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2><Sparkles size={20} style={{ display: 'inline', marginRight: 8 }} />Your Interests</h2>
            <p>What do you enjoy most while traveling?</p>
            <div className="interest-chips">
              {interests.map(i => (
                <button key={i.id} type="button" className={`interest-chip ${form.interests.includes(i.id) ? 'interest-chip--selected' : ''}`} onClick={() => toggleInterest(i.id)}>
                  <span>{i.emoji}</span> {i.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Error */}
      {error && <div className="auth-error" style={{ marginTop: 'var(--space-4)' }}><span>⚠️</span> {error}</div>}

      {/* Navigation */}
      <div className="trip-form__nav">
        {step > 0 ? (
          <Button variant="ghost" icon={ArrowLeft} onClick={back}>Back</Button>
        ) : <div />}
        {step < 3 ? (
          <Button variant="primary" icon={ArrowRight} iconPosition="right" onClick={next}>Next</Button>
        ) : (
          <Button variant="accent" size="lg" icon={Sparkles} iconPosition="right" onClick={handleSubmit}>
            Generate My Trip ✨
          </Button>
        )}
      </div>
    </div>
  )
}
