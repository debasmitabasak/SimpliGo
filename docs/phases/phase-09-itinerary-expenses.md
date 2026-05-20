# Phase 9: Itinerary, Budget Calculator & Expense Tracker

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, Vanilla CSS, Supabase, Chart.js + react-chartjs-2, Lucide React

### Current Project State (After Phase 8)
- Trip planner with 4-step form → trip results with map, transport, budget
- Explorer page with Google Places attractions, detail modals, category filters
- Food guide with must-try dishes (local data) + restaurants (Google Places)
- Shopping guide with souvenirs (local data) + markets (Google Places)
- Accommodation page with hotels (Google Places) + filters + cost calculator
- All API wrappers and local data files complete
- Budget calculator utility: `calculateTotalBudget()` returns breakdown

### Key Utils Available
- `calculateTotalBudget(params)` → budget breakdown object
- `entryFees[destId]` → array of landmark fees
- `localFood[destId]` → array of dishes with costs
- `crowdPredictor.predictCrowd(destId, date)` → crowd level
- `dateUtils.getDaysBetween(start, end)` → number of days
- `dateUtils.getDateRange(start, end)` → array of date strings

### Supabase Tables Used
- `trips` — stores itinerary as JSONB in `itinerary` column
- `expenses` — id, trip_id, user_id, category, amount, description, expense_date

---

## What This Phase Builds

1. **Itinerary Generator** — auto-create day-wise travel plans based on trip data and destination attractions
2. **Itinerary Page** — timeline view with editable activities
3. **Budget Calculator Page** — comprehensive standalone budget tool
4. **Expense Tracker Page** — manually log expenses, view charts, compare planned vs actual

---

## Tasks

### 9.1 — Itinerary Generator (`src/utils/itineraryGenerator.js`)

**Algorithm**:

```javascript
/**
 * Generate a day-wise itinerary
 * @param {Object} params
 * @param {string} params.destinationId
 * @param {string} params.startDate - YYYY-MM-DD
 * @param {string} params.endDate - YYYY-MM-DD
 * @param {string[]} params.interests - ['food', 'adventure', 'nature', ...]
 * @param {Array} params.attractions - from Google Places API
 * @param {string} params.budgetTier - 'budget' | 'standard' | 'premium'
 * @returns {Array} Array of DayPlan objects
 */
export function generateItinerary(params) { ... }
```

**Day plan structure**:
```javascript
{
  day: 1,
  date: '2026-06-15',
  title: 'Arrival & First Impressions',
  activities: [
    {
      id: 'act_001',
      time: '10:00 AM',
      endTime: '10:30 AM',
      name: 'Arrive at Goa',
      type: 'transport',       // transport | attraction | food | shopping | hotel | rest
      description: 'Arrive at Dabolim Airport',
      cost: 0,
      icon: 'plane-landing',
      placeId: null
    },
    {
      id: 'act_002',
      time: '11:00 AM',
      endTime: '12:00 PM',
      name: 'Hotel Check-in',
      type: 'hotel',
      description: 'Check into hotel and freshen up',
      cost: 0,
      icon: 'bed'
    },
    {
      id: 'act_003',
      time: '12:30 PM',
      endTime: '1:30 PM',
      name: 'Lunch — Try Fish Curry Rice',
      type: 'food',
      description: 'Famous Goan fish curry at a local restaurant',
      cost: 250,
      icon: 'utensils'
    },
    // ... more activities
  ],
  dailyCost: 2500
}
```

**Generation logic**:
- **Day 1**: Arrival (transport time based on mode) → Hotel check-in → Lunch → 1-2 nearby attractions → Dinner
- **Middle days**: Breakfast (8-9 AM) → 2-3 attractions (based on interests, prioritize higher-rated) → Lunch (12:30-1:30) → 1-2 more attractions → Tea break (4 PM) → Evening activity (shopping/beach/market) → Dinner (7:30-8:30)
- **Last day**: Breakfast → Morning free time / last-minute shopping → Checkout (11 AM) → Departure
- **Food recommendations**: Insert dishes from `localFood[destId]` into meal slots
- **Cost per activity**: entry fees from `entryFees.js`, food costs from `localFood.js`, transport estimates
- **Break timings**: Add 30-min rest after every 2 activities
- **Total daily cost**: sum of all activity costs
- Assign unique `id` to each activity (e.g., `act_${dayNum}_${index}`)

