import { useEffect } from 'react'

export function useSEO({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} — SimpliGo` : 'SimpliGo — Smart AI Travel Planner'

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description || 'Plan your perfect trip across India with smart suggestions, real-time weather, budget tracking, and personalized itineraries.'
  }, [title, description])
}
