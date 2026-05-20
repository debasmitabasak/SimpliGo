import { useState, useRef, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import '../../styles/searchbar.css'

export default function SearchBar({
  placeholder = 'Search...',
  value,
  onChange,
  suggestions = [],
  onSelect,
  loading = false,
  className = ''
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const inputRef = useRef(null)
  const dropdownRef = useRef(null)

  useEffect(() => {
    setActiveIndex(-1)
  }, [suggestions])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target) &&
        inputRef.current && !inputRef.current.contains(e.target)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleKeyDown = (e) => {
    if (!isOpen) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(prev => (prev > 0 ? prev - 1 : suggestions.length - 1))
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault()
      onSelect?.(suggestions[activeIndex])
      setIsOpen(false)
    } else if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  const showDropdown = isOpen && (suggestions.length > 0 || loading)

  return (
    <div className={`searchbar ${className}`}>
      <div className="searchbar__input-wrapper">
        <Search size={18} className="searchbar__icon" />
        <input
          ref={inputRef}
          type="text"
          className="searchbar__input"
          placeholder={placeholder}
          value={value}
          onChange={(e) => { onChange(e.target.value); setIsOpen(true) }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          aria-label={placeholder}
        />
        {value && (
          <button
            className="searchbar__clear"
            onClick={() => { onChange(''); setIsOpen(false) }}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {showDropdown && (
        <div className="searchbar__dropdown" ref={dropdownRef}>
          {loading ? (
            <div className="searchbar__loading">
              <div style={{
                width: 14,
                height: 14,
                border: '2px solid var(--border-light)',
                borderTopColor: 'var(--primary)',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
              }} />
              <span>Searching...</span>
            </div>
          ) : suggestions.length > 0 ? (
            suggestions.map((suggestion, index) => (
              <div
                key={suggestion.value || index}
                className={`searchbar__item ${index === activeIndex ? 'searchbar__item--active' : ''}`}
                onClick={() => { onSelect?.(suggestion); setIsOpen(false) }}
              >
                {suggestion.icon && <suggestion.icon size={16} />}
                <span>{suggestion.label}</span>
              </div>
            ))
          ) : (
            <div className="searchbar__empty">No results found</div>
          )}
        </div>
      )}
    </div>
  )
}
