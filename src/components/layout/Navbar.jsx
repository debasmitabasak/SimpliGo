import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { Menu, X, Sun, Moon, Compass, Map, LayoutDashboard, Home, User, LogOut, Heart, Search } from 'lucide-react'
import { destinations } from '../../data/destinations'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import '../../styles/layout.css'

const navLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/plan', label: 'Plan Trip', icon: Map },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const searchRef = useRef(null)

  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const getInitials = () => {
    if (!user?.full_name) return '?'
    const parts = user.full_name.split(' ')
    return parts.length >= 2
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : parts[0][0].toUpperCase()
  }

  const handleLogout = async () => {
    setDropdownOpen(false)
    await signOut()
    navigate('/')
  }

  // Global Search
  const handleSearch = (query) => {
    setSearchQuery(query)
    if (!query.trim()) { setSearchResults([]); return }
    const q = query.toLowerCase()
    const results = []
    destinations.filter(d => d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q) || d.tags?.some(t => t.includes(q)))
      .slice(0, 6)
      .forEach(d => results.push({ type: 'destination', label: d.name, sublabel: d.state, link: `/explore/${d.id}` }))
    setSearchResults(results)
  }

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') { setSearchOpen(false); setSearchQuery(''); setSearchResults([]) } }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])


  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">SimpliGo</Link>

        <ul className="navbar__links">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          {/* Search */}
          <div className="nav-search" ref={searchRef}>
            <div className="nav-search__bar">
              <Search size={16} className="nav-search__icon" />
              <input
                className="nav-search__input"
                value={searchQuery}
                onChange={e => handleSearch(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                placeholder="Search destinations..."
              />
              {searchQuery && (
                <button
                  className="nav-search__clear"
                  onClick={() => { setSearchQuery(''); setSearchResults([]) }}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            {searchOpen && searchResults.length > 0 && (
              <div className="nav-search__results">
                <div className="nav-search__group">Destinations</div>
                {searchResults.map((r, i) => (
                  <div key={i} className="nav-search__item" onClick={() => { navigate(r.link); setSearchOpen(false); setSearchQuery(''); setSearchResults([]) }}>
                    <Compass size={16} />
                    <div>
                      <div className="nav-search__item-label">{r.label}</div>
                      <div className="nav-search__item-sub">{r.sublabel}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            className="navbar__theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {user ? (
            <div className="navbar__user-menu" ref={dropdownRef} style={{ position: 'relative' }}>
              <button
                className="navbar__avatar"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-label="User menu"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 'var(--fs-xs)',
                  fontWeight: 'var(--fw-bold)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'transform var(--transition-fast)'
                }}
              >
                {getInitials()}
              </button>

              {dropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    right: 0,
                    width: 220,
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 'var(--z-dropdown)',
                    animation: 'fadeInDown 150ms ease',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--border-light)' }}>
                    <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-semibold)' }}>{user.full_name}</div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>{user.email}</div>
                  </div>
                  {[
                    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                    { to: '/profile', icon: User, label: 'Profile' },
                    { to: '/saved', icon: Heart, label: 'Saved Trips' },
                  ].map(item => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setDropdownOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-3)',
                        padding: 'var(--space-3) var(--space-4)',
                        fontSize: 'var(--fs-sm)',
                        color: 'var(--text-secondary)',
                        textDecoration: 'none',
                        transition: 'background var(--transition-fast)'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <item.icon size={16} /> {item.label}
                    </Link>
                  ))}
                  <div style={{ borderTop: '1px solid var(--border-light)' }}>
                    <button
                      onClick={handleLogout}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-3)',
                        padding: 'var(--space-3) var(--space-4)',
                        width: '100%',
                        fontSize: 'var(--fs-sm)',
                        color: 'var(--danger)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-body)',
                        transition: 'background var(--transition-fast)'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="navbar__auth-buttons">
              <Link to="/login" className="btn btn--ghost btn--sm">Login</Link>
              <Link to="/register" className="btn btn--primary btn--sm">Register</Link>
            </div>
          )}

          <button
            className="navbar__hamburger"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="navbar__overlay" onClick={() => setMobileOpen(false)} />
      )}
      <div className={`navbar__mobile-menu ${mobileOpen ? 'navbar__mobile-menu--open' : ''}`}>
        <button
          className="navbar__mobile-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>

        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-6)', paddingBottom: 'var(--space-4)', borderBottom: '1px solid var(--border-light)' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--fs-xs)', fontWeight: 'var(--fw-bold)' }}>
              {getInitials()}
            </div>
            <div>
              <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 'var(--fw-semibold)' }}>{user.full_name}</div>
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>{user.email}</div>
            </div>
          </div>
        )}

        <div className="navbar__mobile-links">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
              }
              onClick={() => setMobileOpen(false)}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
          {user && (
            <>
              <NavLink to="/profile" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>
                <User size={18} /> Profile
              </NavLink>
              <NavLink to="/saved" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>
                <Heart size={18} /> Saved Trips
              </NavLink>
            </>
          )}
        </div>

        <div className="navbar__mobile-actions">
          <button
            className="navbar__theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{ alignSelf: 'flex-start' }}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          {user ? (
            <button
              className="btn btn--danger"
              onClick={() => { setMobileOpen(false); handleLogout() }}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="btn btn--outline" onClick={() => setMobileOpen(false)} style={{ width: '100%', justifyContent: 'center' }}>Login</Link>
              <Link to="/register" className="btn btn--primary" onClick={() => setMobileOpen(false)} style={{ width: '100%', justifyContent: 'center' }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
