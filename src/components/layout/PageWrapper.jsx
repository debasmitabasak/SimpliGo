import { useEffect, useRef } from 'react'
import { useSEO } from '../../hooks/useSEO'
import '../../styles/layout.css'

export default function PageWrapper({ children, title, description, className = '' }) {
  const wrapperRef = useRef(null)

  useSEO({ title, description })

  useEffect(() => {
    window.scrollTo(0, 0)
    const el = wrapperRef.current
    if (el) {
      el.style.opacity = '0'
      el.style.transition = 'opacity 0.3s ease'
      requestAnimationFrame(() => { el.style.opacity = '1' })
    }
  }, [])

  return (
    <div ref={wrapperRef} className={`page-wrapper ${className}`}>
      <div className="container">
        {children}
      </div>
    </div>
  )
}
