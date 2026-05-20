# Phase 10: Dashboard, Saved Trips & Search

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, Vanilla CSS, Supabase, Chart.js, Lucide React

### Current Project State (After Phase 9)
- Complete trip planning flow: form → results (map, transport, budget) → itinerary → expenses
- Itinerary generator creates day-wise plans with activities, meals, costs
- Editable itinerary with add/remove activities
- Budget calculator with doughnut chart and savings tips
- Expense tracker with add/delete, category filter, charts, budget vs actual
- Explorer, Food, Shopping, Accommodation pages all working with Google Places API
- Auth: register, login, logout, reset, profile
- Supabase CRUD for: profiles, trips, expenses, favorites

### Supabase Queries Needed
- `trips` — fetch user's trips, group by status (upcoming/ongoing/completed)
- `expenses` — aggregate total spent per trip, per category
- `favorites` — fetch user's bookmarked destinations
- `profiles` — user info for welcome message

---

## What This Phase Builds

User dashboard (personal hub), saved trips page (with compare feature), favorite destinations management, and global search functionality in the navbar.

---

## Tasks

### 10.1 — UpcomingTrips (`src/components/dashboard/UpcomingTrips.jsx`)

**Props**: `{ trips }` — filtered to `status === 'upcoming'`

**Renders**:
- Section heading: "Upcoming Trips" with Calendar icon
- Cards for each upcoming trip:
  - Destination image (from `destinations.js`) as card background with gradient
  - Destination name + state
  - Date range: "15 Jun — 18 Jun 2026"
  - **Countdown**: "in 15 days!" (calculated from today)
  - Travelers badge: "2 travelers"
  - Budget badge: "₹25,000"
  - Status badge: `<Badge variant="info">Upcoming</Badge>`
  - Quick actions row:
    - "View" button → `/trip/${tripId}`
    - "Itinerary" button → `/trip/${tripId}/itinerary`
    - "Delete" button (danger ghost) → confirmation modal → delete from Supabase

**Empty state**: 
- Illustration or icon
- "No upcoming trips planned"
- `<Button variant="accent">Plan Your First Trip</Button>` → navigates to `/plan`

**Countdown calculation**:
```javascript
const daysUntil = Math.ceil((new Date(trip.start_date) - new Date()) / (1000 * 60 * 60 * 24))
// "in 15 days!" or "Tomorrow!" or "Today!" or "Ongoing" (if started)
```

### 10.2 — BudgetSummary (`src/components/dashboard/BudgetSummary.jsx`)

**Props**: `{ trips, expenses }`

**Renders** a summary card:
- **Total planned**: sum of `trip.estimated_budget.total` across all trips
- **Total spent**: sum of all expenses across all trips
- **Average trip cost**: total planned / number of trips
- **Mini bar chart** (Chart.js): trips on x-axis, planned vs spent on y-axis
- Color coding: green (under budget overall), red (over budget)

### 10.3 — SavedPlaces (`src/components/dashboard/SavedPlaces.jsx`)

**Props**: `{ favorites, onRemove }`

**Renders**:
- Section heading: "Saved Destinations" with Heart icon
- Horizontal scrollable row of small destination cards:
  - Destination image + name
  - Rating stars
  - Heart icon (filled, click to remove) → calls `onRemove(favoriteId)`
  - Click card → navigate to `/explore/${destinationId}`
- "Plan Trip" quick action per card → `/plan` with destination prefilled

**Empty state**: "No saved places — explore destinations and save your favorites!"

### 10.4 — ExpenseOverview (`src/components/dashboard/ExpenseOverview.jsx`)

**Props**: `{ recentExpenses }`

**Renders**:
- Section heading: "Recent Expenses" with Receipt icon
- Last 5 expenses (across all trips):
  - Category icon (colored), description, ₹ amount, date, trip name
- "View All" link → `/expenses`
- If no expenses: "No expenses tracked yet"

### 10.5 — TravelReminders (`src/components/dashboard/TravelReminders.jsx`)

**Props**: `{ trips }`

