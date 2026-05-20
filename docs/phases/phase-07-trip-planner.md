# Phase 7: Smart Trip Planner & Route Map

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, Vanilla CSS, Supabase, Google Maps + Places + Directions API, Chart.js

### Current Project State (After Phase 6)
- Complete home page, auth system (Supabase), profile page
- All API wrappers built: `placesApi.js`, `directionsApi.js`, `wikiApi.js`, `weatherApi.js`
- All curated local data: `entryFees.js`, `localFood.js`, `souvenirs.js`, `safety.js`, `transport.js`, `crowd.js`
- Utility functions: `budgetCalculator.js`, `crowdPredictor.js`, `dateUtils.js`
- Hook: `usePlaces.js`
- All common components: Button, Card, Modal, SearchBar, Badge, Rating, ProgressBar, Tabs, Loader, FilterPanel
- Data: `destinations.js` (15 destinations + 8 source cities)

### Key Utils Available
- `getTransportCost(from, to)` → flight/train/bus prices
- `calculateTotalBudget({...})` → full budget breakdown
- `getDirections(origin, dest)` → route polyline, distance, duration
- `searchNearbyPlaces(lat, lng, type)` → nearby attractions/restaurants/hotels
- `getWikiSummary(title)` → destination descriptions
- `predictCrowd(destId, date)` → crowd level prediction

---

## What This Phase Builds

The core trip planning feature: multi-step wizard form, Google Maps with route visualization, transport option cards, budget breakdown with Chart.js doughnut chart. Users fill a form → system generates trip results with map, costs, and budget.

---

## Tasks

### 7.1 — TripContext (`src/context/TripContext.jsx`)

State management for trip planning and CRUD with Supabase:

```javascript
// State shape:
{
  trips: [],          // all user trips from Supabase
  activeTrip: null,   // currently viewed/editing trip
  formData: {},       // current trip form state
  loading: false
}

// Functions to implement:
// createTrip(tripData) → insert into Supabase 'trips', returns trip with ID
// updateTrip(tripId, updates) → update in Supabase
// deleteTrip(tripId) → delete from Supabase
// fetchUserTrips(userId) → select all trips for user
// setActiveTrip(trip) → set currently active trip
// setFormData(data) → update form state (for multi-step form)
```

Wrap App in `<TripProvider>` in `App.jsx`.

### 7.2 — useTrip Hook (`src/hooks/useTrip.js`)

Re-export from TripContext:
```javascript
export { useTrip } from '../context/TripContext'
// Returns: { trips, activeTrip, formData, loading, createTrip, updateTrip, deleteTrip, fetchUserTrips, setActiveTrip, setFormData }
```

### 7.3 — TripForm (`src/components/planner/TripForm.jsx`)

**Multi-step wizard with 4 steps:**

**Step progress bar** at top:
- 4 circles connected by lines
- Active step = filled primary color, completed = check icon, upcoming = outline
- Step labels: "Where", "When", "Style", "Interests"

**Step 1 — Where** (`source` & `destination`):
- "Where are you traveling from?" — dropdown `<select>` populated from `sourceCities` in `destinations.js`
- "Where do you want to go?" — dropdown `<select>` populated from `destinations` array
- Both show city name + state
- OR: Use `SearchBar` component with suggestions from destinations data

**Step 2 — When & Who** (`dates` & `travelers`):
- "Start Date" — `<input type="date">`, min = today
- "End Date" — `<input type="date">`, min = start date
- Auto-calculate and show: "X days, Y nights"
- "Number of Travelers" — counter with `-` / `+` buttons (min 1, max 10)
- Display: traveler icon × count

**Step 3 — Style** (`budgetRange` & `travelType`):
- "Budget Range" — 3 radio cards (not plain radios):
  - Budget ₹ — "₹800-1,500/day" — "Basic stays, local food"
  - Standard ₹₹ — "₹2,000-4,000/day" — "Comfortable stays, dining out"
  - Premium ₹₹₹ — "₹5,000-10,000/day" — "Luxury stays, fine dining"
- "Travel Type" — 4 radio cards with icons:
  - Solo (User icon), Family (Users icon), Friends (UserPlus icon), Couple (Heart icon)

**Step 4 — Interests** (multi-select):
- 6 selectable chips using `.chip` / `.chip--selected` CSS:
  - 🍽️ Food, 🏔️ Adventure, 🛍️ Shopping, 🌿 Nature, 🏛️ Historical, 🧘 Relaxation
- Must select at least 1
- Each chip has icon + label

