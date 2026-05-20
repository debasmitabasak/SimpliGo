# Phase 4: Home Page

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, React Router v6, Vanilla CSS, Supabase, Google Maps API, Lucide React icons, Google Fonts (Outfit + Inter)

### Current Project State (After Phase 3)
- Vite + React running with all dependencies
- Complete CSS design system (variables, animations, component styles)
- Dark/light mode via `ThemeContext`
- Layout components: `Navbar` (responsive, hamburger menu, dark mode toggle), `Footer` (4-column), `PageWrapper`
- Common components: `Button`, `Card`, `Modal`, `SearchBar`, `Badge`, `Rating`, `ProgressBar`, `Tabs`, `Loader`, `FilterPanel`
- Hook: `useDebounce`
- Routing skeleton with 17 routes

### Available Components to Use
- `<Button variant="primary" size="lg" icon={ArrowRight}>Start Planning</Button>`
- `<Card image={url} hover glass badge={<Badge>Popular</Badge>}>...</Card>`
- `<Rating value={4.5} count={230} />`
- `<Badge variant="success">Safe</Badge>`
- `<Loader variant="skeleton" />`

---

## What This Phase Builds

The complete home/landing page — the first thing users see. Must be visually stunning. Contains 7 sections: Hero, Search Trip, Popular Destinations, Travel Categories, Inspiration Cards, Weather Highlights, and Testimonials.

---

## Tasks

### 4.1 — Generate Travel Images

Use the image generation tool to create:
1. **Hero banner**: Stunning panoramic Indian travel landscape — blend of mountains, beaches, and ancient architecture with warm golden-hour lighting. Wide format (1920x800).
2. **Destination images** (at least 6):
   - Goa — tropical beach with palm trees and colorful boats
   - Jaipur — Hawa Mahal or Amber Fort with warm tones
   - Manali — snow-capped Himalayan mountains with pine forests
   - Kerala — serene backwaters with houseboat
   - Varanasi — ghats along the Ganges at sunrise
   - Udaipur — Lake Pichola with palace reflection
3. **Category icons** (optional — can use Lucide icons instead)

Save to `public/images/` directory.

### 4.2 — Destinations Data (`src/data/destinations.js`)

```javascript
export const destinations = [
  {
    id: 'goa',
    name: 'Goa',
    state: 'Goa',
    coords: [15.2993, 74.124],
    description: 'Sun-kissed beaches, vibrant nightlife, and Portuguese heritage along India\'s western coast.',
    image: '/images/goa.jpg',       // generated image
    rating: 4.6,
    reviewCount: 12500,
    bestMonths: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    tags: ['beach', 'nightlife', 'adventure', 'romantic', 'budget'],
    avgDailyBudget: { budget: 1500, standard: 3500, premium: 8000 },
    travelCategories: ['adventure', 'romantic', 'solo', 'budget']
  },
  // ... 14 more destinations (Jaipur, Manali, Varanasi, Kerala, Udaipur, 
  //     Rishikesh, Agra, Shimla, Darjeeling, Hyderabad, Mysore, Ooty, 
  //     Andaman, Leh-Ladakh)
]

export const sourceCities = [
  { name: 'Delhi', coords: [28.6139, 77.2090] },
  { name: 'Mumbai', coords: [19.0760, 72.8777] },
  { name: 'Bangalore', coords: [12.9716, 77.5946] },
  { name: 'Hyderabad', coords: [17.3850, 78.4867] },
  { name: 'Chennai', coords: [13.0827, 80.2707] },
  { name: 'Kolkata', coords: [22.5726, 88.3639] },
  { name: 'Pune', coords: [18.5204, 73.8567] },
  { name: 'Ahmedabad', coords: [23.0225, 72.5714] }
]
```

Include ALL 15 destinations with complete data. Each destination needs:
- Unique `id` (lowercase, URL-safe)
- `coords` (accurate latitude, longitude)
- Descriptive `description` (1-2 sentences)
- Realistic `avgDailyBudget` in ₹
- Relevant `tags` and `travelCategories`
- Appropriate `bestMonths`
- Realistic `rating` (4.0-4.8 range)

### 4.3 — Testimonials Data (`src/data/testimonials.js`)

```javascript
export const testimonials = [
  {
    id: 1,
    name: 'Ananya Sharma',
    initials: 'AS',
    color: '#3B82F6',
    rating: 5,
    destination: 'Goa',
    travelType: 'Friends',
    review: 'SimpliGo made planning our Goa trip so effortless! The budget estimates were surprisingly accurate and the itinerary suggestions saved us hours of research.'
  },
  // ... 6-7 more testimonials with diverse names, destinations, travel types
]
```

