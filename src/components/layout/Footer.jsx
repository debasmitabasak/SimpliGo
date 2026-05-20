import { Link } from 'react-router-dom'
import { Globe, MessageCircle, Users, PlayCircle, Mail, Phone, Send } from 'lucide-react'
import '../../styles/layout.css'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/plan', label: 'Plan a Trip' },
  { to: '/explore/goa', label: 'Explore Destinations' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/budget', label: 'Budget Calculator' },
]

const destinations = [
  { id: 'goa', name: 'Goa' },
  { id: 'jaipur', name: 'Jaipur' },
  { id: 'manali', name: 'Manali' },
  { id: 'kerala', name: 'Kerala' },
  { id: 'varanasi', name: 'Varanasi' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        {/* Column 1 — Brand */}
        <div className="footer__column">
          <div className="footer__brand-name">SimpliGo</div>
          <p className="footer__tagline">Your smart travel companion. Plan trips, explore destinations, and manage budgets — all in one place.</p>
          <div className="footer__social">
            <a href="#" className="footer__social-icon" aria-label="Website"><Globe size={18} /></a>
            <a href="#" className="footer__social-icon" aria-label="Community"><MessageCircle size={18} /></a>
            <a href="#" className="footer__social-icon" aria-label="Team"><Users size={18} /></a>
            <a href="#" className="footer__social-icon" aria-label="YouTube"><PlayCircle size={18} /></a>
          </div>
        </div>

        {/* Column 2 — Quick Links */}
        <div className="footer__column">
          <h4 className="footer__heading">Quick Links</h4>
          <div className="footer__links">
            {quickLinks.map(link => (
              <Link key={link.to} to={link.to} className="footer__link">{link.label}</Link>
            ))}
          </div>
        </div>

        {/* Column 3 — Top Destinations */}
        <div className="footer__column">
          <h4 className="footer__heading">Top Destinations</h4>
          <div className="footer__links">
            {destinations.map(dest => (
              <Link key={dest.id} to={`/explore/${dest.id}`} className="footer__link">{dest.name}</Link>
            ))}
          </div>
        </div>

        {/* Column 4 — Contact */}
        <div className="footer__column">
          <h4 className="footer__heading">Contact</h4>
          <div className="footer__contact-item">
            <Mail size={16} />
            <span>hello@simpligo.in</span>
          </div>
          <div className="footer__contact-item">
            <Phone size={16} />
            <span>+91 98765 43210</span>
          </div>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-4)' }}>
            Subscribe to our newsletter
          </p>
          <div className="footer__newsletter">
            <input
              type="email"
              placeholder="Your email"
              className="footer__newsletter-input"
              aria-label="Newsletter email"
            />
            <button className="btn btn--primary btn--sm" aria-label="Subscribe">
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2026 SimpliGo. All rights reserved.</p>
      </div>
    </footer>
  )
}