### 9.2 — TimelineView (`src/components/itinerary/TimelineView.jsx`)

**Props**: `{ itinerary, editMode, onRemoveActivity, onAddActivity }`

**Renders**: Vertical timeline layout:
- Left side: time labels (10:00 AM, 11:00 AM, etc.)
- Center: vertical connecting line with dots at each activity
- Right side: activity cards
- Day separators: large heading "Day 1 — Arrival & First Impressions" + date

**CSS structure**:
```css
.timeline { position: relative; padding-left: 60px; }
.timeline__line { position: absolute; left: 30px; top: 0; bottom: 0; width: 2px; background: var(--border-light); }
.timeline__dot { width: 12px; height: 12px; border-radius: 50%; background: var(--primary); position: absolute; left: 25px; }
.timeline__card { margin-left: 20px; margin-bottom: 16px; }
```

### 9.3 — DayPlan (`src/components/itinerary/DayPlan.jsx`)

**Props**: `{ dayPlan, editMode, onRemoveActivity, expanded, onToggle }`

**Renders**:
- **Header** (clickable to expand/collapse):
  - "Day {n} — {title}" + date + chevron icon
  - Daily cost badge: "₹2,500"
  - Expand/collapse with height animation
- **Activity list** (when expanded):
  - Chronological `<ActivityItem />` components
  - Connected by timeline line
- **Daily expense summary** footer:
  - Food: ₹X, Attractions: ₹X, Transport: ₹X, Total: ₹X,XXX

### 9.4 — ActivityItem (`src/components/itinerary/ActivityItem.jsx`)

**Props**: `{ activity, editMode, onRemove }`

**Renders**:
- Icon based on `activity.type` (Lucide icons):
  - transport → Plane/Train/Car, attraction → MapPin, food → UtensilsCrossed, shopping → ShoppingBag, hotel → Bed, rest → Coffee
- Color-coded left border by type (transport=blue, food=orange, attraction=green, etc.)
- Time: "10:00 AM - 11:00 AM"
- Name (bold)
- Description (smaller, secondary text)
- Cost: "₹250" (right-aligned) or "Free"
- **Edit mode**: ❌ Remove button appears on hover/always visible
- Hover: slight background highlight

### 9.5 — ItineraryEditor (`src/components/itinerary/ItineraryEditor.jsx`)

**Props**: `{ onAdd }`

**Renders**: "Add Activity" button that opens a Modal with:
- **Form fields**:
  - Activity name (text input, required)
  - Time (time input, required)
  - Category dropdown: Attraction, Food, Shopping, Transport, Hotel, Rest, Other
  - Estimated cost (number input, ₹)
  - Notes/description (textarea, optional)
  - Day selector (which day to add to)
- "Add to Itinerary" button → calls `onAdd(activity)`

### 9.6 — DailyExpense (`src/components/itinerary/DailyExpense.jsx`)

**Props**: `{ dayPlan }`

**Renders** a summary card:
- Categorized costs: Food ₹X, Attractions ₹X, Transport ₹X, Other ₹X
- **Total for day**: ₹X,XXX (bold)
- Small horizontal bar chart showing proportion per category

### 9.7 — ItineraryPage (`src/pages/ItineraryPage.jsx`)

**Route**: `/trip/:tripId/itinerary`
**Auth**: Protected

**Layout**:
1. Page header: "Your Itinerary — [Destination]" with Calendar icon
2. **Auto-Generate button**: If no itinerary exists → "Generate Itinerary ✨" button
   - Calls `generateItinerary()` with trip data + fetched attractions
   - Shows loading spinner during generation
   - Saves result to trip's `itinerary` field in Supabase
3. **Edit Mode toggle**: Switch button "Edit Mode" → enables remove buttons and add activity
4. **Timeline view**: `<TimelineView />` with all day plans
5. **Add Activity**: `<ItineraryEditor />` (visible in edit mode)
6. **Actions bar** (bottom):
   - "Save Changes" button → updates `itinerary` in Supabase
   - "Print Itinerary" button → `window.print()` with print-optimized CSS
   - "View Budget" → navigates to `/budget`