**Navigation**:
- "Back" button (left, ghost variant) — hidden on step 1
- "Next" button (right, primary variant) — validates current step before proceeding
- Step 4: "Generate My Trip ✨" button (accent variant, large)

**Validation per step**:
- Step 1: source and destination required, source ≠ destination
- Step 2: both dates required, end ≥ start, dates ≥ today
- Step 3: budget range and travel type required
- Step 4: at least 1 interest selected

**On submit**: Call parent callback with complete form data.

### 7.4 — RouteMap (`src/components/planner/RouteMap.jsx`)

**Uses**: `@react-google-maps/api` — `GoogleMap`, `Marker`, `DirectionsRenderer`

**Props**: `{ source, destination, onDirectionsLoaded }`

- `source`: `{ name, coords: [lat, lng] }`
- `destination`: `{ name, coords: [lat, lng] }`

**Features**:
- Load Google Maps with `useJsApiLoader` (API key from env)
- Center map to show both markers
- Source marker: green pin with "S" label
- Destination marker: red pin with "D" label
- Use `DirectionsService` to get route → render with `DirectionsRenderer` (blue polyline)
- Pass directions result up via `onDirectionsLoaded` callback (distance, duration)
- Map styling: custom map style (subtle, modern look — remove clutter)
- Responsive: 100% width, 400px height (300px on mobile)
- Controls: zoom, fullscreen

**Map container CSS**:
```css
.route-map-container {
  width: 100%;
  height: 400px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}
```

### 7.5 — TransportOptions (`src/components/planner/TransportOptions.jsx`)

**Props**: `{ sourceId, destinationId, budgetTier, travelers, roundTrip, onSelect }`

**Renders**:
- 3 transport mode cards (horizontal on desktop, vertical on mobile):

**Flight card ✈️**:
- Title: "Flight"
- Price range: "₹3,500 — ₹9,000" (from transport.js)
- Duration: "2h 30m"
- Comfort icons: ⭐⭐⭐ (premium), ⭐⭐ (standard), ⭐ (budget)
- 3 sub-rows for budget/standard/premium prices

**Train card 🚂**:
- Title: "Train"
- Price range: "₹800 — ₹3,500"
- Duration: "26h"
- Sub-rows: Sleeper, AC 3-tier, AC 2-tier, AC 1st class

**Bus card 🚌**:
- Title: "Bus"
- Price range: "₹1,200 — ₹2,500"
- Duration: "28h"
- Sub-rows: Ordinary, Volvo, Luxury

**Each card**:
- Selectable (click to select, border highlight with primary color)
- Shows total for all travelers: "₹7,000 for 2 travelers"
- Round-trip toggle at top: "Round Trip" switch — doubles all prices
- Selected card data passed up via `onSelect(mode, tier, cost)`

**If no transport data**: Show "Estimated costs not available for this route" with general estimates.

### 7.6 — TripSummary (`src/components/planner/TripSummary.jsx`)

**Props**: `{ trip }` — the complete trip object

**Renders**: Overview card with:
- Destination image (from `destinations.js`) + gradient overlay
- Destination name + state
- Dates: "15 Jun — 18 Jun 2026 (4 days, 3 nights)"
- Travelers: "2 travelers, Couple trip"
- Distance: "1,890 km" (from Directions API)
- Travel duration: "2h 30m by flight" (selected transport)
- Wikipedia description snippet (first 2 sentences, fetched via `getWikiSummary`)
- Safety badge (from `safety.js`): ✅ Safe
- Crowd level badge (from `crowdPredictor`): 🟡 Moderate
- "Save Trip" button → saves to Supabase

### 7.7 — BudgetBreakdown (`src/components/planner/BudgetBreakdown.jsx`)

**Props**: `{ budget }` — output from `calculateTotalBudget()`

**Renders**:
- **Doughnut chart** (Chart.js) showing cost distribution:
  - Transport (blue), Accommodation (purple), Food (orange), Attractions (green), Shopping (pink), Local Transport (teal), Emergency (gray)
  - Center text: Total ₹XX,XXX
- **Line items list** below chart:
  - Each row: category icon + name + ₹amount
  - Subtotal line
  - Emergency buffer line
  - **Total line** (bold, large, primary color)
- **Summary cards** (3 in a row):
  - Total Budget: ₹XX,XXX
  - Per Person: ₹XX,XXX
  - Daily Average: ₹X,XXX

Use Chart.js with `react-chartjs-2`:
```jsx
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(ArcElement, Tooltip, Legend)
```

### 7.8 — TripPlannerPage (`src/pages/TripPlannerPage.jsx`)

**Route**: `/plan`
**Auth**: Protected (requires login)