### 4.4 — Categories Data (`src/data/categories.js`)

```javascript
export const travelCategories = [
  {
    id: 'adventure',
    name: 'Adventure',
    description: 'Thrilling experiences from trekking to water sports',
    icon: 'Mountain',       // Lucide icon name
    color: 'hsl(0, 80%, 55%)',
    gradient: 'linear-gradient(135deg, hsl(0, 80%, 55%), hsl(30, 90%, 55%))'
  },
  {
    id: 'family',
    name: 'Family',
    description: 'Kid-friendly destinations for the whole family',
    icon: 'Users',
    color: 'hsl(210, 80%, 55%)',
    gradient: 'linear-gradient(135deg, hsl(210, 80%, 55%), hsl(240, 70%, 60%))'
  },
  // solo, romantic, budget, spiritual (6 total)
]
```

### 4.5 — HeroSection (`src/components/home/HeroSection.jsx`)

**Renders**:
- Full viewport height section (`100vh`) with hero image as background
- Dark gradient overlay: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))`
- Centered text content:
  - Animated heading: "Explore India, Your Way" (`.animate-fade-in-up`)
  - Animated subtitle: "Plan your perfect trip with smart suggestions, real-time weather, and budget tracking" (`.animate-fade-in-up .stagger-2`)
  - CTA Button: `<Button variant="accent" size="lg" icon={ArrowRight}>Start Planning</Button>` (navigates to `/plan`)
- Scroll-down indicator at bottom: bouncing chevron-down icon
- The heading should have a gradient or accent color on "India" word

### 4.6 — SearchTrip (`src/components/home/SearchTrip.jsx`)

**Renders**:
- Glassmorphism card (`.card--glass`) positioned overlapping hero bottom or directly below
- Form fields in a horizontal row (stacks vertical on mobile):
  - **From**: `<select>` with source cities from `sourceCities` data
  - **To**: `<select>` with destinations from `destinations` data
  - **Start Date**: `<input type="date">`
  - **End Date**: `<input type="date">`
  - **Travelers**: Number input with +/- buttons (min 1, max 10)
  - **CTA**: `<Button variant="accent">Plan My Trip</Button>`
- On submit: Navigate to `/plan` with query params or state (`useNavigate`)
- All inputs use `.input` CSS class

### 4.7 — PopularDestinations (`src/components/home/PopularDestinations.jsx`)

**Renders**:
- Section title: "Popular Destinations"
- Subtitle: "Discover India's most loved travel spots"
- Responsive grid: 4 columns desktop, 2 tablet, 1 mobile
- For top 8 destinations (sorted by rating), render destination cards:
  - `<Card>` with destination image, hover effect
  - Overlay at bottom: destination name, state, rating stars
  - Badge: price range (e.g., "From ₹1,500/day")
  - Click → navigate to `/explore/${destination.id}`
- "View All Destinations" link at bottom

### 4.8 — TravelCategories (`src/components/home/TravelCategories.jsx`)

**Renders**:
- Section title: "How Do You Want to Travel?"
- Subtitle: "Choose your travel style"
- 6-card grid (3×2 desktop, 2×3 tablet, 1 column mobile)
- Each card:
  - Lucide icon (from category data) with gradient background circle
  - Category name (bold)
  - Short description
  - Hover: slight scale up + shadow + gradient background fill
  - Click: future functionality (Phase 10 — filter destinations)

### 4.9 — Testimonials (`src/components/home/Testimonials.jsx`)

**Renders**:
- Section title: "What Travelers Say"
- Subtitle: "Real experiences from SimpliGo users"
- 3-column grid (1 column mobile)
- Each testimonial card:
  - Quote icon (Lucide `Quote`) at top with primary-50 color
  - Review text (italic)
  - Bottom row: colored initials circle (avatar), name, destination, rating stars
  - Card has subtle glass effect

### 4.10 — WeatherHighlights (`src/components/home/WeatherHighlights.jsx`)

**Renders**:
- Section title: "Weather Right Now"
- Subtitle: "Check conditions at popular destinations"
- 4 cards in a row for: Goa, Jaipur, Manali, Kerala
- Each card: destination name, weather icon (static for now — ☀️/⛅/🌧️), temperature, condition text, "Best time: Nov-Feb" tag
- **Note**: Uses static placeholder data for now. Will connect to Open-Meteo API in Phase 11.

### 4.11 — InspirationCards (`src/components/home/InspirationCards.jsx`)

**Renders**:
- Section title: "Get Inspired"
- 3 large image cards (or 2×2 grid):
  - Card 1: "Beach Paradise in Goa" — ₹8,000 for 3 days
  - Card 2: "Royal Heritage of Rajasthan" — ₹12,000 for 4 days
  - Card 3: "Mountain Escape to Manali" — ₹10,000 for 5 days
- Each card: large background image, gradient overlay, text at bottom (title, price), "Explore" button
- Hover: image zooms slightly (CSS transform: scale(1.05)), overlay darkens

### 4.12 — HomePage (`src/pages/HomePage.jsx`)

**Assembles all sections in order**:
```jsx
<>
  <HeroSection />
  <SearchTrip />
  <PopularDestinations />
  <TravelCategories />
  <InspirationCards />
  <WeatherHighlights />
  <Testimonials />
