import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Pencil, Check, X, LogOut, Map, Heart, Wallet } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTrip } from '../context/TripContext'
import { supabase } from '../lib/supabase'
import PageWrapper from '../components/layout/PageWrapper'
import Button from '../components/common/Button'
import '../styles/auth.css'

const preferenceOptions = ['Adventure', 'Nature', 'Food', 'History', 'Shopping', 'Relaxation']

export default function ProfilePage() {
  const { user, updateProfile, signOut } = useAuth()
  const { trips, fetchUserTrips } = useTrip()
  const navigate = useNavigate()

  const [editingName, setEditingName] = useState(false)
  const [nameValue, setNameValue] = useState(user?.full_name || '')
  const [preferences, setPreferences] = useState(user?.travel_preferences || [])
  const [prefsChanged, setPrefsChanged] = useState(false)
  const [saving, setSaving] = useState(false)
  const [totalSpent, setTotalSpent] = useState(0)
  const [savedCount, setSavedCount] = useState(0)

  useEffect(() => {
    if (user) {
      setNameValue(user.full_name || '')
      setPreferences(user.travel_preferences || [])
    }
  }, [user])

  useEffect(() => {
    if (user?.id) {
      fetchUserTrips(user.id)
      fetchStats()
    }
  }, [user?.id])

  const fetchStats = async () => {
    try {
      // Fetch total expenses
      const { data: expenses } = await supabase
        .from('expenses')
        .select('amount')
        .eq('user_id', user.id)
      const spent = expenses?.reduce((sum, e) => sum + (e.amount || 0), 0) || 0
      setTotalSpent(spent)

      // Fetch favorites count
      const { data: favs } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', user.id)
      const favCount = favs?.length || 0
      setSavedCount(favCount)
    } catch (err) {
      console.error('Failed to fetch stats:', err)
    }
  }

  // Re-calculate saved count when trips change
  useEffect(() => {
    if (trips.length > 0 && user?.id) {
      const savedFromTrips = new Set(trips.filter(t => t.is_saved).map(t => t.destination))
      setSavedCount(prev => Math.max(savedFromTrips.size, prev))
    }
  }, [trips])

  const getInitials = () => {
    if (!user?.full_name) return '?'
    const parts = user.full_name.split(' ')
    return parts.length >= 2
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : parts[0][0].toUpperCase()
  }

  const handleSaveName = async () => {
    if (!nameValue.trim()) return
    setSaving(true)
    try {
      await updateProfile({ full_name: nameValue.trim() })
      setEditingName(false)
    } catch (err) {
      console.error('Failed to update name:', err)
    }
    setSaving(false)
  }

  const togglePreference = (pref) => {
    setPreferences(prev => {
      const updated = prev.includes(pref) ? prev.filter(p => p !== pref) : [...prev, pref]
      setPrefsChanged(true)
      return updated
    })
  }

  const handleSavePrefs = async () => {
    setSaving(true)
    try {
      await updateProfile({ travel_preferences: preferences })
      setPrefsChanged(false)
    } catch (err) {
      console.error('Failed to save preferences:', err)
    }
    setSaving(false)
  }

  const handleLogout = async () => {
    await signOut()
    navigate('/')
  }

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })
    : 'Recently'

  return (
    <PageWrapper title="My Profile">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">{getInitials()}</div>
        <div className="profile-info">
          <h1>
            {editingName ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <input
                  type="text"
                  className="input"
                  value={nameValue}
                  onChange={e => setNameValue(e.target.value)}
                  style={{ fontSize: 'var(--fs-lg)', maxWidth: 250 }}
                  autoFocus
                />
                <button className="profile-edit-btn" onClick={handleSaveName} disabled={saving}>
                  <Check size={16} />
                </button>
                <button className="profile-edit-btn" onClick={() => { setEditingName(false); setNameValue(user?.full_name || '') }}>
                  <X size={16} />
                </button>
              </span>
            ) : (
              <>
                {user?.full_name || 'User'}
                <button className="profile-edit-btn" onClick={() => setEditingName(true)}>
                  <Pencil size={14} />
                </button>
              </>
            )}
          </h1>
          <p className="profile-email">{user?.email}</p>
          <p className="profile-since">Member since {memberSince}</p>
        </div>
      </div>

      {/* Travel Preferences */}
      <div className="profile-section">
        <h3>Travel Preferences</h3>
        <div className="auth-chips">
          {preferenceOptions.map(pref => (
            <button
              key={pref}
              type="button"
              className={`chip ${preferences.includes(pref) ? 'chip--selected' : ''}`}
              onClick={() => togglePreference(pref)}
            >
              {pref}
            </button>
          ))}
        </div>
        {prefsChanged && (
          <div style={{ marginTop: 'var(--space-3)' }}>
            <Button variant="primary" size="sm" loading={saving} onClick={handleSavePrefs}>
              Save Preferences
            </Button>
          </div>
        )}
      </div>

      {/* Trip Statistics */}
      <div className="profile-section">
        <h3>Trip Statistics</h3>
        <div className="profile-stats">
          <div className="profile-stat-card">
            <Map size={24} style={{ color: 'var(--primary)', margin: '0 auto var(--space-2)' }} />
            <div className="stat-value">{trips.length}</div>
            <div className="stat-label">Total Trips</div>
          </div>
          <div className="profile-stat-card">
            <Heart size={24} style={{ color: 'var(--danger)', margin: '0 auto var(--space-2)' }} />
            <div className="stat-value">{savedCount}</div>
            <div className="stat-label">Saved Destinations</div>
          </div>
          <div className="profile-stat-card">
            <Wallet size={24} style={{ color: 'var(--success)', margin: '0 auto var(--space-2)' }} />
            <div className="stat-value">₹{totalSpent.toLocaleString()}</div>
            <div className="stat-label">Total Spent</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="profile-actions">
        <Button variant="danger" icon={LogOut} onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </PageWrapper>
  )
}