**Renders**: Notification-style cards based on upcoming trip dates:

Logic for generating reminders:
```javascript
const reminders = []
trips.filter(t => t.status === 'upcoming').forEach(trip => {
  const daysUntil = getDaysUntil(trip.start_date)
  if (daysUntil <= 1) reminders.push({ icon: '🎒', text: 'Time to go! Your trip starts today/tomorrow', trip })
  else if (daysUntil <= 3) reminders.push({ icon: '🧳', text: `Pack your bags! ${trip.destination_name} trip in ${daysUntil} days`, trip })
  else if (daysUntil <= 7) reminders.push({ icon: '🌤️', text: `Check weather forecast for ${trip.destination_name}`, trip })
  else if (daysUntil <= 14) reminders.push({ icon: '📋', text: `Review your ${trip.destination_name} itinerary`, trip })
})
```

Each reminder card: icon + text + "View Trip" link
Dismiss button (X) per reminder (local state, not persisted)

### 10.6 — DashboardPage (`src/pages/DashboardPage.jsx`)

**Route**: `/dashboard`
**Auth**: Protected

**Data fetching on mount**:
```javascript
// Fetch user's trips
const { data: trips } = await supabase.from('trips').select('*').eq('user_id', user.id).order('start_date')

// Fetch user's expenses (all trips)
const { data: expenses } = await supabase.from('expenses').select('*').eq('user_id', user.id).order('expense_date', { ascending: false })

// Fetch user's favorites
const { data: favorites } = await supabase.from('favorites').select('*').eq('user_id', user.id)
```

**Layout**:
1. **Welcome header**: "Welcome back, {user.full_name}! 👋"
2. **Quick actions row** (3 buttons):
   - "Plan New Trip" (accent) → `/plan`
   - "Track Expenses" (outline) → `/expenses`
   - "Explore Destinations" (outline) → scroll to explore section on home
3. **Two-column grid** (desktop):
   - **Left (60%)**:
     - `<UpcomingTrips />`
     - `<TravelReminders />`
   - **Right (40%)**:
     - `<BudgetSummary />`
     - `<ExpenseOverview />`
     - `<SavedPlaces />`
4. **Mobile**: single column, all sections stacked

### 10.7 — Dashboard Styles (`src/styles/dashboard.css`)

- Two-column grid layout with gap
- Welcome header: large text, maybe gradient text for name
- Quick actions: horizontal row of buttons with icons
- Card sections: consistent padding and spacing
- Reminder cards: left colored border by urgency
- Responsive: collapse to single column on mobile

---

### 10.8 — SavedTripsPage (`src/pages/SavedTripsPage.jsx`)

**Route**: `/saved`
**Auth**: Protected

**Layout**:
1. Page header: "My Trips & Favorites" with Bookmark icon
2. **Tabs**: "My Trips" | "Favorite Destinations" (use `<Tabs />` component)

**Tab 1 — My Trips**:
- All trips from Supabase, sorted by date (newest first)
- Trip cards:
  - Destination image + name
  - Dates: "15 Jun — 18 Jun 2026"
  - Travelers + travel type
  - Budget: "₹25,000 estimated"
  - Status badge: Upcoming (blue), Ongoing (green), Completed (gray)
  - Actions: "View Details" → `/trip/${tripId}`, "Delete" → confirm → delete
- **Compare feature**:
  - "Compare Trips" toggle button
  - When active: checkboxes appear on trip cards
  - Select exactly 2 → "Compare" button appears
  - Opens modal with side-by-side comparison:
    - Destination | Dates | Days | Travelers | Budget breakdown | Total
    - Highlights: which trip is cheaper, longer, etc.
- Empty state: "No trips yet — plan your first adventure!"

**Tab 2 — Favorite Destinations**:
- Grid of bookmarked destinations (from Supabase `favorites` → lookup in `destinations.js`)
- Each card: image, name, rating, best months, avg daily budget
- Actions: "Plan Trip" → `/plan`, "Explore" → `/explore/${id}`, Remove ❤️ toggle
- Empty state: "No favorites — explore and save destinations you love!"

