# Phase 1: Project Setup & Configuration

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Description**: A modern travel planning website built with React that helps users plan trips across Indian destinations. Features include trip planning, Google Maps route visualization, budget estimation, itinerary generation, expense tracking, weather forecasts, and safety information.

### Tech Stack
| Layer | Technology |
|-------|-----------|
| Build Tool | Vite |
| UI Framework | React 18 |
| Routing | React Router v6 |
| Styling | Vanilla CSS + CSS Variables |
| Backend | Supabase (auth + PostgreSQL database) |
| Maps & Places | Google Maps JavaScript API + Places API + Directions API |
| Weather API | Open-Meteo (free, no key) |
| Destination Info | Wikipedia API (free, no key) |
| Charts | Chart.js + react-chartjs-2 |
| Icons | Lucide React |
| Fonts | Google Fonts (Outfit + Inter) |
| Deployment | Vercel |

### NPM Packages (only 7 beyond React)
```
react-router-dom
@supabase/supabase-js
@react-google-maps/api
chart.js
react-chartjs-2
lucide-react
```

---

## Prerequisites
- Node.js installed
- Google Cloud Console account with API key
- Supabase account (supabase.com)

---

## What This Phase Builds

This phase scaffolds the entire project, installs dependencies, configures Supabase (database tables + auth), sets up environment variables, and creates the routing skeleton. By the end, `npm run dev` should boot a blank app with working routing.

---

## Tasks

### 1.1 — Initialize Vite + React Project

Run in `e:\Project`:
```bash
npx -y create-vite@latest ./ --template react
npm install
```

