# Phase 8: Destination Explorer & Recommendations

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, Vanilla CSS, Google Places API, Wikipedia API, Lucide React

### Current Project State (After Phase 7)
- Trip planner: 4-step form wizard → creates trip → saves to Supabase
- Trip results page: Overview, Route Map (Google Maps), Transport options, Budget breakdown (Chart.js)
- TripContext for state management + Supabase CRUD
- All API wrappers: `placesApi.js`, `directionsApi.js`, `wikiApi.js`, `weatherApi.js`
- All local data: `destinations.js`, `entryFees.js`, `localFood.js`, `souvenirs.js`, `safety.js`, `transport.js`, `crowd.js`
- Google Maps loaded with `@react-google-maps/api`
- `usePlaces` hook for fetching/caching nearby places

### Key APIs Used in This Phase
- `searchNearbyPlaces(lat, lng, 'tourist_attraction')` → attractions
- `searchNearbyPlaces(lat, lng, 'restaurant')` → restaurants
- `searchNearbyPlaces(lat, lng, 'lodging')` → hotels
- `searchNearbyPlaces(lat, lng, 'shopping_mall')` → shopping
- `getPlaceDetails(placeId)` → full details, reviews, photos, hours
- `getWikiSummary(name)` → descriptions for attractions
- Local data: `entryFees[destId]`, `localFood[destId]`, `souvenirs[destId]`

---

## What This Phase Builds

Four destination-specific pages — Explorer (attractions), Food Guide, Shopping Guide, and Accommodation — all powered by Google Places API for real-time data merged with curated local data for India-specific info.

---

## Tasks

### 8.1 — CategoryFilter (`src/components/explorer/CategoryFilter.jsx`)

**Props**: `{ categories, activeCategory, onChange }`

**Renders**: Horizontal scrollable row of category pill buttons:
- All (default), Historical 🏛️, Nature 🌿, Religious 🕉️, Entertainment 🎭, Adventure 🏔️, Shopping 🛍️
- Active pill: filled primary background, white text
- Inactive: outline style
- On mobile: horizontally scrollable with hidden scrollbar (`overflow-x: auto`)
- Click → calls `onChange(categoryId)`

**Filtering logic**: Map Google Places `types` to categories:
- Historical: `museum`, `church`, `hindu_temple`, `mosque`
- Nature: `park`, `natural_feature`, `zoo`
- Religious: `hindu_temple`, `mosque`, `church`, `place_of_worship`
- Entertainment: `amusement_park`, `movie_theater`, `night_club`
- Adventure: `campground`, `stadium`
- Shopping: `shopping_mall`, `store`, `market`
- "All" shows everything

### 8.2 — AttractionCard (`src/components/explorer/AttractionCard.jsx`)

**Props**: `{ place, entryFee, onViewDetails }`

- `place`: object from `searchNearbyPlaces` (name, rating, photos, vicinity, types)
- `entryFee`: matched entry from `entryFees.js` (optional)

**Renders** using `<Card>` component:
- Image: first photo from Google Places (use `photos[0]`), fallback placeholder
- Category badge (top-right): mapped from `types` → "Historical", "Nature", etc.
- Name (bold, truncate if long)
- Rating: `<Rating value={place.rating} count={place.userRatingsTotal} />`
- Entry fee: "₹50 (Indian) / ₹1,100 (Foreign)" from local data, or "Free Entry" or "Fee info N/A"
- Vicinity/address (1 line, truncated)
- Open status: green "Open Now" or red "Closed" badge (from `place.openNow`)
- "View Details" button
- Hover: card lifts (using `.card--hover`)

### 8.3 — AttractionDetail (`src/components/explorer/AttractionDetail.jsx`)

**Props**: `{ placeId, destinationId, isOpen, onClose }`

**Renders** inside a `<Modal>`:
1. Fetches full details using `getPlaceDetails(placeId)` on open
2. Fetches Wikipedia summary using `getWikiSummary(place.name)`
3. **Loading state**: skeleton loader while fetching

**Content**:
- **Photo gallery**: horizontal scrollable row of place photos
- **Title + rating**: name, stars, review count, category badge
- **Wikipedia description**: 2-3 sentence summary (or "No description available")
- **Details grid** (2 columns):
  - 📍 Address
  - ⏰ Opening hours (weekday list from Place Details)
  - 💰 Entry fee (from `entryFees.js`)
  - ⏱️ Estimated visit: "1-2 hours" (hardcoded estimate based on type)
  - 📞 Phone (if available)
  - 🌐 Website link (if available)
- **Reviews**: top 3 Google reviews (author, rating, text)
- **"Add to Itinerary"** button (saves to active trip context — functional in Phase 9)
- **Google Maps link**: "View on Google Maps" → opens `place.googleMapsUrl`

