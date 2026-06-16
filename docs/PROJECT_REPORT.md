# SimpliGo — Smart AI Travel Planner
## Comprehensive Project Report

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Objectives](#2-objectives)
3. [System Requirements](#3-system-requirements)
4. [Technology Stack](#4-technology-stack)
5. [System Architecture](#5-system-architecture)
6. [Database Design](#6-database-design)
7. [Module Descriptions](#7-module-descriptions)
8. [Algorithm Design](#8-algorithm-design)
9. [API Integrations](#9-api-integrations)
10. [User Interface Design](#10-user-interface-design)
11. [File Structure & Codebase Statistics](#11-file-structure--codebase-statistics)
12. [Data Dictionary](#12-data-dictionary)
13. [Security Implementation](#13-security-implementation)
14. [Testing & Verification](#14-testing--verification)
15. [Deployment](#15-deployment)
16. [Future Enhancements](#16-future-enhancements)
17. [Conclusion](#17-conclusion)

---

## 1. Introduction

### 1.1 Project Overview

**SimpliGo** is a full-stack, production-ready web application designed to simplify travel planning across India. It combines real-time API data with curated local datasets to provide an intelligent, all-in-one travel planning experience covering destination discovery, route mapping, budget estimation, itinerary generation, expense tracking, weather forecasting, safety information, and crowd prediction.

### 1.2 Problem Statement

Travelers in India face multiple challenges:
- Scattered information across dozens of websites for hotels, transport, attractions, and food
- No unified tool for budget estimation that accounts for Indian-specific cost categories
- Difficulty assessing safety, crowd levels, and seasonal weather for unfamiliar destinations
- Manual itinerary creation that doesn't account for optimal timing and local insights
- No integrated expense tracking tied to specific trips

SimpliGo addresses all these problems in a single, cohesive platform.

### 1.3 Scope

The project covers **15 Indian destinations** across diverse geographies and cultural regions:

| # | Destination | State | Category | Rating |
|---|------------|-------|----------|--------|
| 1 | Goa | Goa | Beach, Nightlife, Adventure | 4.6 |
| 2 | Jaipur | Rajasthan | Heritage, Culture, Shopping | 4.5 |
| 3 | Manali | Himachal Pradesh | Mountains, Adventure, Snow | 4.7 |
| 4 | Varanasi | Uttar Pradesh | Spiritual, Culture, Heritage | 4.4 |
| 5 | Kerala | Kerala | Nature, Backwaters, Ayurveda | 4.8 |
| 6 | Udaipur | Rajasthan | Romantic, Heritage, Lakes | 4.7 |
| 7 | Rishikesh | Uttarakhand | Adventure, Spiritual, Yoga | 4.5 |
| 8 | Agra | Uttar Pradesh | Heritage, Culture, Romantic | 4.3 |
| 9 | Shimla | Himachal Pradesh | Mountains, Colonial, Family | 4.4 |
| 10 | Darjeeling | West Bengal | Mountains, Tea, Nature | 4.5 |
| 11 | Hyderabad | Telangana | Food, Heritage, Culture | 4.3 |
| 12 | Mysore | Karnataka | Heritage, Culture, Family | 4.4 |
| 13 | Ooty | Tamil Nadu | Nature, Mountains, Romantic | 4.3 |
| 14 | Andaman Islands | Andaman & Nicobar | Beach, Diving, Island | 4.7 |
| 15 | Leh-Ladakh | Ladakh | Adventure, Mountains, Road-trip | 4.8 |

With **8 source cities**: Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Kolkata, Pune, and Ahmedabad.

---

## 2. Objectives

1. **Unified Trip Planning** — Enable users to plan complete trips (source → destination → dates → budget → transport → itinerary) in a single workflow
2. **Intelligent Budget Estimation** — Provide multi-factor budget calculations covering 7 cost categories with 3 budget tiers
3. **Automated Itinerary Generation** — Generate day-by-day plans optimized by attraction ratings, meal variety, and activity timing
4. **Real-Time Data Integration** — Pull live data from Google Places, Google Directions, Open-Meteo Weather, and Wikipedia
5. **Expense Management** — Track actual spending against planned budgets with visual analytics
6. **Safety & Crowd Intelligence** — Provide safety scores, emergency contacts, scam awareness, and crowd prediction for informed travel decisions
7. **Responsive & Accessible Design** — Deliver a premium, mobile-first user experience with full dark mode support
8. **Production Deployment** — Deploy as a live web application with authentication, persistent storage, and API security

---

## 3. System Requirements

### 3.1 Hardware Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| Processor | Intel i3 / AMD Ryzen 3 | Intel i5 / AMD Ryzen 5 |
| RAM | 4 GB | 8 GB |
| Storage | 500 MB free | 1 GB free |
| Display | 1366×768 | 1920×1080 |
| Internet | 2 Mbps | 10 Mbps |

### 3.2 Software Requirements

| Software | Version | Purpose |
|----------|---------|---------|
| Node.js | 18+ | JavaScript runtime |
| npm | 9+ | Package manager |
| Git | 2.40+ | Version control |
| Modern Browser | Chrome 90+ / Firefox 90+ / Edge 90+ | Application access |

### 3.3 External Service Accounts

| Service | Purpose | Cost |
|---------|---------|------|
| Supabase | Authentication + PostgreSQL database | Free tier |
| Google Cloud Platform | Maps, Places, Directions APIs | $200/month free credit |
| Open-Meteo | Weather forecast data | Free, no key required |
| Wikipedia REST API | Destination descriptions | Free, no key required |
| Vercel | Frontend hosting & CDN | Free tier |

---

## 4. Technology Stack

### 4.1 Frontend

| Technology | Version | Role |
|-----------|---------|------|
| React | 19.2.6 | UI component framework |
| React Router DOM | 7.15.1 | Client-side routing with dynamic parameters |
| Vite | 6.4.2 | Build tool with Hot Module Replacement (HMR) |
| Vanilla CSS | — | Custom styling with CSS Custom Properties (no Tailwind) |
| Chart.js | 4.5.1 | Data visualization (bar, doughnut, line charts) |
| react-chartjs-2 | 5.3.1 | React wrapper for Chart.js |
| Lucide React | 1.16.0 | Icon library (200+ icons used) |
| @react-google-maps/api | 2.20.8 | Google Maps React integration |

### 4.2 Backend-as-a-Service (BaaS)

| Technology | Purpose |
|-----------|---------|
| Supabase Authentication | Email/password auth with JWT sessions |
| Supabase PostgreSQL | Cloud-hosted relational database |
| Row Level Security (RLS) | Per-user data isolation at database level |

### 4.3 APIs

| API | Provider | Authentication | Purpose |
|-----|----------|---------------|---------|
| Maps JavaScript API | Google | API Key | Map rendering with polylines |
| Places API | Google | API Key | Nearby places, details, photos |
| Directions API | Google | API Key | Route calculation, distance, duration |
| Open-Meteo Forecast | Open-Meteo | None (free) | Daily weather forecast |
| Wikipedia REST API | Wikimedia | None (free) | Place descriptions and thumbnails |

### 4.4 Development Tools

| Tool | Purpose |
|------|---------|
| ESLint | Code linting |
| Git + GitHub | Version control |
| Vercel | CI/CD and hosting |

---

## 5. System Architecture

### 5.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                      │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              React 19 + React Router 7                │  │
│  │  ┌──────────┐ ┌──────────┐ ┌────────────────────────┐│  │
│  │  │ Context  │ │  Hooks   │ │    17 Page Components  ││  │
│  │  │ Providers│ │ (Custom) │ │    60+ UI Components   ││  │
│  │  └────┬─────┘ └────┬─────┘ └────────────┬───────────┘│  │
│  │       │             │                    │            │  │
│  │  ┌────▼─────────────▼────────────────────▼──────────┐ │  │
│  │  │              Utils / API Wrappers                 │ │  │
│  │  │  budgetCalculator · itineraryGenerator · placesApi│ │  │
│  │  │  directionsApi · weatherApi · wikiApi · crowdPred │ │  │
│  │  └──────┬──────────┬──────────┬──────────┬──────────┘ │  │
│  └─────────┼──────────┼──────────┼──────────┼────────────┘  │
└────────────┼──────────┼──────────┼──────────┼───────────────┘
             │          │          │          │
   ┌─────────▼───┐ ┌────▼────┐ ┌──▼────────┐ ┌▼──────────┐
   │  Supabase   │ │ Google  │ │ Open-Meteo │ │ Wikipedia │
   │  Auth + DB  │ │ Maps &  │ │  Weather   │ │  REST API │
   │  (Postgres) │ │ Places  │ │  (Free)    │ │  (Free)   │
   └─────────────┘ └─────────┘ └───────────┘ └───────────┘
```

### 5.2 Frontend Architecture

**Provider Hierarchy** (wrapping all components):
```
ThemeProvider → AuthProvider → TripProvider → Navbar + <Routes> + Footer
```

**State Management**:
- **AuthContext**: User session, profile, authentication functions
- **TripContext**: Trip CRUD, active trip, form data
- **ThemeContext**: Dark/light mode toggle with localStorage persistence

**Routing Strategy**:
- All pages are **lazy-loaded** using `React.lazy()` with `Suspense` fallback for code splitting
- Protected routes are wrapped in `<ProtectedRoute>` which redirects to `/login` if unauthenticated
- Dynamic routes: `/trip/:tripId`, `/explore/:destinationId`, `/food/:destinationId`, etc.

### 5.3 Data Architecture (Hybrid Model)

SimpliGo uses a **hybrid data architecture**:

| Data Source | Type | Examples |
|-------------|------|---------|
| **Google Places API** (80%) | Real-time, API-driven | Attractions, restaurants, hotels, photos, reviews |
| **Curated Local Data** (20%) | Static, hand-crafted | India-specific food, souvenirs, safety tips, crowd patterns, entry fees, transport costs |

**Rationale**: Google Places provides excellent global POI data, but lacks India-specific cultural context like local food specialties, scam awareness tips, festival crowd patterns, and tiered transport costs. The hybrid model combines the best of both.

---

## 6. Database Design

### 6.1 Entity-Relationship Diagram

```
┌──────────────────┐       ┌──────────────────────────────────┐
│   auth.users     │       │            profiles              │
│  (Supabase Auth) │───1:1──│  id (PK, FK → auth.users)       │
│  - email         │       │  full_name                       │
│  - password      │       │  avatar_url                      │
│  - metadata      │       │  favorite_destinations (TEXT[])   │
└──────────────────┘       │  travel_preferences (JSONB)      │
                           │  created_at, updated_at          │
                           └────────┬──────────┬──────────────┘
                                    │          │
                              1:N   │          │  1:N
                                    │          │
                           ┌────────▼───┐  ┌───▼──────────┐
                           │   trips    │  │  favorites   │
                           │ id (PK)    │  │ id (PK)      │
                           │ user_id(FK)│  │ user_id (FK) │
                           │ destination│  │ dest_id      │
                           │ source     │  │ created_at   │
                           │ start_date │  └──────────────┘
                           │ end_date   │
                           │ travelers  │
                           │ budget_tier│
                           │ itinerary  │
                           │ status     │
                           └─────┬──────┘
                                 │
                           1:N   │
                                 │
                           ┌─────▼──────┐
                           │  expenses  │
                           │ id (PK)    │
                           │ trip_id(FK)│
                           │ user_id(FK)│
                           │ category   │
                           │ amount     │
                           │ description│
                           │ expense_dt │
                           └────────────┘
```

### 6.2 Table Definitions

#### profiles
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, FK → auth.users, CASCADE | Links to Supabase Auth user |
| full_name | TEXT | — | User's display name |
| avatar_url | TEXT | — | Profile picture URL |
| favorite_destinations | TEXT[] | DEFAULT '{}' | Saved destination IDs |
| travel_preferences | JSONB | DEFAULT '{}' | User preferences |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Account creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Last profile update |

#### trips
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Auto-generated trip ID |
| user_id | UUID | FK → profiles, CASCADE, NOT NULL | Trip owner |
| source_name | TEXT | NOT NULL | Source city name |
| destination_name | TEXT | NOT NULL | Destination name |
| destination_id | TEXT | — | Matches local data ID |
| start_date | DATE | NOT NULL | Trip start date |
| end_date | DATE | NOT NULL | Trip end date |
| travelers | INTEGER | DEFAULT 1 | Number of travelers |
| budget_range | TEXT | CHECK: budget/standard/premium | Budget tier selection |
| travel_type | TEXT | CHECK: solo/family/friends/couple | Travel style |
| interests | TEXT[] | — | Selected interest tags |
| estimated_budget | JSONB | — | Full budget breakdown object |
| itinerary | JSONB | — | Generated day-by-day itinerary |
| status | TEXT | DEFAULT 'upcoming' | upcoming/ongoing/completed |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Trip creation time |

#### expenses
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Auto-generated |
| trip_id | UUID | FK → trips, CASCADE | Associated trip |
| user_id | UUID | FK → profiles, CASCADE | Expense owner |
| category | TEXT | CHECK: food/transport/hotel/shopping/misc | Expense category |
| amount | DECIMAL(10,2) | — | Amount in INR (₹) |
| description | TEXT | — | Expense description |
| expense_date | DATE | — | Date of expense |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Record creation time |

#### favorites
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Auto-generated |
| user_id | UUID | FK → profiles, CASCADE | User who favorited |
| destination_id | TEXT | — | Destination ID |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | When favorited |
| — | — | UNIQUE(user_id, destination_id) | Prevents duplicate favorites |

### 6.3 Row Level Security (RLS)

All tables have **Row Level Security** enabled. Policies ensure users can only access their own data:

```sql
-- Example: Users can only read their own trips
CREATE POLICY "Users can read own trips" 
  ON trips FOR SELECT 
  USING (auth.uid() = user_id);
```

Each table has SELECT, INSERT, UPDATE, and DELETE policies restricting operations to `auth.uid() = user_id`.

### 6.4 Database Trigger

An automatic trigger creates a profile row when a new user registers:

```sql
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

---

## 7. Module Descriptions

### 7.1 Authentication Module

| Component | File | Description |
|-----------|------|-------------|
| AuthContext | src/context/AuthContext.jsx | Central auth state management — session, user profile, auth functions |
| LoginPage | src/pages/LoginPage.jsx | Email/password login with show/hide password, error display |
| RegisterPage | src/pages/RegisterPage.jsx | Registration with password strength meter, travel preference chips |
| ResetPasswordPage | src/pages/ResetPasswordPage.jsx | Password reset via Supabase email |
| ProfilePage | src/pages/ProfilePage.jsx | Profile editing — name, phone, avatar, preferences |
| ProtectedRoute | src/components/common/ProtectedRoute.jsx | HOC that redirects unauthenticated users to login |

**Auth Flow**:
1. User registers → Supabase creates auth.users entry → trigger creates profile → session returned → redirect to Dashboard
2. User logs in → Supabase validates credentials → session JWT returned → profile fetched → user state updated
3. Session persists in browser → on refresh, `getSession()` restores session without re-login
4. Logout clears session and redirects to Home

### 7.2 Trip Planning Module

| Component | File | Description |
|-----------|------|-------------|
| TripPlannerPage | src/pages/TripPlannerPage.jsx | Multi-step form page |
| TripForm | src/components/planner/TripForm.jsx | 4-step form: Source/Destination → Dates/Travelers → Interests → Budget/Transport |
| TripResultPage | src/pages/TripResultPage.jsx | Tabbed results: Overview, Route Map, Transport, Budget, Weather & Safety |
| TripSummary | src/components/planner/TripSummary.jsx | Trip details card with key info |
| RouteMap | src/components/planner/RouteMap.jsx | Google Maps with route polyline |
| TransportOptions | src/components/planner/TransportOptions.jsx | Train/flight/bus options with pricing tiers |
| BudgetBreakdown | src/components/planner/BudgetBreakdown.jsx | 7-category budget visualization with Chart.js doughnut chart |
| TripContext | src/context/TripContext.jsx | Trip CRUD state management with Supabase persistence |

### 7.3 Destination Explorer Module

| Component | File | Description |
|-----------|------|-------------|
| ExplorerPage | src/pages/ExplorerPage.jsx | Destination detail page with attractions from Google Places |
| CategoryFilter | src/components/explorer/CategoryFilter.jsx | Filter: All, Temples, Nature, Museums, Shopping, Food |
| AttractionCard | src/components/explorer/AttractionCard.jsx | Attraction card with photo, rating, entry fee |
| AttractionDetail | src/components/explorer/AttractionDetail.jsx | Full detail modal with Google data + Wikipedia description |
| NearbyPlaces | src/components/explorer/NearbyPlaces.jsx | "Explore Nearby" section with additional places |

### 7.4 Food, Shopping & Accommodation Module

| Component | File | Description |
|-----------|------|-------------|
| FoodGuidePage | src/pages/FoodGuidePage.jsx | Must-try local dishes + nearby restaurants from Google Places |
| MustTrySection | src/components/food/MustTrySection.jsx | Curated local food with images and descriptions |
| FoodCard | src/components/food/FoodCard.jsx | Individual food dish card |
| ShoppingGuidePage | src/pages/ShoppingGuidePage.jsx | Local souvenirs + shopping markets from Google Places |
| ShoppingCard | src/components/shopping/ShoppingCard.jsx | Souvenir/product card |
| AccommodationPage | src/pages/AccommodationPage.jsx | Hotels from Google Places with budget/star filters |
| HotelCard | src/components/accommodation/HotelCard.jsx | Hotel card with rating, price level, photos |
| HotelFilter | src/components/accommodation/HotelFilter.jsx | Filter by star rating and price level |

### 7.5 Itinerary Module

| Component | File | Description |
|-----------|------|-------------|
| ItineraryPage | src/pages/ItineraryPage.jsx | Full itinerary page with day tabs |
| ItineraryEditor | src/components/itinerary/ItineraryEditor.jsx | Generate + view/edit itinerary with save to Supabase |
| DayPlan | src/components/itinerary/DayPlan.jsx | Single day plan card with activities |
| TimelineView | src/components/itinerary/TimelineView.jsx | Visual timeline layout |
| ActivityItem | src/components/itinerary/ActivityItem.jsx | Individual activity with time, icon, cost |
| DailyExpense | src/components/itinerary/DailyExpense.jsx | Per-day cost summary |

### 7.6 Budget & Expense Module

| Component | File | Description |
|-----------|------|-------------|
| BudgetCalculatorPage | src/pages/BudgetCalculatorPage.jsx | Standalone budget estimation tool |
| ExpenseTrackerPage | src/pages/ExpenseTrackerPage.jsx | Expense logging + analytics |
| ExpenseForm | src/components/expense/ExpenseForm.jsx | Add expense form (category, amount, date, description) |
| ExpenseList | src/components/expense/ExpenseList.jsx | Expense table with delete |
| ExpenseChart | src/components/expense/ExpenseChart.jsx | Category-wise expense doughnut chart |
| BudgetVsActual | src/components/expense/BudgetVsActual.jsx | Planned vs actual spending comparison bar chart |

### 7.7 Weather, Safety & Crowd Module

| Component | File | Description |
|-----------|------|-------------|
| WeatherForecast | src/components/weather/WeatherForecast.jsx | Multi-day forecast strip with travel tips |
| WeatherCard | src/components/weather/WeatherCard.jsx | Single day: icon, temp, rain %, wind |
| WeatherIcon | src/components/weather/WeatherIcon.jsx | Animated weather icons (sun rotation, rain pulse, etc.) |
| SafetyScore | src/components/safety/SafetyScore.jsx | SVG circular gauge with animated fill |
| SafetyBadge | src/components/safety/SafetyBadge.jsx | Compact badge: ✅ Safe / ⚠️ Moderate / 🚨 Caution |
| EmergencyInfo | src/components/safety/EmergencyInfo.jsx | Emergency contacts, precautions, scam tips, night safety |
| CrowdIndicator | src/components/crowd/CrowdIndicator.jsx | 3-segment visual meter with animation |
| BestTimeVisit | src/components/crowd/BestTimeVisit.jsx | Best hours, best days, 12-month crowd calendar, festivals |

### 7.8 Dashboard & Saved Trips Module

| Component | File | Description |
|-----------|------|-------------|
| DashboardPage | src/pages/DashboardPage.jsx | Welcome, quick actions, 2-column grid |
| UpcomingTrips | src/components/dashboard/UpcomingTrips.jsx | Trip cards with countdown |
| BudgetSummary | src/components/dashboard/BudgetSummary.jsx | Total planned/spent/average stats |
| SavedPlaces | src/components/dashboard/SavedPlaces.jsx | Favorited destinations |
| ExpenseOverview | src/components/dashboard/ExpenseOverview.jsx | Last 5 expenses mini-list |
| TravelReminders | src/components/dashboard/TravelReminders.jsx | Auto-generated trip proximity reminders |
| SavedTripsPage | src/pages/SavedTripsPage.jsx | Tabbed: My Trips (with compare) + Favorites |

### 7.9 Home Page Module

| Component | File | Description |
|-----------|------|-------------|
| HomePage | src/pages/HomePage.jsx | Landing page assembling all home sections |
| HeroSection | src/components/home/HeroSection.jsx | Hero banner with CTA |
| SearchTrip | src/components/home/SearchTrip.jsx | Quick trip search form |
| PopularDestinations | src/components/home/PopularDestinations.jsx | Destination cards with ratings |
| TravelCategories | src/components/home/TravelCategories.jsx | Adventure, Heritage, Nature, etc. |
| WeatherHighlights | src/components/home/WeatherHighlights.jsx | Weather preview for popular destinations |
| Testimonials | src/components/home/Testimonials.jsx | User testimonial carousel |
| InspirationCards | src/components/home/InspirationCards.jsx | Travel inspiration content |

---

## 8. Algorithm Design

### 8.1 Budget Calculation Algorithm

**File**: `src/utils/budgetCalculator.js`
**Function**: `calculateTotalBudget(sourceId, destinationId, days, travelers, budgetTier, transportMode, transportTier, roundTrip)`

**Input Parameters**:
- `sourceId`, `destinationId`: City identifiers matching transport route data
- `days`: Trip duration
- `travelers`: Number of travelers
- `budgetTier`: 'budget' | 'standard' | 'premium'
- `transportMode`: 'train' | 'flight' | 'bus'
- `transportTier`: Sub-tier (e.g., 'sleeper', 'ac3', 'volvo')
- `roundTrip`: Boolean

**Algorithm**:

```
FUNCTION calculateTotalBudget(params):
  
  1. TRANSPORT COST:
     cost ← lookup transportCosts[sourceId → destinationId][mode][tier]
     IF roundTrip: cost ← cost × 2
     cost ← cost × travelers
  
  2. ACCOMMODATION:
     nights ← max(days - 1, 1)
     rate ← {budget: ₹800, standard: ₹2500, premium: ₹6000}[budgetTier]
     rooms ← ceil(travelers / 2)
     cost ← rate × nights × rooms
  
  3. FOOD:
     rate ← {budget: ₹500, standard: ₹1000, premium: ₹2500}[budgetTier]
     cost ← rate × days × travelers
  
  4. ATTRACTIONS:
     cost ← sum(entryFees[destinationId].indianFee) × travelers
  
  5. LOCAL TRANSPORT:
     dailyRate ← localTransport[destinationId].dailyEstimate OR ₹400
     cost ← dailyRate × days
  
  6. SHOPPING:
     cost ← {budget: ₹500, standard: ₹2000, premium: ₹5000}[budgetTier] × travelers
  
  7. SUBTOTAL ← sum(all categories)
  8. EMERGENCY ← subtotal × 0.10  (10% buffer)
  9. TOTAL ← subtotal + emergency
  
  RETURN {
    breakdown: { transport, accommodation, food, attractions, localTransport, shopping, emergency },
    total, perPerson: total/travelers, dailyAverage: total/days,
    nights, rooms
  }
```

### 8.2 Itinerary Generation Algorithm

**File**: `src/utils/itineraryGenerator.js`
**Function**: `generateItinerary(destinationId, startDate, endDate, interests, attractions, budgetTier)`

**Algorithm**:

```
FUNCTION generateItinerary(params):
  
  1. INITIALIZE:
     dates ← getDateRange(startDate, endDate)
     sortedAttractions ← sort attractions by rating DESC
     usedDishes ← empty Set (prevents meal repetition)
     attractionIndex ← 0
  
  2. FOR EACH day IN dates:
     
     IF day == FIRST DAY (Arrival):
       10:00 → Arrive at destination
       11:00 → Hotel Check-in
       12:30 → Lunch (random local dish, avoid repeats)
       14:30 → Attraction #1 (highest rated)
       16:00 → Tea Break
       17:00 → Attraction #2
       19:30 → Dinner (random local dish)
     
     ELSE IF day == LAST DAY (Departure):
       08:30 → Breakfast
       09:30 → Last-Minute Shopping
       11:00 → Hotel Checkout
       12:30 → Lunch
       14:00 → Depart
     
     ELSE (Full Day):
       08:30 → Breakfast
       09:30 → Morning Attraction #1
       11:00 → Morning Attraction #2
       12:30 → Lunch
       14:00 → Afternoon Attraction(s)
       16:00 → Tea Break
       17:00 → Evening (alternate: shopping / attraction)
       19:30 → Dinner
     
     Calculate dailyCost for each day
     Assign thematic title (e.g., "Exploring the Heart", "Hidden Gems")
  
  RETURN array of { day, date, title, activities[], dailyCost }
```

**Meal Selection** (`buildMeal`): Randomly selects from `localFood[destinationId]`, tracking used dishes to maximize variety across the trip.

**Day Titles**: ['Arrival & First Impressions', 'Exploring the Heart', 'Discovering Hidden Gems', 'Deep Dive & Culture', 'Nature & Adventure', 'Local Life & Markets', 'Scenic Routes & Memories']

### 8.3 Crowd Prediction Algorithm

**File**: `src/utils/crowdPredictor.js`
**Function**: `predictCrowd(destinationId, dateStr)`

```
FUNCTION predictCrowd(destinationId, date):
  
  score ← 1 (Low)
  month ← getMonth(date)
  
  IF month IN peakMonths[destinationId]:
    score ← 3 (High)
  ELSE IF month NOT IN offPeakMonths[destinationId]:
    score ← 2 (Moderate)
  
  IF isWeekend(date):
    score ← min(score + 1, 3)
  
  IF festivalMatch(destinationId, month):
    IF festival.level == 'extreme': RETURN 'Very High'
    IF festival.level == 'high': score ← 3
  
  level ← {1: 'low', 2: 'moderate', 3: 'high'}[score]
  
  RETURN { level, score, color, isWeekend, festival, bestHours, bestDays, suggestion }
```

---

## 9. API Integrations

### 9.1 Google Maps JavaScript API

**File**: `src/components/planner/RouteMap.jsx`

- Renders interactive Google Map with route polyline between source and destination
- Uses `@react-google-maps/api` React wrapper
- Displays markers for origin and destination
- Shows distance and duration overlay

### 9.2 Google Places API

**File**: `src/utils/placesApi.js`

| Function | Parameters | Returns | Usage |
|----------|-----------|---------|-------|
| `searchNearbyPlaces()` | lat, lng, type, radius | Array of places with name, rating, photos, location | Explorer, Food, Shopping, Accommodation pages |
| `getPlaceDetails()` | placeId | Full details: address, phone, website, hours, reviews | Attraction Detail modal |
| `autocompletePlaces()` | input, types | Autocomplete predictions | Trip planner form |

**Place Types Used**: `tourist_attraction`, `restaurant`, `lodging`, `shopping_mall`

### 9.3 Google Directions API

**File**: `src/utils/directionsApi.js`

| Function | Parameters | Returns |
|----------|-----------|---------|
| `getDirections()` | origin, destination, travelMode | distance, duration, polyline, steps, bounds |

**Travel Modes**: DRIVING, TRANSIT

### 9.4 Open-Meteo Weather API

**File**: `src/utils/weatherApi.js`

**Endpoint**: `https://api.open-meteo.com/v1/forecast`

| Function | Purpose |
|----------|---------|
| `getWeatherForecast(lat, lng, start, end)` | Fetches daily forecast: temp, rain %, humidity, wind, weather code |
| `mapWeatherCode(code)` | Converts WMO code → human text (e.g., 0 → "Clear sky") |
| `getWeatherIcon(code)` | Converts WMO code → icon name (e.g., 'sun', 'cloud-rain') |
| `generateWeatherTips(forecast)` | Generates travel tips based on conditions (umbrella, sunscreen, etc.) |

**WMO Weather Codes Mapped**: 0 (Clear), 1-3 (Partly cloudy), 45-48 (Fog), 51-55 (Drizzle), 61-65 (Rain), 71-75 (Snow), 80-82 (Showers), 95-99 (Thunderstorm)

### 9.5 Wikipedia REST API

**File**: `src/utils/wikiApi.js`

**Endpoint**: `https://en.wikipedia.org/api/rest_v1/page/summary/{title}`

| Function | Purpose |
|----------|---------|
| `getWikiSummary(title)` | Fetches title, description, extract (200 chars), thumbnail, page URL |
| `getMultipleWikiSummaries(titles)` | Batch fetch with `Promise.allSettled()` |

---

## 10. User Interface Design

### 10.1 Design System

**CSS Custom Properties** (defined in `src/styles/variables.css`):

| Category | Examples |
|----------|---------|
| Colors | --primary, --accent, --success, --warning, --danger |
| Typography | --font-heading (Outfit), --font-body (Inter), 8 size scales |
| Spacing | --space-1 through --space-12 (4px to 48px) |
| Border Radius | --radius-sm, --radius-md, --radius-lg, --radius-pill |
| Shadows | --shadow-sm, --shadow-md, --shadow-lg, --shadow-xl |
| Transitions | --transition-fast (150ms), --transition-normal (300ms) |

**Dark Mode**: Toggled via `[data-theme="dark"]` CSS attribute selector. All color tokens have dark variants. Theme persists via `localStorage`.

### 10.2 Responsive Breakpoints

| Breakpoint | Target | Layout Changes |
|-----------|--------|----------------|
| ≤480px | Mobile phones | Single column, hamburger menu, stacked forms |
| ≤768px | Tablets | 2-column grids, collapsible sidebars |
| ≤1024px | Small desktops | Adjusted spacing, compact cards |
| >1024px | Desktop | Full layout, 3-4 column grids, max-width 1280px |

### 10.3 Animations

**Keyframe animations** (defined in `src/styles/animations.css`):
- `fadeIn`, `fadeInUp`, `fadeInDown` — entrance animations
- `slideInLeft`, `slideInRight` — directional slides
- `scaleIn` — scale entrance
- `pulse` — attention pulse
- `float` — gentle up/down hover
- `spin` — rotation (used for sun weather icon at 20s cycle)
- `shimmer` — skeleton loading effect
- `glow` — subtle glow effect

**Weather icon-specific animations**:
- Sun: slow 20s rotation with golden color
- Cloud: 3s float up/down
- Rain: 1.5s pulse in blue
- Snow: 4s float + 12s spin
- Lightning: 0.8s rapid pulse

### 10.4 Page Count

| Category | Pages | Routes |
|----------|-------|--------|
| Public | 4 | /, /login, /register, /reset-password |
| Protected | 8 | /dashboard, /plan, /profile, /trip/:id, /trip/:id/itinerary, /expenses, /budget, /saved |
| Dynamic Public | 4 | /explore/:id, /food/:id, /shopping/:id, /accommodation/:id |
| Error | 1 | * (404 catch-all) |
| **Total** | **17** | |

---

## 11. File Structure & Codebase Statistics

### 11.1 Directory Structure

```
E:\Project\
├── public/
│   └── images/          (7 destination images)
├── docs/
│   ├── phases/          (12 phase specification files)
│   └── supabase-schema.sql
├── src/
│   ├── components/      (60+ components in 14 subdirectories)
│   │   ├── accommodation/  (3 components)
│   │   ├── common/         (13 reusable components)
│   │   ├── crowd/          (2 components)
│   │   ├── dashboard/      (5 components)
│   │   ├── expense/        (4 components)
│   │   ├── explorer/       (4 components)
│   │   ├── food/           (2 components)
│   │   ├── home/           (7 components)
│   │   ├── itinerary/      (5 components)
│   │   ├── layout/         (3 components)
│   │   ├── planner/        (5 components)
│   │   ├── safety/         (3 components)
│   │   ├── shopping/       (1 component)
│   │   └── weather/        (3 components)
│   ├── context/         (3 context providers)
│   ├── data/            (9 curated data files)
│   ├── hooks/           (7 custom hooks)
│   ├── lib/             (1 file - Supabase client)
│   ├── pages/           (17 page components)
│   ├── styles/          (15 CSS files)
│   ├── utils/           (8 utility modules)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                 (environment variables - gitignored)
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

### 11.2 Codebase Statistics

| Metric | Count |
|--------|-------|
| **Total source files** (JSX + JS + CSS) | **123** |
| **Total lines of code** | **9,021** |
| **Page components** | 17 |
| **UI components** | 60+ |
| **Custom hooks** | 7 |
| **Utility modules** | 8 |
| **Data files** | 9 |
| **CSS stylesheets** | 15 |
| **Context providers** | 3 |
| **Production build chunks** | 65 (code-split) |
| **Production bundle size** | 482 KB (140 KB gzipped) |

### 11.3 Component Inventory (All 60+ Components)

| # | Component | Lines | Category |
|---|-----------|-------|----------|
| 1 | Navbar | 317 | Layout |
| 2 | TripForm | 217 | Planner |
| 3 | AttractionDetail | 131 | Explorer |
| 4 | SearchTrip | 105 | Home |
| 5 | SearchBar | 106 | Common |
| 6 | BudgetBreakdown | 88 | Planner |
| 7 | TripSummary | 86 | Planner |
| 8 | Footer | 83 | Layout |
| 9 | TransportOptions | 82 | Planner |
| 10 | ItineraryEditor | 76 | Itinerary |
| 11 | ProgressBar | 70 | Common |
| 12 | Loader | 69 | Common |
| 13 | BestTimeVisit | 68 | Crowd |
| 14 | HotelFilter | 67 | Accommodation |
| 15 | EmergencyInfo | 66 | Safety |
| 16 | FilterPanel | 64 | Common |
| 17 | RouteMap | 62 | Planner |
| 18 | WeatherForecast | 60 | Weather |
| 19 | BudgetVsActual | 59 | Expense |
| 20 | ExpenseChart | 57 | Expense |
| 21 | UpcomingTrips | 55 | Dashboard |
| 22 | InspirationCards | 53 | Home |
| 23 | PopularDestinations | 51 | Home |
| 24 | SafetyScore | 48 | Safety |
| 25 | CrowdIndicator | 48 | Crowd |
| 26 | Rating | 47 | Common |
| 27 | HotelCard | 47 | Accommodation |
| 28 | AttractionCard | 44 | Explorer |
| 29 | BudgetSummary | 43 | Dashboard |
| 30 | ExpenseList | 42 | Expense |
| 31 | SavedPlaces | 41 | Dashboard |
| 32 | CategoryFilter | 40 | Explorer |
| 33 | NearbyPlaces | 38 | Explorer |
| 34 | TravelReminders | 38 | Dashboard |
| 35 | Testimonials | 38 | Home |
| 36 | HeroSection | 37 | Home |
| 37 | TravelCategories | 37 | Home |
| 38 | Card | 36 | Common |
| 39 | Button | 36 | Common |
| 40 | WeatherCard | 35 | Weather |
| 41 | Modal | 33 | Common |
| 42 | DayPlan | 33 | Itinerary |
| 43 | FoodCard | 32 | Food |
| 44 | AccommodationSummary | 31 | Accommodation |
| 45 | DailyExpense | 31 | Itinerary |
| 46 | ShoppingCard | 29 | Shopping |
| 47 | MustTrySection | 29 | Food |
| 48 | ExpenseOverview | 28 | Dashboard |
| 49 | ComingSoon | 27 | Common |
| 50 | Tabs | 27 | Common |
| 51 | WeatherHighlights | 27 | Home |
| 52 | ActivityItem | 26 | Itinerary |
| 53 | PageWrapper | 23 | Layout |
| 54 | EmptyState | 21 | Common |
| 55 | WeatherIcon | 20 | Weather |
| 56 | TimelineView | 18 | Itinerary |
| 57 | Badge | 16 | Common |
| 58 | SafetyBadge | 13 | Safety |
| 59 | ProtectedRoute | 10 | Common |
| 60 | ExpenseForm | 73 | Expense |

---

## 12. Data Dictionary

### 12.1 Destination Data Structure

```javascript
{
  id: 'goa',                    // Unique identifier
  name: 'Goa',                  // Display name
  state: 'Goa',                 // Indian state
  coords: [15.2993, 74.124],    // [latitude, longitude]
  image: '/images/goa.jpg',     // Hero image path
  rating: 4.6,                  // Average rating (1-5)
  reviews: 12500,               // Number of reviews
  budgetPerDay: {               // Daily budget by tier (₹)
    budget: 1500,
    standard: 3500,
    premium: 8000
  },
  bestMonths: 'Nov-Mar',        // Recommended visiting months
  tags: ['beach', 'nightlife', 'adventure', 'romantic', 'budget'],
  travelCategories: ['adventure', 'romantic', 'solo', 'budget']
}
```

### 12.2 Transport Route Data Structure

```javascript
{
  'delhi-goa': {
    flight: {
      budget: { price: 3500, duration: '2h 30m' },
      standard: { price: 5500, duration: '2h 30m' },
      premium: { price: 12000, duration: '2h 30m' }
    },
    train: {
      sleeper: { price: 800, duration: '24h' },
      ac3: { price: 1500, duration: '24h' },
      ac2: { price: 2200, duration: '24h' },
      ac1: { price: 3500, duration: '24h' }
    },
    bus: {
      ordinary: { price: 1200, duration: '28h' },
      volvo: { price: 1800, duration: '26h' },
      luxury: { price: 2500, duration: '26h' }
    }
  }
}
```

### 12.3 Safety Data Structure

```javascript
{
  'goa': {
    score: 78,                              // Safety score (0-100)
    level: 'Safe',                          // Safe/Moderate/Caution
    nightSafety: 'Moderate',                // Night safety rating
    precautions: [                          // Safety precautions
      'Keep valuables secure at beaches',
      'Use registered taxis at night'
    ],
    scamTips: [                             // Common scams
      'Overpriced water sports — negotiate beforehand',
      'Unlicensed guides at monuments'
    ]
  }
}
```

### 12.4 Crowd Data Structure

```javascript
{
  'goa': {
    peakMonths: [11, 12, 1, 2],             // November-February
    offPeakMonths: [6, 7, 8, 9],            // June-September
    bestHours: '7:00 AM - 10:00 AM',        // Recommended visiting time
    bestDays: ['Tuesday', 'Wednesday', 'Thursday'],
    festivals: [
      { name: 'Christmas & New Year', month: 12, level: 'extreme',
        note: 'Expect very high crowds in December' }
    ]
  }
}
```

---

## 13. Security Implementation

### 13.1 Authentication Security

| Measure | Implementation |
|---------|---------------|
| Password hashing | Handled by Supabase (bcrypt) |
| JWT sessions | Supabase issues signed JWTs with configurable expiry |
| Protected routes | `<ProtectedRoute>` HOC redirects unauthenticated users |
| Session persistence | JWT stored in browser, validated on each request |

### 13.2 Database Security

| Measure | Implementation |
|---------|---------------|
| Row Level Security | All 4 tables have RLS enabled with per-user policies |
| Foreign key constraints | CASCADE delete ensures data integrity |
| Input validation | Form validation on client side before database operations |

### 13.3 API Key Security

| Measure | Implementation |
|---------|---------------|
| Environment variables | All keys in `.env` file with `VITE_` prefix |
| `.gitignore` | `.env` excluded from version control |
| Google API restrictions | Keys restricted to specific domains (HTTP referrer) |
| Supabase anon key | Public key with RLS — safe for frontend use |

---

## 14. Testing & Verification

### 14.1 Build Verification

```
✓ 1,915 modules transformed
✓ 65 output chunks (code-split)
✓ Production build in 5.85 seconds
✓ Zero errors, zero warnings
```

### 14.2 User Flow Testing

| # | Flow | Steps Verified |
|---|------|---------------|
| 1 | Registration | Form validation → account creation → profile created → redirect to dashboard |
| 2 | Login | Credential validation → session created → redirect to dashboard |
| 3 | Trip Planning | 4-step form → trip saved to Supabase → results page with 5 tabs |
| 4 | Itinerary | Generate → day-by-day plan → save to database |
| 5 | Expenses | Add expense → charts update → budget vs actual comparison |
| 6 | Explorer | Google Places loads → filter by category → detail modal works |
| 7 | Food/Shopping | Must-try section + Google Places restaurants/shopping |
| 8 | Accommodation | Google Places hotels with star/price filters |
| 9 | Weather | Open-Meteo API → forecast cards → travel tips |
| 10 | Safety | Safety gauge → emergency contacts → scam tips |
| 11 | Crowd | Crowd meter → monthly calendar → best times |
| 12 | Dark Mode | Toggle works on all pages → proper contrast |
| 13 | Responsive | Mobile (375px), tablet (768px), desktop (1440px) layouts |
| 14 | 404 | Invalid URL → themed 404 page with navigation |

---

## 15. Deployment

### 15.1 Deployment Architecture

```
[GitHub Repository]
        │
        ▼ (auto-deploy on push)
[Vercel CDN + Edge Network]
        │
        ├── Static assets (HTML, CSS, JS, images)
        ├── Environment variables (encrypted)
        └── Automatic SSL/HTTPS
```

### 15.2 Deployment Steps

1. **Code pushed to GitHub** → `github.com/debasmitabasak/SimpliGo`
2. **Vercel imports repository** → auto-detects Vite framework
3. **Environment variables configured**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_GOOGLE_MAPS_API_KEY`
4. **Build command**: `npm run build` → outputs to `dist/`
5. **Deployed to global CDN** with automatic SSL certificate

### 15.3 Post-Deployment Configuration

- Supabase auth redirect URLs updated with production domain
- Google Maps API key restrictions updated with production domain
- All APIs verified working on production

---

## 16. Future Enhancements

| Feature | Description | Status |
|---------|-------------|--------|
| AI Travel Chatbot | Conversational trip planning assistant | Coming Soon |
| AI Personalized Picks | ML-based destination recommendations from travel history | Coming Soon |
| AI Packing Checklist | Auto-generated packing list based on weather & activities | Coming Soon |
| Mood-Based Suggestions | Destination recommendations based on mood/energy | Coming Soon |
| Multi-Language Support | Hindi, Bengali, Tamil, and other Indian language support | Planned |
| Offline Mode | Service worker for offline access to saved trips | Planned |
| Social Features | Share itineraries, collaborative trip planning | Planned |
| Real-Time Price Tracking | Live hotel and flight price monitoring | Planned |

---

## 17. Conclusion

SimpliGo successfully demonstrates a production-grade, full-stack web application that solves real-world travel planning challenges specific to the Indian context. Key achievements include:

1. **Hybrid Data Architecture** — Combines Google's real-time POI data with hand-curated Indian cultural information, providing both accuracy and depth
2. **Comprehensive Feature Set** — 17 pages and 60+ components covering the entire travel lifecycle: planning, booking research, itinerary creation, expense tracking, and trip review
3. **Intelligent Algorithms** — Multi-factor budget estimation across 7 categories and heuristic itinerary generation that optimizes for attraction ratings, meal variety, and activity timing
4. **4 API Integrations** — Google Maps/Places/Directions for location intelligence, Open-Meteo for weather forecasting, and Wikipedia for rich content
5. **Production-Ready Infrastructure** — Supabase BaaS with RLS security, lazy-loaded code splitting (65 chunks), and Vercel edge deployment
6. **Premium Design** — Dark/light theming via CSS Custom Properties, animated weather icons, scroll-triggered animations, and mobile-responsive layouts across all 17 pages

The project demonstrates proficiency in modern web development practices including component-based architecture, context-based state management, custom hooks, API integration patterns, responsive design, and cloud deployment.

---

## Appendix

### A. Environment Variables

| Variable | Purpose |
|----------|---------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous (public) API key |
| `VITE_GOOGLE_MAPS_API_KEY` | Google Cloud API key for Maps/Places/Directions |

### B. NPM Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | 19.2.6 | UI framework |
| react-dom | 19.2.6 | DOM renderer |
| react-router-dom | 7.15.1 | Client-side routing |
| @supabase/supabase-js | 2.106.1 | Backend-as-a-Service client |
| @react-google-maps/api | 2.20.8 | Google Maps React wrapper |
| chart.js | 4.5.1 | Chart rendering |
| react-chartjs-2 | 5.3.1 | React Chart.js wrapper |
| lucide-react | 1.16.0 | Icon library |
| vite | 6.4.2 | Build tool |
| @vitejs/plugin-react | 4.7.0 | Vite React plugin |

### C. Key VIVA Talking Points

1. *"We used a hybrid data architecture — Google Places API for real-time data combined with curated local datasets for India-specific cultural information like local food, safety tips, and festival crowd patterns."*

2. *"Supabase provides PostgreSQL and authentication as managed services, letting us focus on features rather than server infrastructure. Row Level Security ensures each user can only access their own data."*

3. *"The budget calculator uses a multi-factor estimation model covering 7 cost categories (transport, accommodation, food, attractions, local transport, shopping, emergency buffer) with 3 budget tiers."*

4. *"The itinerary generator uses a heuristic algorithm that sequences attractions by rating, prevents meal repetition across days, and adapts the schedule for arrival and departure days."*

5. *"We implemented responsive design with CSS custom properties and a dark/light theme system — over 40 design tokens that swap values for dark mode without duplicating any styles."*

6. *"Code splitting with React.lazy produces 65 separate chunks, so users only download the code for the page they're viewing, keeping initial load under 3 seconds."*

---

*Report prepared for: SimpliGo — Smart AI Travel Planner*
*Version: 1.0.0*
*Date: May 2026*
*Author: Debasmita Basak*
*Repository: github.com/debasmitabasak/SimpliGo*
