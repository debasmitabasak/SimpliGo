import { useEffect, useRef } from 'react'
import HeroSection from '../components/home/HeroSection'
import SearchTrip from '../components/home/SearchTrip'
import PopularDestinations from '../components/home/PopularDestinations'
import TravelCategories from '../components/home/TravelCategories'
import InspirationCards from '../components/home/InspirationCards'
import WeatherHighlights from '../components/home/WeatherHighlights'
import Testimonials from '../components/home/Testimonials'
import '../styles/home.css'

function ScrollSection({ children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('home-section--visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="home-section">
      {children}
    </div>
  )
}

export default function HomePage() {
  useEffect(() => {
    document.title = 'SimpliGo — Smart AI Travel Planner'
  }, [])

  return (
    <>
      <HeroSection />

      <ScrollSection>
        <SearchTrip />
      </ScrollSection>

      <ScrollSection>
        <PopularDestinations />
      </ScrollSection>

      <ScrollSection>
        <TravelCategories />
      </ScrollSection>

      <ScrollSection>
        <InspirationCards />
      </ScrollSection>

      <ScrollSection>
        <WeatherHighlights />
      </ScrollSection>

      <ScrollSection>
        <Testimonials />
      </ScrollSection>
    </>
  )
}
