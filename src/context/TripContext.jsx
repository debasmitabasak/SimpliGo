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

  const saveTrip = useCallback(async (tripData) => {
    setLoading(true)
    try {
      // Check if trip already exists (for local/temp trips)
      if (tripData.id && !String(tripData.id).startsWith('local-')) {
        // Trip already in DB, just update is_saved flag
        const { data, error } = await supabase
          .from('trips')
          .update({ is_saved: true })
          .eq('id', tripData.id)
          .select()
          .single()
        if (error) throw error
        setTrips(prev => prev.map(t => t.id === tripData.id ? data : t))
        if (activeTrip?.id === tripData.id) setActiveTrip(data)
        return data
      } else {
        // New trip - insert into database
        const insertData = {
          user_id: tripData.user_id,
          destination: tripData.destination,
          source: tripData.source,
          start_date: tripData.startDate || tripData.start_date,
          end_date: tripData.endDate || tripData.end_date,
          travelers: tripData.travelers,
          travel_type: tripData.travelType || tripData.travel_type,
          budget_tier: tripData.budgetTier || tripData.budget_tier,
          interests: tripData.interests,
          estimated_budget: tripData.estimated_budget || 0,
          is_saved: true,
          status: 'planned'
        }
        const { data, error } = await supabase
          .from('trips')
          .insert(insertData)
          .select()
          .single()
        if (error) throw error
        setTrips(prev => [data, ...prev])
        setActiveTrip(data)
        return data
      }
    } catch (err) {
      console.error('Failed to save trip:', err)
      return null
    } finally {
      setLoading(false)
    }
  }, [activeTrip])

  const toggleFavorite = useCallback(async (userId, destinationId) => {
    try {
      // Check if already favorited
      const { data: existing } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', userId)
        .eq('destination_id', destinationId)
        .single()

      if (existing) {
        // Remove favorite
        await supabase.from('favorites').delete().eq('id', existing.id)
        return false
      } else {
        // Add favorite
        await supabase.from('favorites').insert({ user_id: userId, destination_id: destinationId })
        return true
      }
    } catch (err) {
      // If single() throws because no row found, that's fine - add the favorite
      if (err?.code === 'PGRST116') {
        await supabase.from('favorites').insert({ user_id: userId, destination_id: destinationId })
        return true
      }
      console.error('Failed to toggle favorite:', err)
      return null
    }
  }, [])

  return (
    <TripContext.Provider value={{
      trips, activeTrip, formData, loading,
      fetchUserTrips, createTrip, updateTrip, deleteTrip, saveTrip, toggleFavorite,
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