7. **Right sidebar** (desktop) or bottom section (mobile):
   - Trip summary: dates, travelers, total itinerary cost
   - Daily expense breakdowns

**Print styles** (`@media print`):
- Hide navbar, footer, buttons
- Show clean timeline with all days expanded
- Page breaks between days

### 9.8 — Itinerary Styles (`src/styles/itinerary.css`)

- Timeline layout (line, dots, cards)
- Day plan expand/collapse animation
- Activity cards with type-colored left borders
- Edit mode button styles
- Print media query
- Responsive: single column on mobile, sidebar collapses to bottom section

---

### 9.9 — BudgetCalculatorPage (`src/pages/BudgetCalculatorPage.jsx`)

**Route**: `/budget`
**Auth**: Protected

**Layout**:
1. Page header: "Budget Calculator" with Calculator icon
2. **Input section** (if no active trip):
   - Destination dropdown
   - Number of days
   - Number of travelers
   - Budget tier (Budget/Standard/Premium)
   - Transport mode dropdown
   - "Calculate" button
3. **If active trip exists**: Pre-fill from trip data, allow modifications
4. **Breakdown section** — category rows with editable amounts:
   - ✈️ Transport: ₹X,XXX — [Edit]
   - 🏨 Accommodation: ₹X,XXX (X nights × ₹X × X rooms)
   - 🍽️ Food: ₹X,XXX (₹X/day × X days × X people)
   - 🎫 Attractions: ₹X,XXX
   - 🛍️ Shopping: ₹X,XXX
   - 🚗 Local Transport: ₹X,XXX
   - 🛡️ Emergency (10%): ₹X,XXX
5. **Doughnut chart** (same as BudgetBreakdown from Phase 7 but larger)
6. **Summary cards** (3 cards):
   - Total Budget: ₹XX,XXX
   - Per Person: ₹XX,XXX
   - Daily Average: ₹X,XXX
7. **Savings Tips panel**:
   - "Travel by train instead of flight → Save ₹X,XXX"
   - "Stay in budget hotels → Save ₹X,XXX"
   - "Cook/eat street food → Save ₹X,XXX"
   - Compare Budget vs Standard vs Premium total costs
8. **Trip duration breakdown**:
   - Travel time: Xh (outbound + return)
   - Sightseeing: ~X hours
   - Hotel stay: X nights
   - Total: X days

---

### 9.10 — ExpenseForm (`src/components/expense/ExpenseForm.jsx`)

**Props**: `{ tripId, onExpenseAdded }`

**Renders**:
- **Category** dropdown/select with icons:
  - 🍽️ Food, 🚗 Transport, 🏨 Hotel, 🛍️ Shopping, 📋 Miscellaneous
- **Amount** input: ₹ prefix, number input
- **Date** picker: defaults to today
- **Description** text input (optional): "Lunch at beach cafe"
- **"Add Expense"** button (accent variant)
- On submit: insert into Supabase `expenses` table, call `onExpenseAdded()` to refresh list
- Success: brief green toast/notification

### 9.11 — ExpenseList (`src/components/expense/ExpenseList.jsx`)

**Props**: `{ expenses, onDelete }`

**Renders**:
- **Category filter pills** at top: All, Food, Transport, Hotel, Shopping, Misc
- **Expense cards** sorted by date (newest first):
  - Category icon (colored) + description + amount (₹ bold)
  - Date (small, secondary text)
  - Delete button (trash icon, appears on hover) → confirmation → calls `onDelete(expenseId)`
- Empty state: "No expenses recorded yet" with illustration

### 9.12 — ExpenseChart (`src/components/expense/ExpenseChart.jsx`)

**Props**: `{ expenses }`

**Renders two Chart.js charts side by side** (stacked on mobile):

1. **Doughnut chart** — "Expenses by Category":
   - Aggregate expenses by category
   - Colors: Food=orange, Transport=blue, Hotel=purple, Shopping=pink, Misc=gray
   - Center text: Total spent ₹XX,XXX
   - Legend below chart

2. **Bar chart** — "Daily Spending":
   - X-axis: dates
   - Y-axis: ₹ amount
   - Bars colored by category (stacked bar chart)
   - Shows which days had highest spending

Use Chart.js with `react-chartjs-2`:
```jsx
import { Doughnut, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend)
```