### 8.4 — NearbyPlaces (`src/components/explorer/NearbyPlaces.jsx`)

**Props**: `{ lat, lng, excludePlaceId, limit }`

**Renders**:
- "You Might Also Like" heading
- Fetches `searchNearbyPlaces(lat, lng, 'tourist_attraction', 3000)` (3km radius)
- Filters out `excludePlaceId` (current attraction)
- Shows 4-6 small cards in horizontal scrollable row:
  - Small image, name, rating, distance (calculated from coordinates)

### 8.5 — ExplorerPage (`src/pages/ExplorerPage.jsx`)

**Route**: `/explore/:destinationId`
**Auth**: Not required (public page)

**Layout**:
1. **Destination header banner**:
   - Background: destination image from `destinations.js` with gradient overlay
   - Destination name (large), state
   - Wikipedia description (first 2 sentences from `getWikiSummary`)
   - Quick stats row: ⭐ Rating, 🛡️ Safety badge, 📅 Best months
2. **Category filter bar**: `<CategoryFilter />`
3. **Loading state**: skeleton cards while Google Places API loads
4. **Attractions grid**: 
   - 3 columns desktop, 2 tablet, 1 mobile
   - `<AttractionCard />` for each place from `usePlaces(lat, lng, 'tourist_attraction')`
   - Filter by selected category
5. **Attraction detail modal**: `<AttractionDetail />` opens when card is clicked
6. **Nearby places section**: `<NearbyPlaces />` at bottom (for the destination overall)

**Data flow**:
```
destinationId from URL params
  → lookup in destinations.js → get coords
  → usePlaces(lat, lng, 'tourist_attraction') → get places from Google
  → merge with entryFees.js for entry fee info
  → display in grid
```

### 8.6 — Explorer Styles (`src/styles/explorer.css`)

- Destination header banner: full-width, 300px height, gradient overlay, centered text
- Category filter: horizontal scroll, pill buttons
- Attractions grid: responsive CSS grid
- Attraction card: image aspect ratio, hover lift
- Detail modal: photo gallery scroll, details grid
- Responsive breakpoints

---

### 8.7 — MustTrySection (`src/components/food/MustTrySection.jsx`)

**Props**: `{ destinationId }`

**Renders**:
- "Must Try in [Destination]" heading with fork-knife icon
- Fetches dishes from `localFood[destinationId]` where `mustTry === true`
- Large featured cards for each must-try dish:
  - Dish name (bold), description, estimated cost "~₹250"
  - Veg badge (green 🟢) or Non-veg badge (red 🔴)
  - Gradient background accent per card

### 8.8 — FoodCard (`src/components/food/FoodCard.jsx`)

**Props**: `{ place }` — from Google Places API (type: restaurant/cafe)

**Renders** using `<Card>`:
- Photo from Google Places
- Restaurant name
- Rating stars + review count
- Price level: ₹ (1), ₹₹ (2), ₹₹₹ (3), ₹₹₹₹ (4) — from `place.priceLevel`
- Cuisine type (from `types`: indian_restaurant, chinese_restaurant, etc.)
- Open/closed badge
- Vicinity (address)

### 8.9 — FoodGuidePage (`src/pages/FoodGuidePage.jsx`)

**Route**: `/food/:destinationId`
**Auth**: Not required

**Layout**:
1. Page header: "Food Guide — [Destination]" with UtensilsCrossed icon
2. **Must Try section**: `<MustTrySection />` — curated local dishes (from `localFood.js`)
3. **Filter pills**: All, Veg Only, Non-Veg, Cafes
4. **Restaurants section**: "Popular Restaurants"
   - `usePlaces(lat, lng, 'restaurant')` → `<FoodCard />` grid
5. **Cafes section**: "Cafes & Tea Houses"
   - `usePlaces(lat, lng, 'cafe')` → `<FoodCard />` grid
6. **Daily food budget** card at bottom:
   - Budget: ₹500/day, Standard: ₹1,000/day, Premium: ₹2,500/day

---

### 8.10 — ShoppingCard (`src/components/shopping/ShoppingCard.jsx`)

**Props**: `{ place, souvenirItems }`

**Renders**:
- Photo from Google Places
- Market/mall name, rating
- "What to buy here" — list from `souvenirs.js` if matched by destination
- Open/closed badge

### 8.11 — ShoppingGuidePage (`src/pages/ShoppingGuidePage.jsx`)

**Route**: `/shopping/:destinationId`
**Auth**: Not required

**Layout**:
1. Page header: "Shopping Guide — [Destination]" with ShoppingBag icon
2. **What to Buy section**: from `souvenirs[destinationId]`
   - Cards: item name, description, estimated price range, category badge
