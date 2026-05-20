import { useState } from 'react'
import '../../styles/tabs.css'

export default function Tabs({ tabs = [], defaultIndex = 0, className = '' }) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex)

  if (!tabs.length) return null

  return (
    <div className={`tabs ${className}`}>
      <div className="tabs__header" role="tablist">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`tabs__tab ${index === activeIndex ? 'tabs__tab--active' : ''}`}
            onClick={() => setActiveIndex(index)}
            role="tab"
            aria-selected={index === activeIndex}
          >
            {tab.icon && (typeof tab.icon === 'function' ? <tab.icon size={16} /> : tab.icon)}
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tabs__content" role="tabpanel" key={activeIndex}>
        {tabs[activeIndex]?.content}
      </div>
    </div>
  )
}
