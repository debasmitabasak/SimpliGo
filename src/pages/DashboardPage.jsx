import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Receipt, Compass, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTrip } from '../context/TripContext'
import { supabase } from '../lib/supabase'
import PageWrapper from '../components/layout/PageWrapper'
import UpcomingTrips from '../components/dashboard/UpcomingTrips'
import BudgetSummary from '../components/dashboard/BudgetSummary'
import SavedPlaces from '../components/dashboard/SavedPlaces'
import ExpenseOverview from '../components/dashboard/ExpenseOverview'
import TravelReminders from '../components/dashboard/TravelReminders'
import Button from '../components/common/Button'
import '../styles/dashboard.css'
import ComingSoon from '../components/common/ComingSoon'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { trips, fetchUserTrips, deleteTrip } = useTrip()
  const [expenses, setExpenses] = useState([])
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    if (user?.id) {
      fetchUserTrips(user.id)
      fetchExpenses()
      fetchFavorites()
    }
  }, [user?.id])

  const fetchExpenses = async () => {
    try {
      const { data } = await supabase.from('expenses').select('*').eq('user_id', user.id).order('expense_date', { ascending: false })
      setExpenses(data || [])
    } catch { setExpenses([]) }
  }

  const fetchFavorites = async () => {
    try {
      const { data } = await supabase.from('favorites').select('*').eq('user_id', user.id)
      setFavorites(data || [])
    } catch { setFavorites([]) }
  }

  const handleRemoveFavorite = async (favId) => {
    try { await supabase.from('favorites').delete().eq('id', favId) } catch {}
    setFavorites(prev => prev.filter(f => f.id !== favId))
  }

  const handleDeleteTrip = async (tripId) => {
    if (window.confirm('Delete this trip? This cannot be undone.')) {
      await deleteTrip(tripId)
    }
  }

  const upcomingTrips = trips.filter(t => {
    const days = Math.ceil((new Date(t.start_date) - new Date()) / (1000 * 60 * 60 * 24))
    return days >= 0 && (t.status === 'planned' || t.status === 'upcoming')
  })

  const name = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Traveler'

  return (
    <PageWrapper title="Dashboard">
      {/* Welcome */}
      <div className="dashboard-welcome">
        <h1>Welcome back, <span>{name}</span>! 👋</h1>
        <p>Here's what's happening with your travels</p>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-actions">
        <Button variant="accent" icon={MapPin} onClick={() => navigate('/plan')}>Plan New Trip</Button>
        <Button variant="outline" icon={Receipt} onClick={() => navigate('/expenses')}>Track Expenses</Button>
        <Button variant="outline" icon={Compass} onClick={() => navigate('/')}>Explore Destinations</Button>
      </div>

      {/* Two-Column Layout */}
      <div className="dashboard-grid">
        <div>
          <UpcomingTrips trips={upcomingTrips} onDelete={handleDeleteTrip} />
          <TravelReminders trips={trips} />
        </div>
        <div>
          <BudgetSummary trips={trips} expenses={expenses} />
          <ExpenseOverview recentExpenses={expenses} />
          <SavedPlaces favorites={favorites} onRemove={handleRemoveFavorite} />
          <ComingSoon icon={Sparkles} title="AI Personalized Picks" description="Based on your travel history — personalized destination recommendations" />
        </div>
      </div>
    </PageWrapper>
  )
}