3. **Shopping areas** (from Google Places `shopping_mall` + `market`):
   - Grid of `<ShoppingCard />` components
4. **Shopping budget estimator**:
   - Budget: ₹500, Standard: ₹2,000, Premium: ₹5,000

---

### 8.12 — HotelCard (`src/components/accommodation/HotelCard.jsx`)

**Props**: `{ place }`

**Renders**:
- Photo from Google Places
- Hotel name
- Type badge: map from Google types → "Hotel", "Resort", "Hostel", "Guest House"
- Rating + review count
- Price level indicator (₹-₹₹₹₹)
- Facilities icons: parse from Google Place types (parking, spa, pool, wifi — if available)
- Vicinity/address
- "View Details" button → opens Place Details modal

### 8.13 — HotelFilter (`src/components/accommodation/HotelFilter.jsx`)

**Props**: `{ filters, onChange, onClear }`

Uses `<FilterPanel>` with:
- **Budget tier**: Radio — ₹ Budget, ₹₹ Mid-range, ₹₹₹ Upscale, ₹₹₹₹ Luxury
- **Rating**: Radio — 3+ stars, 4+ stars, 4.5+ stars
- **Sort by**: Rating (high to low), Price (low to high)

### 8.14 — AccommodationSummary (`src/components/accommodation/AccommodationSummary.jsx`)

**Props**: `{ pricePerNight, nights, rooms, travelers }`

**Renders**:
- Calculator card:
  - "Estimated Accommodation Cost"
  - Price per night: ₹X,XXX
  - Nights: X | Rooms: X
  - **Total: ₹XX,XXX** (pricePerNight × nights × rooms)
  - Note: "Prices are estimated based on Google data"

### 8.15 — AccommodationPage (`src/pages/AccommodationPage.jsx`)

**Route**: `/accommodation/:destinationId`
**Auth**: Not required

**Layout**:
1. Page header: "Stay in [Destination]" with Bed icon
2. Two-column layout (desktop): Filter sidebar (left, 280px) + Hotel grid (right)
3. `<HotelFilter />` sidebar
4. `usePlaces(lat, lng, 'lodging')` → sorted/filtered → `<HotelCard />` grid
5. `<AccommodationSummary />` sticky card at bottom
6. Mobile: filter as collapsible top section, cards full width

---

## Verification

1. **Explorer page** (`/explore/goa`):
   - Header banner shows Goa image, name, Wikipedia description
   - Category filter pills render, "All" active by default
   - Attraction cards load from Google Places API (loading skeleton shown first)
   - Cards show real photos, names, ratings from Google
   - Entry fees shown where available from local data
   - Click card → detail modal with full info + Wikipedia description + reviews
   - Category filter narrows results
2. **Food page** (`/food/goa`):
   - Must Try section shows Goan dishes from `localFood.js`
   - Restaurant cards load from Google Places API
   - Cafe section loads separately
   - Veg/Non-veg filter works
3. **Shopping page** (`/shopping/jaipur`):
   - What to Buy section shows items from `souvenirs.js`
   - Shopping area cards from Google Places API
4. **Accommodation page** (`/accommodation/goa`):
   - Hotel cards from Google Places API
   - Filter sidebar works (price, rating)
   - Accommodation cost calculator shows correct totals
5. All pages responsive on mobile
6. Dark mode: all pages look correct

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `src/components/explorer/CategoryFilter.jsx` | Category pill filter bar |
| `src/components/explorer/AttractionCard.jsx` | Attraction card with Google Places data |
| `src/components/explorer/AttractionDetail.jsx` | Full detail modal with Wikipedia + Google |
| `src/components/explorer/NearbyPlaces.jsx` | Nearby recommendations |
| `src/pages/ExplorerPage.jsx` | Full explorer page |
| `src/styles/explorer.css` | Explorer page styles |
| `src/components/food/MustTrySection.jsx` | Curated must-try dishes |
| `src/components/food/FoodCard.jsx` | Restaurant card |
| `src/pages/FoodGuidePage.jsx` | Food guide page |
| `src/components/shopping/ShoppingCard.jsx` | Shopping area card |
| `src/pages/ShoppingGuidePage.jsx` | Shopping guide page |
| `src/components/accommodation/HotelCard.jsx` | Hotel card |
| `src/components/accommodation/HotelFilter.jsx` | Hotel filter panel |
| `src/components/accommodation/AccommodationSummary.jsx` | Cost calculator |
| `src/pages/AccommodationPage.jsx` | Accommodation page |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 8 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 8 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 9 is being started next, change Phase 9 status to `🟡 In Progress`

---

## What Comes Next

**Phase 9**: Itinerary, Budget Calculator & Expense Tracker — auto-generated day-wise itineraries, comprehensive budget tool, and expense tracking with charts.
