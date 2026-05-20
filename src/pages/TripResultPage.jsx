import { useState, useEffect, useMemo } from 'react'
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom'
import { Map, Route, CreditCard, Compass, ChevronRight, CalendarDays, CloudSun } from 'lucide-react'
import { useTrip } from '../context/TripContext'
import { destinations, sourceCities } from '../data/destinations'
import { calculateTotalBudget } from '../utils/budgetCalculator'
import Tabs from '../components/common/Tabs'
import TripSummary from '../components/planner/TripSummary'
import RouteMap from '../components/planner/RouteMap'
import TransportOptions from '../components/planner/TransportOptions'
import BudgetBreakdown from '../components/planner/BudgetBreakdown'
import Button from '../components/common/Button'
import Loader from '../components/common/Loader'
import PageWrapper from '../components/layout/PageWrapper'
import '../styles/planner.css'
import WeatherForecast from '../components/weather/WeatherForecast'
import SafetyScore from '../components/safety/SafetyScore'
import EmergencyInfo from '../components/safety/EmergencyInfo'
import CrowdIndicator from '../components/crowd/CrowdIndicator'
import BestTimeVisit from '../components/crowd/BestTimeVisit'

export default function TripResultPage() {
  const { tripId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { activeTrip, setActiveTrip } = useTrip()

  const formData = location.state?.formData
  const initialBudget = location.state?.budget

  const [directions, setDirections] = useState(null)
  const [budget, setBudget] = useState(initialBudget)
  const [transportSelection, setTransportSelection] = useState(null)

  // Build trip object from formData or activeTrip
  const trip = useMemo(() => {
    if (formData) {
      const dest = destinations.find(d => d.id === formData.destination)
      const src = sourceCities.find(c => c.name === formData.source)
      return {
        id: tripId,
        ...formData,
        destinationData: dest,
        sourceData: src
      }
    }
    if (activeTrip) {
      const dest = destinations.find(d => d.id === activeTrip.destination)
      const src = sourceCities.find(c => c.name === activeTrip.source)
      return { ...activeTrip, destinationData: dest, sourceData: src }
    }
    return null
  }, [formData, activeTrip, tripId])

  useEffect(() => {
    if (trip?.destinationData) {
      document.title = `Trip to ${trip.destinationData.name} — SimpliGo`
    }
  }, [trip])

  // Recalculate budget when transport changes
  const handleTransportChange = (selection) => {
    setTransportSelection(selection)
    if (trip) {
      const newBudget = calculateTotalBudget({
        sourceId: (trip.source || trip.sourceData?.name || '').toLowerCase(),
        destinationId: trip.destination,
        days: trip.days || 4,
        travelers: trip.travelers || 2,
        budgetTier: trip.budgetTier || trip.budget_tier || 'standard',
        transportMode: selection.mode,
        transportTier: selection.tier
      })
      setBudget(newBudget)
    }
  }

  if (!trip) {
    return (
      <PageWrapper title="Trip Not Found">
        <div style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
            This trip could not be found. It may have been deleted or the link is invalid.
          </p>
          <Button variant="primary" onClick={() => navigate('/plan')}>Plan a New Trip</Button>
        </div>
      </PageWrapper>
    )
  }

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: <Compass size={16} />,
      content: (
        <TripSummary
          trip={trip}
          directions={directions}
          onSave={() => {}}
        />
      )
    },
    {
      id: 'map',
      label: 'Route Map',
      icon: <Route size={16} />,
      content: (
        <RouteMap
          source={trip.sourceData}
          destination={trip.destinationData}
          onDirectionsLoaded={setDirections}
        />
      )
    },
    {
      id: 'transport',
      label: 'Transport',
      icon: <Map size={16} />,
      content: (
        <TransportOptions
          sourceId={(trip.source || trip.sourceData?.name || '').toLowerCase()}
          destinationId={trip.destination}
          travelers={trip.travelers || 2}
          onSelect={handleTransportChange}
        />
      )
    },
    {
      id: 'budget',
      label: 'Budget',
      icon: <CreditCard size={16} />,
      content: <BudgetBreakdown budget={budget} />
    },
    {
      id: 'weather',
      label: 'Weather & Safety',
      icon: <CloudSun size={16} />,
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <WeatherForecast
            lat={trip.destinationData?.coords?.[0]}
            lng={trip.destinationData?.coords?.[1]}
            startDate={trip.startDate || trip.start_date}
            endDate={trip.endDate || trip.end_date}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 'var(--space-6)', alignItems: 'start' }}>
            <SafetyScore destinationId={trip.destination} />
            <CrowdIndicator destinationId={trip.destination} date={trip.startDate || trip.start_date} />
          </div>
          <BestTimeVisit destinationId={trip.destination} />
          <EmergencyInfo destinationId={trip.destination} />
        </div>
      )
    }
  ]

  return (
    <PageWrapper>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/dashboard">Dashboard</Link>
        <ChevronRight size={14} className="breadcrumb__sep" />
        <Link to="/plan">My Trips</Link>
        <ChevronRight size={14} className="breadcrumb__sep" />
        <span>{trip.destinationData?.name}</span>
      </div>

      <Tabs tabs={tabs} defaultIndex={0} />

      {/* Actions */}
      <div className="trip-actions">
        <Button
          variant="accent"
          icon={CalendarDays}
          iconPosition="right"
          onClick={() => navigate(`/trip/${tripId}/itinerary`)}
        >
          Generate Itinerary
        </Button>
        <Button
          variant="outline"
          icon={Compass}
          iconPosition="right"
          onClick={() => navigate(`/explore/${trip.destination}`)}
        >
          Explore {trip.destinationData?.name}
        </Button>
      </div>
    </PageWrapper>
  )
}