### 9.13 — BudgetVsActual (`src/components/expense/BudgetVsActual.jsx`)

**Props**: `{ plannedBudget, expenses }`

**Renders**:
- **Overall progress bar** at top:
  - "₹8,500 of ₹25,000 spent" with progress fill
  - Color: green (<60%), yellow (60-85%), red (>85%)
- **Per-category comparison** (5 rows):
  - Category icon + name
  - Two bars side by side: Planned (gray/light) vs Actual (colored)
  - Difference text: "₹500 under" (green) or "₹300 over" (red)
- **Remaining budget** card:
  - "₹16,500 remaining" (large text)
  - "₹2,357/day remaining" (based on remaining days)

### 9.14 — ExpenseTrackerPage (`src/pages/ExpenseTrackerPage.jsx`)

**Route**: `/expenses`
**Auth**: Protected

**Layout**:
1. Page header: "Expense Tracker" with Receipt icon
2. **Trip selector** dropdown at top: user's trips from Supabase
   - "Select a trip to track expenses"
   - Shows: destination name + dates
3. **Add expense section**: `<ExpenseForm />`
4. **Expense list section**: `<ExpenseList />`
5. **Charts section**: `<ExpenseChart />`
6. **Budget vs Actual section**: `<BudgetVsActual />`
7. **Daily spending summary**: cards for each day with total spent

**Data fetching**:
- On trip select: fetch all expenses for that trip from Supabase
- `supabase.from('expenses').select('*').eq('trip_id', tripId).order('expense_date', { ascending: false })`
- Also fetch trip's `estimated_budget` for Budget vs Actual comparison

### 9.15 — Expense Styles (`src/styles/expense.css`)

- Expense form: inline layout (category + amount + date + description + button in one row on desktop)
- Expense cards: left border colored by category
- Chart containers: equal height, side by side
- Budget vs actual bars
- Responsive: stack everything vertically on mobile

---

## Verification

1. **Itinerary generation**:
   - Navigate to `/trip/:tripId/itinerary` → click "Generate Itinerary"
   - Day 1 starts with arrival, ends with dinner
   - Middle days have 3-4 attractions + meals
   - Last day has checkout + departure
   - Each activity has time, name, cost, type icon
2. **Itinerary editing**:
   - Toggle edit mode → remove buttons appear
   - Remove an activity → it disappears
   - Add activity via modal → appears in correct day
   - Save → updates Supabase
3. **Print**: Click print → clean layout without nav/footer
4. **Budget calculator**:
   - Select destination + params → shows breakdown + chart
   - Total = sum of all categories + buffer
   - Savings tips show correct differences between tiers
5. **Expense tracker**:
   - Select trip → add expense → appears in list
   - Delete expense → removed from list + Supabase
   - Charts update with new data
   - Budget vs actual shows correct comparison
   - Category filter works on expense list
6. All pages responsive on mobile
7. Dark mode: charts and cards look correct

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `src/utils/itineraryGenerator.js` | Auto-generate day-wise itinerary |
| `src/components/itinerary/TimelineView.jsx` | Vertical timeline layout |
| `src/components/itinerary/DayPlan.jsx` | Expandable day section |
| `src/components/itinerary/ActivityItem.jsx` | Single activity card |
| `src/components/itinerary/ItineraryEditor.jsx` | Add activity modal |
| `src/components/itinerary/DailyExpense.jsx` | Per-day cost summary |
| `src/pages/ItineraryPage.jsx` | Full itinerary page |
| `src/styles/itinerary.css` | Itinerary styles |
| `src/pages/BudgetCalculatorPage.jsx` | Standalone budget calculator |
| `src/components/expense/ExpenseForm.jsx` | Add expense form |
| `src/components/expense/ExpenseList.jsx` | Filterable expense list |
| `src/components/expense/ExpenseChart.jsx` | Doughnut + bar charts |
| `src/components/expense/BudgetVsActual.jsx` | Planned vs actual comparison |
| `src/pages/ExpenseTrackerPage.jsx` | Full expense tracker page |
| `src/styles/expense.css` | Expense tracker styles |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 9 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 9 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 10 is being started next, change Phase 10 status to `🟡 In Progress`

---

## What Comes Next

**Phase 10**: Dashboard, Saved Trips & Search — user dashboard, favorites, trip comparison, global search.