---

### 10.9 — Global Search (Update Navbar)

**Update** `src/components/layout/Navbar.jsx`:

Add an expanding search bar:
- **Collapsed state**: Search icon button (magnifying glass)
- **Expanded state** (on click): search input slides out/expands
- Uses `<SearchBar />` component with debounce

**Search logic**:
```javascript
function handleSearch(query) {
  const results = []
  
  // Search destinations (local data)
  destinations.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase()) ||
    d.state.toLowerCase().includes(query.toLowerCase()) ||
    d.tags.some(t => t.includes(query.toLowerCase()))
  ).forEach(d => results.push({ type: 'destination', label: d.name, sublabel: d.state, link: `/explore/${d.id}` }))

  // Search categories
  travelCategories.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase())
  ).forEach(c => results.push({ type: 'category', label: c.name, sublabel: 'Travel Category', link: '/' }))

  return results
}
```

**Dropdown results**:
- Grouped by type: "Destinations", "Categories"
- Each result: icon + label + sublabel
- Click → navigate to link
- Escape closes search
- Max 8 results shown

### 10.10 — Add to Favorites functionality

Add heart icon toggle across the app:

**Where to add**:
- Home page → PopularDestinations cards
- Explorer page → destination header
- Dashboard → SavedPlaces

**Implementation**:
```javascript
// Check if destination is favorited
const isFavorited = favorites.some(f => f.destination_id === destinationId)

// Toggle favorite
async function toggleFavorite(destinationId) {
  if (isFavorited) {
    await supabase.from('favorites').delete().eq('user_id', user.id).eq('destination_id', destinationId)
  } else {
    await supabase.from('favorites').insert({ user_id: user.id, destination_id: destinationId })
  }
  // Refresh favorites state
}
```

**Heart icon**: Filled red heart (favorited) or outline heart (not favorited). Click toggles.
Only show heart if user is logged in.

---

## Verification

1. **Dashboard** (`/dashboard`):
   - Shows welcome message with user name
   - Upcoming trips with correct countdowns
   - Budget summary aggregates correctly
   - Recent expenses show last 5
   - Saved places show favorited destinations
   - Reminders generate based on trip dates
   - Quick action buttons navigate correctly
2. **Saved Trips** (`/saved`):
   - Both tabs render with data
   - Trip comparison: select 2 → compare modal shows side-by-side
   - Delete trip → removed from list and Supabase
   - Favorites tab shows bookmarked destinations
3. **Global search**:
   - Click search icon → input expands
   - Type "Goa" → shows Goa in results
   - Click result → navigates to explorer page
4. **Favorites**:
   - Heart on destination card → saves to Supabase
   - Heart again → removes from Supabase
   - Appears in dashboard + saved trips page
5. Responsive on mobile
6. Dark mode looks correct

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `src/components/dashboard/UpcomingTrips.jsx` | Trip cards with countdown |
| `src/components/dashboard/BudgetSummary.jsx` | Budget aggregation card |
| `src/components/dashboard/SavedPlaces.jsx` | Favorite destinations row |
| `src/components/dashboard/ExpenseOverview.jsx` | Recent expenses mini-list |
| `src/components/dashboard/TravelReminders.jsx` | Auto-generated reminder cards |
| `src/pages/DashboardPage.jsx` | Full dashboard page |
| `src/styles/dashboard.css` | Dashboard styles |
| `src/pages/SavedTripsPage.jsx` | Saved trips + favorites + compare |

### Files Modified
| File | Change |
|------|--------|
| `src/components/layout/Navbar.jsx` | Added expanding global search bar |
| `src/components/home/PopularDestinations.jsx` | Added heart/favorite toggle |
| `src/pages/ExplorerPage.jsx` | Added heart/favorite toggle in header |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 10 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 10 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 11 is being started next, change Phase 11 status to `🟡 In Progress`

---

## What Comes Next

**Phase 11**: Weather, Safety & Crowd Modules — Open-Meteo weather integration, safety score displays, crowd prediction visualizations.
