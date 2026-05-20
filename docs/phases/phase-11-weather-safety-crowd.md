# Phase 11: Weather, Safety & Crowd Modules

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, Vanilla CSS, Open-Meteo API, Lucide React

### Current Project State (After Phase 10)
- Complete app with: Home, Auth, Trip Planner, Results (Map/Transport/Budget), Explorer, Food, Shopping, Accommodation, Itinerary, Expense Tracker, Budget Calculator, Dashboard, Saved Trips, Profile
- All API wrappers built: `placesApi.js`, `directionsApi.js`, `wikiApi.js`, `weatherApi.js`
- Local data: `safety.js`, `crowd.js` ready to use
- Utility: `crowdPredictor.js` ready to use
- Weather API wrapper (`weatherApi.js`) with `getWeatherForecast()`, `mapWeatherCode()`, `getWeatherIcon()`, `generateWeatherTips()`
- Home page has `WeatherHighlights` component with static/placeholder data

### APIs Used in This Phase
- **Open-Meteo**: `getWeatherForecast(lat, lng, startDate, endDate)` → daily forecast
- **Local data**: `safetyData[destId]` → safety scores, emergency contacts, scam tips
- **Local utility**: `predictCrowd(destId, date)` → crowd level, best times

---

## What This Phase Builds

Weather forecast cards with animated icons and travel tips, safety score gauges with emergency info, and crowd prediction meters. Then integrates all three into existing pages (Trip Results, Explorer, Home, Dashboard).

---

## Tasks

### 11.1 — useWeather Hook (`src/hooks/useWeather.js`)

```javascript
import { useState, useEffect, useRef } from 'react'
import { getWeatherForecast, generateWeatherTips } from '../utils/weatherApi'

/**
 * Hook to fetch weather forecast with caching
 * @param {number} lat
 * @param {number} lng
 * @param {string} startDate - YYYY-MM-DD
 * @param {string} endDate - YYYY-MM-DD
 * @param {boolean} enabled - whether to fetch
 */
export function useWeather(lat, lng, startDate, endDate, enabled = true) {
  const [forecast, setForecast] = useState([])
  const [tips, setTips] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const cache = useRef({})

  useEffect(() => {
    if (!enabled || !lat || !lng || !startDate || !endDate) return

    const cacheKey = `${lat},${lng}-${startDate}-${endDate}`
    if (cache.current[cacheKey]) {
      setForecast(cache.current[cacheKey].forecast)
      setTips(cache.current[cacheKey].tips)
      return
    }

    setLoading(true)
    setError(null)

    getWeatherForecast(lat, lng, startDate, endDate)
      .then(data => {
        const weatherTips = generateWeatherTips(data)
        cache.current[cacheKey] = { forecast: data, tips: weatherTips }
        setForecast(data)
        setTips(weatherTips)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [lat, lng, startDate, endDate, enabled])

  return { forecast, tips, loading, error }
}
```

### 11.2 — WeatherIcon (`src/components/weather/WeatherIcon.jsx`)

**Props**: `{ condition, size = 48, animated = true }`

- `condition`: string from `getWeatherIcon()` — 'sun', 'cloud-sun', 'cloud', 'cloud-drizzle', 'cloud-rain', 'snowflake', 'cloud-lightning'

**Renders**: Animated weather icon using Lucide icons + CSS animations:

| Condition | Lucide Icon | Animation |
|-----------|-------------|-----------|
| `sun` | `Sun` | Slow rotation (360° over 20s) + golden color |
| `cloud-sun` | `CloudSun` | Gentle horizontal drift |
| `cloud` | `Cloud` | Subtle float up/down |
| `cloud-drizzle` | `CloudDrizzle` | Drizzle drop animation |
| `cloud-rain` | `CloudRain` | Rain drop animation |
| `snowflake` | `Snowflake` | Slow rotation + float |
| `cloud-lightning` | `CloudLightning` | Flash/pulse animation |

**CSS for animations** (add to `animations.css` or inline):
```css
.weather-icon--sun { color: #f59e0b; animation: spin 20s linear infinite; }
.weather-icon--cloud { color: #94a3b8; animation: float 3s ease-in-out infinite; }
.weather-icon--rain { color: #3b82f6; animation: pulse 1.5s ease-in-out infinite; }
.weather-icon--snow { color: #93c5fd; animation: float 4s ease-in-out infinite; }
.weather-icon--lightning { color: #eab308; animation: pulse 0.8s ease-in-out infinite; }
```

Size variations: `size` prop sets width/height of the icon.

### 11.3 — WeatherCard (`src/components/weather/WeatherCard.jsx`)

**Props**: `{ day }` — single day forecast object from `getWeatherForecast`

