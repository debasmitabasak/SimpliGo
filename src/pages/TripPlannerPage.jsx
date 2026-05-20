import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTrip } from '../context/TripContext'
import { calculateTotalBudget } from '../utils/budgetCalculator'
import PageWrapper from '../components/layout/PageWrapper'
import TripForm from '../components/planner/TripForm'
import '../styles/planner.css'

export default function TripPlannerPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { createTrip, setFormData } = useTrip()

  useEffect(() => {
    document.title = 'Plan Your Trip — SimpliGo'
  }, [])

  const handleSubmit = async (formData) => {
    setFormData(formData)

    // Calculate budget
    const budget = calculateTotalBudget({
      sourceId: formData.source.toLowerCase(),
      destinationId: formData.destination,
      days: formData.days,
      travelers: formData.travelers,
      budgetTier: formData.budgetTier
    })

    // Create trip in Supabase
    const tripData = {
      user_id: user?.id,
      source: formData.source,
      destination: formData.destination,
      start_date: formData.startDate,
      end_date: formData.endDate,
      travelers: formData.travelers,
      budget_tier: formData.budgetTier,
      travel_type: formData.travelType,
      interests: formData.interests,
      estimated_budget: budget?.total || 0,
      status: 'planned'
    }

    const trip = await createTrip(tripData)
    navigate(`/trip/${trip.id}`, {
      state: { formData, budget }
    })
  }

  return (
    <PageWrapper title="Plan Your Trip">
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
          <MapPin size={24} /> Plan Your Trip
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
          Tell us about your dream trip and we'll do the rest
        </p>
      </div>
      <TripForm onSubmit={handleSubmit} />
    </PageWrapper>
  )
}
