import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import '../../styles/filter.css'

export default function FilterPanel({
  filters = [],
  values = {},
  onChange,
  onClear,
  className = ''
}) {
  const [collapsed, setCollapsed] = useState({})

  const toggleSection = (key) => {
    setCollapsed(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleChange = (key, type, optionValue) => {
    if (type === 'radio') {
      onChange?.(key, optionValue)
    } else if (type === 'checkbox') {
      const current = values[key] || []
      const updated = current.includes(optionValue)
        ? current.filter(v => v !== optionValue)
        : [...current, optionValue]
      onChange?.(key, updated)
    }
  }

  return (
    <div className={`filter-panel ${className}`}>
      <div className="filter-panel__header">
        <span className="filter-panel__title">Filters</span>
        <button className="filter-panel__clear" onClick={onClear}>Clear All</button>
      </div>

      {filters.map(filter => (
        <div className="filter-section" key={filter.key}>
          <button
            className="filter-section__header"
            onClick={() => toggleSection(filter.key)}
          >
            <span>{filter.label}</span>
            {collapsed[filter.key] ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>

          {!collapsed[filter.key] && (
            <div className="filter-section__body">
              {filter.options?.map(option => (
                <label className="filter-section__option" key={option.value}>
                  <input
                    type={filter.type === 'radio' ? 'radio' : 'checkbox'}
                    name={filter.key}
                    checked={
                      filter.type === 'radio'
                        ? values[filter.key] === option.value
                        : (values[filter.key] || []).includes(option.value)
                    }
                    onChange={() => handleChange(filter.key, filter.type, option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