**Renders** a compact card:
- Date: "Mon, 15 Jun"
- Animated weather icon (large, centered)
- Condition text: "Partly cloudy"
- Temperature: "32° / 24°" (high / low)
- Rain chance: 💧 "40%"
- Humidity: 💦 "65%"
- Wind: 💨 "12 km/h"
- Background tint: warm gradient if hot (>30°), cool gradient if cold (<15°), neutral otherwise

**Size**: Designed to sit in a horizontal row (card width ~150px)

### 11.4 — WeatherForecast (`src/components/weather/WeatherForecast.jsx`)

**Props**: `{ lat, lng, startDate, endDate }` OR `{ forecast, tips }` (pre-fetched)

**Renders**:
1. **Forecast strip**: Horizontal scrollable row of `<WeatherCard />` (one per day)
2. **Travel tips section**: Below the forecast strip
   - Each tip as a card/pill with icon: "🌧️ Rain expected — carry an umbrella"
   - Tips from `generateWeatherTips()` or `tips` prop
3. **Best day highlight**: 
   - Find day with lowest rain chance
   - Badge: "🌤️ Best for sightseeing: Monday, 15 Jun"
4. **Loading state**: skeleton cards while API loads
5. **Error state**: "Weather data unavailable" with retry button

---

### 11.5 — SafetyScore (`src/components/safety/SafetyScore.jsx`)

**Props**: `{ destinationId }`

**Renders** a circular arc gauge:
- SVG circle arc that fills based on score (0-100)
- Color gradient: red (0-40) → yellow (40-70) → green (70-100)
- Center text: score number (e.g., "78")
- Label below: "Safe" (≥75), "Moderate" (50-74), "Caution" (<50)
- Animated fill on mount (CSS transition on `stroke-dashoffset`)

**SVG implementation hint**:
```jsx
// Circle arc using SVG
const radius = 60
const circumference = 2 * Math.PI * radius
const offset = circumference - (score / 100) * circumference

<svg width="140" height="140" viewBox="0 0 140 140">
  {/* Background circle */}
  <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--bg-tertiary)" strokeWidth="10" />
  {/* Score arc */}
  <circle cx="70" cy="70" r={radius} fill="none" stroke={color} strokeWidth="10"
    strokeDasharray={circumference} strokeDashoffset={offset}
    strokeLinecap="round" transform="rotate(-90 70 70)"
    style={{ transition: 'stroke-dashoffset 1s ease' }} />
  {/* Center text */}
  <text x="70" y="70" textAnchor="middle" dominantBaseline="middle"
    fontSize="28" fontWeight="bold" fill="var(--text-primary)">{score}</text>
  <text x="70" y="92" textAnchor="middle" fontSize="12"
    fill="var(--text-secondary)">{level}</text>
</svg>
```

### 11.6 — SafetyBadge (`src/components/safety/SafetyBadge.jsx`)

**Props**: `{ destinationId, compact = false }`

**Renders** a compact inline badge:
- `compact=true`: Just icon + label — "✅ Safe" or "⚠️ Moderate" or "🚨 Caution"
- `compact=false`: Icon + label + score number

Uses `<Badge>` component:
- Score ≥75: `<Badge variant="success">✅ Safe</Badge>`
- Score 50-74: `<Badge variant="warning">⚠️ Moderate</Badge>`
- Score <50: `<Badge variant="danger">🚨 Caution</Badge>`

### 11.7 — EmergencyInfo (`src/components/safety/EmergencyInfo.jsx`)

**Props**: `{ destinationId }`

**Renders** from `safetyData[destinationId]`:

1. **Emergency contacts card**:
   - Police: 100 📞 (clickable `tel:` link on mobile)
   - Ambulance: 102 📞
   - Fire: 101 📞
   - Tourist Helpline: 1800-111-363 📞
   - Local police: destination-specific number
   - Women helpline: 1091 📞

2. **Precautions accordion** (collapsible sections):
   - Each precaution as a list item with ⚠️ icon
   - Expand/collapse with chevron

3. **Scam awareness** section:
   - Each scam tip as a card with 🚫 icon and description
   - Highlighted border (warning color)

4. **Night safety** indicator:
   - Badge: "Night Safety: Safe / Moderate / Avoid"
   - Note text with details

---

### 11.8 — CrowdIndicator (`src/components/crowd/CrowdIndicator.jsx`)

**Props**: `{ destinationId, date }` OR `{ level, score }`

**Renders** a visual meter:
- 3-segment bar: Low | Moderate | High
- Active segment highlighted with color:
  - Low: green fill on first segment
  - Moderate: yellow fill on first two segments
  - High: red fill on all three segments
- Label text: "Low Crowd Expected" / "Moderate Crowd" / "High Crowd"
- 👥 Icon beside the meter
- Animation: segments fill in sequence on mount

**Implementation**:
```jsx
const { level, score } = predictCrowd(destinationId, date) // or use props
```

### 11.9 — BestTimeVisit (`src/components/crowd/BestTimeVisit.jsx`)