</>
```

**Features**:
- Each section gets a `ref` and uses IntersectionObserver for scroll-triggered `.animate-fade-in-up`
- SEO: `document.title = 'SimpliGo — Smart AI Travel Planner'`
- Don't wrap in PageWrapper (hero is full-width, no top padding)

**Scroll animation implementation**:
```jsx
// Create a custom hook or inline useEffect
// When section enters viewport (threshold 0.1), add animation class
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-fade-in-up')
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.1 })
```

Each section wrapper should start with `opacity: 0` and gain `animate-fade-in-up` when scrolled into view.

### 4.13 — Home Page Styles (`src/styles/home.css`)

Create comprehensive styles for all home page sections. Import in `HomePage.jsx`.

Key style needs:
- Hero: full-height, background-size cover, gradient overlay, centered text, responsive font sizes
- Search: glass card, horizontal form layout, responsive stacking
- Destinations: grid layout, card image with overlay text
- Categories: grid, icon circles with gradients, hover effects
- Inspiration: large cards with image backgrounds, text overlay positioning
- Weather: small cards in a row
- Testimonials: card layout, quote styling, avatar circles
- All sections: consistent vertical spacing using `.section` class

### 4.14 — Update App.jsx

- Import `HomePage` and replace the placeholder for route `/`
- Add Navbar and Footer to the layout (render around `<Routes>`)

```jsx
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* ...other routes... */}
        </Routes>
      </main>
      <Footer />
    </ThemeProvider>
  )
}
```

---

## Verification

1. Navigate to `/` — full home page loads with all 7 sections
2. Hero: stunning background, animated text, CTA button works
3. Search: form fields render, "Plan My Trip" navigates to `/plan`
4. Destinations: 8 cards with images, ratings, hover effects, clickable
5. Categories: 6 icon cards with hover animations
6. Testimonials: 3+ review cards with avatars and ratings
7. Weather: 4 weather cards (static data OK)
8. Inspiration: 3 image cards with hover zoom effect
9. Scroll down: sections fade in as they enter viewport
10. Dark mode: toggle → all sections look correct
11. Mobile (375px): all sections stack properly, hamburger menu works
12. Tablet (768px): grid adjusts to 2 columns

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `public/images/hero.jpg` | Hero banner image (generated) |
| `public/images/goa.jpg` (×6) | Destination card images (generated) |
| `src/data/destinations.js` | 15 Indian destinations + 8 source cities |
| `src/data/testimonials.js` | 6-8 user testimonials |
| `src/data/categories.js` | 6 travel categories |
| `src/components/home/HeroSection.jsx` | Full-viewport hero with animated text |
| `src/components/home/SearchTrip.jsx` | Glassmorphism trip search form |
| `src/components/home/PopularDestinations.jsx` | Destination cards grid |
| `src/components/home/TravelCategories.jsx` | Travel category icon grid |
| `src/components/home/Testimonials.jsx` | User review cards |
| `src/components/home/WeatherHighlights.jsx` | Weather preview cards |
| `src/components/home/InspirationCards.jsx` | Trip inspiration image cards |
| `src/pages/HomePage.jsx` | Complete home page assembly |
| `src/styles/home.css` | All home page styles |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 4 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 4 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 5 is being started next, change Phase 5 status to `🟡 In Progress`

---

## What Comes Next

**Phase 5**: Authentication & User Profile — Supabase auth (login, register, reset password), protected routes, profile page.
