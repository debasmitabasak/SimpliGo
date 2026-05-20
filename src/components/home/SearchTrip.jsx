import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { destinations, sourceCities } from '../../data/destinations'
import Button from '../common/Button'
import { Search } from 'lucide-react'

export default function SearchTrip() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    from: '',
    to: '',
    startDate: '',
    endDate: '',
    travelers: 2
  })

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (form.from) params.set('from', form.from)
    if (form.to) params.set('to', form.to)
    if (form.startDate) params.set('start', form.startDate)
    if (form.endDate) params.set('end', form.endDate)
    params.set('travelers', form.travelers)
    navigate(`/plan?${params.toString()}`)
  }

  return (
    <section className="search-trip">
      <div className="search-trip__card card card--glass">
        <form className="search-trip__form" onSubmit={handleSubmit}>
          <div className="search-trip__group">
            <label className="search-trip__label">From</label>
            <select
              className="input"
              value={form.from}
              onChange={e => handleChange('from', e.target.value)}
            >
              <option value="">Select City</option>
              {sourceCities.map(city => (
                <option key={city.name} value={city.name}>{city.name}</option>
              ))}
            </select>
          </div>

          <div className="search-trip__group">
            <label className="search-trip__label">To</label>
            <select
              className="input"
              value={form.to}
              onChange={e => handleChange('to', e.target.value)}
            >
              <option value="">Select Destination</option>
              {destinations.map(dest => (
                <option key={dest.id} value={dest.id}>{dest.name}</option>
              ))}
            </select>
          </div>

          <div className="search-trip__group">
            <label className="search-trip__label">Start Date</label>
            <input
              type="date"
              className="input"
              value={form.startDate}
              onChange={e => handleChange('startDate', e.target.value)}
            />
          </div>

          <div className="search-trip__group">
            <label className="search-trip__label">End Date</label>
            <input
              type="date"
              className="input"
              value={form.endDate}
              onChange={e => handleChange('endDate', e.target.value)}
            />
          </div>

          <div className="search-trip__group">
            <label className="search-trip__label">Travelers</label>
            <div className="search-trip__travelers">
              <button
                type="button"
                className="search-trip__travelers-btn"
                onClick={() => handleChange('travelers', Math.max(1, form.travelers - 1))}
              >
                −
              </button>
              <span className="search-trip__travelers-count">{form.travelers}</span>
              <button
                type="button"
                className="search-trip__travelers-btn"
                onClick={() => handleChange('travelers', Math.min(10, form.travelers + 1))}
              >
                +
              </button>
            </div>
          </div>

          <div className="search-trip__group" style={{ justifyContent: 'flex-end' }}>
            <Button variant="accent" type="submit" icon={Search}>
              Plan My Trip
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}