**Props**: `{ destinationId }`

**Renders** from `crowdData[destinationId]`:

1. **Best visiting hours**: "🕐 Visit between 7:00 AM - 10:00 AM for fewer crowds"
2. **Best days**: "📅 Best days: Tuesday, Wednesday, Thursday"
3. **Monthly crowd calendar**: Simple 12-cell grid (Jan-Dec)
   - Each cell colored: green (off-peak), yellow (moderate), red (peak)
   - Current month highlighted with border
   - Hover shows month name + level
4. **Festival alerts**: If any festivals in selected month
   - "🎉 Christmas & New Year — Expect very high crowds in December"

---

### Integration with Existing Pages

### 11.10 — Update TripResultPage (`src/pages/TripResultPage.jsx`)

Add to the Overview tab (or as a new "Weather & Safety" tab):
- `<WeatherForecast lat={dest.coords[0]} lng={dest.coords[1]} startDate={trip.start_date} endDate={trip.end_date} />`
- `<SafetyScore destinationId={trip.destination_id} />`
- `<EmergencyInfo destinationId={trip.destination_id} />`
- `<CrowdIndicator destinationId={trip.destination_id} date={trip.start_date} />`
- `<BestTimeVisit destinationId={trip.destination_id} />`

### 11.11 — Update ExplorerPage (`src/pages/ExplorerPage.jsx`)

In the destination header section:
- Add `<SafetyBadge destinationId={destId} />` next to destination name
- Add `<CrowdIndicator />` for current date (shows current crowd expectation)
- Optionally add crowd level per attraction card (same `CrowdIndicator` with compact mode)

### 11.12 — Update HomePage (`src/pages/HomePage.jsx`) — WeatherHighlights

Replace static placeholder data in `WeatherHighlights` component:
- Fetch real weather for 4 popular destinations using `getWeatherForecast()`
- Use today's date for current weather
- Show animated `<WeatherIcon />` per destination
- Display real temperature and condition

### 11.13 — Update DashboardPage (`src/pages/DashboardPage.jsx`)

Add weather preview card:
- If user has upcoming trip → show `<WeatherForecast />` for that destination + dates
- Compact mode: show just 3-day forecast strip
- "Full Forecast" link → navigates to trip result page

---

## Verification

1. **Weather**:
   - Open-Meteo API returns data for Indian coordinates
   - `WeatherCard` shows correct temp, condition, rain %, with animated icon
   - `WeatherForecast` strip shows multi-day forecast
   - Travel tips generate correctly (rain → umbrella, hot → sunscreen)
   - Best sightseeing day identified
2. **Safety**:
   - `SafetyScore` gauge fills to correct level with correct color
   - `SafetyBadge` shows correct level badge
   - `EmergencyInfo` shows all contacts and precautions
   - Scam tips display correctly per destination
3. **Crowd**:
   - `CrowdIndicator` shows correct level for given date
   - Peak month (December in Goa) → "High Crowd"
   - Off-peak month (August in Goa) → "Low Crowd"
   - Weekend → higher crowd than weekday
   - `BestTimeVisit` shows monthly calendar with correct colors
4. **Integration**:
   - Trip results page shows weather + safety + crowd
   - Explorer page shows safety badge in header
   - Home page weather highlights show real API data
   - Dashboard shows weather for upcoming trip
5. Dark mode: gauges, badges, and icons visible in both themes
6. Mobile responsive

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `src/hooks/useWeather.js` | Weather data fetching hook with cache |
| `src/components/weather/WeatherIcon.jsx` | Animated weather condition icons |
| `src/components/weather/WeatherCard.jsx` | Single day forecast card |
| `src/components/weather/WeatherForecast.jsx` | Multi-day forecast strip + tips |
| `src/components/safety/SafetyScore.jsx` | Circular arc gauge for safety |
| `src/components/safety/SafetyBadge.jsx` | Compact safety badge |
| `src/components/safety/EmergencyInfo.jsx` | Emergency contacts + precautions |
| `src/components/crowd/CrowdIndicator.jsx` | 3-level crowd meter |
| `src/components/crowd/BestTimeVisit.jsx` | Best time + monthly calendar |

### Files Modified
| File | Change |
|------|--------|
| `src/pages/TripResultPage.jsx` | Added weather, safety, crowd sections |
| `src/pages/ExplorerPage.jsx` | Added safety badge + crowd indicator |
| `src/pages/HomePage.jsx` | Connected WeatherHighlights to real API |
| `src/pages/DashboardPage.jsx` | Added weather preview for upcoming trip |
| `src/styles/animations.css` | Added weather icon animation keyframes |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 11 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 11 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 12 is being started next, change Phase 12 status to `🟡 In Progress`

---

## What Comes Next

**Phase 12**: Final Polish & Deployment — responsive fixes, error states, 404 page, SEO, performance, and Vercel deployment.