**Layout**:
- Page title: "Plan Your Trip" with MapPin icon
- Subtitle: "Tell us about your dream trip and we'll do the rest"
- `<TripForm />` component
- On form submit:
  1. Calculate budget using `calculateTotalBudget()`
  2. Create trip in Supabase using `createTrip()`
  3. Navigate to `/trip/${tripId}`

### 7.9 — TripResultPage (`src/pages/TripResultPage.jsx`)

**Route**: `/trip/:tripId`
**Auth**: Protected

**Layout**:
- Load trip from Supabase using `tripId` param (or from TripContext)
- **Tabs component** with 4 tabs:
  - **Overview**: `<TripSummary />` + Wikipedia description
  - **Route Map**: `<RouteMap />` full width
  - **Transport**: `<TransportOptions />` — user can change selection, recalculates budget
  - **Budget**: `<BudgetBreakdown />`
- **Action buttons** below tabs:
  - "Generate Itinerary" → navigates to `/trip/${tripId}/itinerary`
  - "Explore [Destination]" → navigates to `/explore/${destinationId}`
  - "Save Trip" (if not already saved) / "Trip Saved ✓"
- Breadcrumb: "Dashboard > My Trips > [Destination Name]"

### 7.10 — Planner Styles (`src/styles/planner.css`)

Key styles to create:
- `.trip-form` — centered form container, max-width 700px
- `.step-progress` — flexbox progress bar with circles and lines
- `.step-content` — animated slide transition between steps
- `.radio-card` — selectable cards for budget/travel type (border highlight on select)
- `.transport-card` — transport option cards (selectable border)
- `.transport-card--selected` — active state with primary border + shadow
- `.budget-chart` — chart container with centered total text
- `.budget-summary-cards` — 3-card grid for total/per-person/daily
- Responsive: form full width on mobile, transport cards stack vertically

### 7.11 — Update App.jsx Routes

```jsx
import TripPlannerPage from './pages/TripPlannerPage'
import TripResultPage from './pages/TripResultPage'

// Inside Routes:
<Route path="/plan" element={
  <ProtectedRoute><TripPlannerPage /></ProtectedRoute>
} />
<Route path="/trip/:tripId" element={
  <ProtectedRoute><TripResultPage /></ProtectedRoute>
} />
```

---

## Google Maps Setup Note

The `@react-google-maps/api` needs to be loaded once at app level. Use `useJsApiLoader` in a top-level component or create a `GoogleMapsProvider`:

```jsx
import { useJsApiLoader } from '@react-google-maps/api'

const libraries = ['places', 'directions']

// In App.jsx or a provider component:
const { isLoaded } = useJsApiLoader({
  googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  libraries
})
```

Pass `isLoaded` down or use context so map components know when Google Maps is ready.

---

## Verification

1. Navigate to `/plan` → 4-step form renders with progress bar
2. Fill step 1 (source + destination) → step 2 → step 3 → step 4
3. Validation prevents skipping steps with empty fields
4. Submit → trip created in Supabase → redirected to `/trip/:tripId`
5. Trip result page: 4 tabs render correctly
6. Overview tab: shows destination info, Wikipedia description, safety badge, crowd level
7. Route Map tab: Google Maps loads, shows route polyline between source and destination
8. Transport tab: 3 cards with prices from `transport.js`, selectable, round-trip toggle works
9. Budget tab: doughnut chart renders, line items show correct amounts, total matches
10. "Generate Itinerary" button navigates to itinerary page (placeholder OK for now)
11. Responsive: form usable on mobile, map resizes, transport cards stack

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `src/context/TripContext.jsx` | Trip state management + Supabase CRUD |
| `src/hooks/useTrip.js` | Trip hook re-export |
| `src/components/planner/TripForm.jsx` | 4-step trip planning wizard |
| `src/components/planner/RouteMap.jsx` | Google Maps with route visualization |
| `src/components/planner/TransportOptions.jsx` | Selectable transport mode cards |
| `src/components/planner/TripSummary.jsx` | Trip overview card |
| `src/components/planner/BudgetBreakdown.jsx` | Chart.js doughnut + line items |
| `src/pages/TripPlannerPage.jsx` | Trip planner page with form |
| `src/pages/TripResultPage.jsx` | Trip results with tabs |
| `src/styles/planner.css` | All planner-related styles |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 7 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 7 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 8 is being started next, change Phase 8 status to `🟡 In Progress`

---

## What Comes Next

**Phase 8**: Destination Explorer & Recommendations — attractions, food, shopping, and accommodation pages powered by Google Places API.