Clean up default Vite files:
- Delete `src/App.css` (we'll use our own styles)
- Clear contents of `src/App.jsx` (will rebuild)
- Clear contents of `src/index.css` (will rebuild in Phase 2)
- Delete `src/assets/react.svg`
- Keep `public/vite.svg` for now (replace with custom favicon later)

### 1.2 — Install Dependencies

```bash
npm install react-router-dom @supabase/supabase-js @react-google-maps/api chart.js react-chartjs-2 lucide-react
```

### 1.3 — Create Folder Structure

Create these empty directories inside `src/`:
```
src/
├── components/
│   ├── layout/
│   ├── common/
│   ├── home/
│   ├── planner/
│   ├── explorer/
│   ├── itinerary/
│   ├── accommodation/
│   ├── expense/
│   ├── weather/
│   ├── safety/
│   ├── crowd/
│   ├── shopping/
│   ├── food/
│   └── dashboard/
├── pages/
├── styles/
├── data/
├── utils/
├── hooks/
├── context/
└── lib/
```

### 1.4 — Create Environment Files

**`.env`** (in project root):
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

**`.env.example`** (template for reference):
```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxxxxx
VITE_GOOGLE_MAPS_API_KEY=AIzaxxxxx
```

### 1.5 — Create `.gitignore`

```gitignore
node_modules
dist
.env
.env.local
*.log
.DS_Store
```

### 1.6 — Supabase Client Initialization

**`src/lib/supabase.js`**:
```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### 1.7 — Supabase Database Setup

In the Supabase dashboard SQL Editor, run:

```sql
-- User profiles (extends Supabase Auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  favorite_destinations TEXT[],
  travel_preferences JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trips
CREATE TABLE trips (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  source_name TEXT NOT NULL,
  source_coords FLOAT8[2],
  destination_name TEXT NOT NULL,
  destination_id TEXT,
  destination_coords FLOAT8[2],
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  travelers INTEGER DEFAULT 1,
  budget_range TEXT CHECK (budget_range IN ('budget', 'standard', 'premium')),
  travel_type TEXT CHECK (travel_type IN ('solo', 'family', 'friends', 'couple')),
  interests TEXT[],
  estimated_budget JSONB,
  itinerary JSONB,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'ongoing', 'completed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Expenses
CREATE TABLE expenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('food', 'transport', 'hotel', 'shopping', 'misc')),
  amount DECIMAL(10,2) NOT NULL,
  description TEXT,
  expense_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Favorites
CREATE TABLE favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  destination_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, destination_id)
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Users can only access their own data
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own trips" ON trips FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own trips" ON trips FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own trips" ON trips FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own trips" ON trips FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own expenses" ON expenses FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own expenses" ON expenses FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own expenses" ON expenses FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own favorites" ON favorites FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own favorites" ON favorites FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own favorites" ON favorites FOR DELETE USING (auth.uid() = user_id);

-- Function to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users insert
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### 1.8 — Google Cloud API Setup

In Google Cloud Console:
1. Create a project (or use existing)
2. Enable these APIs:
   - Maps JavaScript API
   - Places API (New)
   - Directions API
   - Geocoding API
3. Create an API key under Credentials
4. Restrict the key: Application restriction → HTTP referrers → add `localhost:*` and your deployment domain

### 1.9 — App Entry Point

**`src/main.jsx`**:
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
```

### 1.10 — Routing Skeleton

**`src/App.jsx`**:
```jsx
import { Routes, Route } from 'react-router-dom'

// Placeholder pages — will be built in later phases
const Placeholder = ({ name }) => (
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <h1>{name}</h1>
    <p>Coming soon...</p>
  </div>
)

function App() {
  return (
    <Routes>
      <Route path="/" element={<Placeholder name="Home" />} />
      <Route path="/login" element={<Placeholder name="Login" />} />
      <Route path="/register" element={<Placeholder name="Register" />} />
      <Route path="/reset-password" element={<Placeholder name="Reset Password" />} />
      <Route path="/dashboard" element={<Placeholder name="Dashboard" />} />
      <Route path="/plan" element={<Placeholder name="Trip Planner" />} />
      <Route path="/trip/:tripId" element={<Placeholder name="Trip Result" />} />
      <Route path="/trip/:tripId/itinerary" element={<Placeholder name="Itinerary" />} />
      <Route path="/explore/:destination" element={<Placeholder name="Explorer" />} />
      <Route path="/accommodation/:destination" element={<Placeholder name="Accommodation" />} />
      <Route path="/food/:destination" element={<Placeholder name="Food Guide" />} />
      <Route path="/shopping/:destination" element={<Placeholder name="Shopping Guide" />} />
      <Route path="/expenses" element={<Placeholder name="Expense Tracker" />} />
      <Route path="/budget" element={<Placeholder name="Budget Calculator" />} />
      <Route path="/saved" element={<Placeholder name="Saved Trips" />} />
      <Route path="/profile" element={<Placeholder name="Profile" />} />
      <Route path="*" element={<Placeholder name="404 — Page Not Found" />} />
    </Routes>
  )
}

export default App
```

### 1.11 — Update `index.html`

Update `index.html` title:
```html
<title>SimpliGo — Smart AI Travel Planner</title>
```

---

## Verification

1. Run `npm run dev` — app should start at localhost:5173
2. Navigate to `/` — shows "Home - Coming soon..."
3. Navigate to `/login` — shows "Login - Coming soon..."
4. Navigate to `/xyz` — shows "404 — Page Not Found - Coming soon..."
5. Check browser console — no errors
6. Verify Supabase connection: Open browser console, run:
   ```js
   import('/src/lib/supabase.js').then(m => console.log(m.supabase))
   ```
   Should print the Supabase client object (no connection errors)

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and scripts |
| `vite.config.js` | Vite configuration |
| `.env` | API keys |
| `.env.example` | API key template |
| `.gitignore` | Git ignore rules |
| `index.html` | Updated title |
| `src/main.jsx` | App entry point with BrowserRouter |
| `src/App.jsx` | Routing skeleton with all 17 routes |
| `src/lib/supabase.js` | Supabase client |
| `src/index.css` | Empty (built in Phase 2) |
| Supabase tables | profiles, trips, expenses, favorites |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 1 status from `🔴 Not Started` to `🟢 Completed`
2. In the **Phase 1 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **top status line** if this is the first phase: change `🔴 Not Started` to `🟡 In Progress`
4. Update the **Last Updated** date to today's date
5. If Phase 2 is being started next, change Phase 2 status to `🟡 In Progress`

---

## What Comes Next

**Phase 2**: Design System & Global Styles — CSS variables, animations, typography, dark mode.
