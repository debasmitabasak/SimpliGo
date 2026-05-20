import { createContext, useContext, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'

const TripContext = createContext()

export function TripProvider({ children }) {
  const [trips, setTrips] = useState([])
  const [activeTrip, setActiveTrip] = useState(null)
  const [formData, setFormData] = useState({})
  const [loading, setLoading] = useState(false)

  const fetchUserTrips = useCallback(async (userId) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('trips')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      if (error) throw error
      setTrips(data || [])
    } catch (err) {
      console.error('Failed to fetch trips:', err)
    }
    setLoading(false)
  }, [])

  const createTrip = useCallback(async (tripData) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('trips')
        .insert(tripData)
        .select()
        .single()
      if (error) throw error
      setTrips(prev => [data, ...prev])
      setActiveTrip(data)
      return data
    } catch (err) {
      console.error('Failed to create trip:', err)
      // Fallback: return trip data with a temporary ID for offline use
      const fallbackTrip = { ...tripData, id: `local-${Date.now()}`, created_at: new Date().toISOString() }
      setActiveTrip(fallbackTrip)
      return fallbackTrip
    } finally {
      setLoading(false)
    }
  }, [])

  const updateTrip = useCallback(async (tripId, updates) => {
    try {
      const { data, error } = await supabase
        .from('trips')
        .update(updates)
        .eq('id', tripId)
        .select()
        .single()
      if (error) throw error
      setTrips(prev => prev.map(t => t.id === tripId ? data : t))
      if (activeTrip?.id === tripId) setActiveTrip(data)
      return data
    } catch (err) {
      console.error('Failed to update trip:', err)
    }
  }, [activeTrip])

  const deleteTrip = useCallback(async (tripId) => {
    try {
      const { error } = await supabase
        .from('trips')
        .delete()
        .eq('id', tripId)
      if (error) throw error
      setTrips(prev => prev.filter(t => t.id !== tripId))
      if (activeTrip?.id === tripId) setActiveTrip(null)
    } catch (err) {
      console.error('Failed to delete trip:', err)
    }
  }, [activeTrip])

  return (
    <TripContext.Provider value={{
      trips, activeTrip, formData, loading,
      fetchUserTrips, createTrip, updateTrip, deleteTrip,
      setActiveTrip, setFormData
    }}>
      {children}
    </TripContext.Provider>
  )
}

export function useTrip() {
  const context = useContext(TripContext)
  if (!context) throw new Error('useTrip must be used within TripProvider')
  return context
}
