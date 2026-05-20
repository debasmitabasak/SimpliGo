# Phase 5: Authentication & User Profile

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, React Router v6, Vanilla CSS, Supabase (auth + PostgreSQL), Lucide React icons

### Current Project State (After Phase 4)
- Complete home page with 7 sections (Hero, Search, Destinations, Categories, Inspiration, Weather, Testimonials)
- Layout: Navbar (responsive) + Footer (4-column) wrapping all routes
- Common components: Button, Card, Modal, SearchBar, Badge, Rating, ProgressBar, Tabs, Loader, FilterPanel
- Design system: CSS variables, animations, dark/light mode via ThemeContext
- Data files: `destinations.js` (15 cities + 8 source cities), `testimonials.js`, `categories.js`
- Generated travel images in `public/images/`
- Supabase configured with tables: `profiles`, `trips`, `expenses`, `favorites` + RLS policies + auto-profile trigger

### Supabase Setup (from Phase 1)
- `profiles` table: id (UUID, FK to auth.users), full_name, avatar_url, favorite_destinations, travel_preferences, created_at
- RLS enabled: users can only read/write their own data
- Trigger: `on_auth_user_created` auto-creates a profile row when a new user registers
- Client: `src/lib/supabase.js` exports initialized Supabase client

---

## What This Phase Builds

Complete authentication system using Supabase Auth: registration, login, logout, password reset, and user profile page. Also creates the AuthContext, ProtectedRoute component, and updates the Navbar to show user state.

---

## Tasks

### 5.1 — AuthContext (`src/context/AuthContext.jsx`)

```jsx
import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)       // user profile object
  const [session, setSession] = useState(null)  // Supabase session
  const [loading, setLoading] = useState(true)  // true during initial auth check

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      if (session?.user) fetchProfile(session.user.id)
      else setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session)
        if (session?.user) {
          await fetchProfile(session.user.id)
        } else {
          setUser(null)
          setLoading(false)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  async function fetchProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    if (data) setUser({ ...data, email: session?.user?.email })
    setLoading(false)
  }

  async function signUp(email, password, fullName) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    })
    if (error) throw error
    return data
  }

  async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email, password
    })
    if (error) throw error
    return data
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    setUser(null)
    setSession(null)
  }

  async function resetPassword(email) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/reset-password'
    })
    if (error) throw error
  }

  async function updateProfile(updates) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)
      .select()
      .single()
    if (error) throw error
    setUser(prev => ({ ...prev, ...data }))
    return data
  }

  return (
    <AuthContext.Provider value={{
      user, session, loading,
      signUp, signIn, signOut, resetPassword, updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
```

### 5.2 — useAuth Hook (`src/hooks/useAuth.js`)

Simply re-exports from context:
```javascript
export { useAuth } from '../context/AuthContext'
```

### 5.3 — ProtectedRoute (`src/components/common/ProtectedRoute.jsx`)

```jsx
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Loader from './Loader'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Loader variant="fullPage" text="Checking authentication..." />
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  
  return children
}
```

### 5.4 — LoginPage (`src/pages/LoginPage.jsx`)

**Layout**: Two-column split (desktop), single column (mobile)
- **Left column (55%)**: Login form in a centered card
- **Right column (45%)**: Travel-themed decorative illustration/gradient with floating icons

**Form fields**:
- Email input (`type="email"`, required, validates email format)
- Password input (`type="password"`, required, min 6 chars)
  - Show/hide password toggle icon (Eye/EyeOff from Lucide)
- "Remember me" checkbox (visual only, doesn't need to function)
- `<Button variant="primary" size="lg" loading={isLoading}>Login</Button>`

**Links**:
- "Forgot Password?" → navigates to `/reset-password`
- "Don't have an account? Register" → navigates to `/register`

**Error handling**:
- Display error message above button (red text with AlertCircle icon)
- Common errors: "Invalid email or password", "Network error"

**On success**: Navigate to `location.state?.from || '/dashboard'`

**Right side decoration**:
- Gradient background: `linear-gradient(135deg, var(--primary), var(--primary-dark))`
- Large heading: "Welcome Back, Explorer!"
- Subtitle: "Your next adventure awaits"
- Floating decorative icons (MapPin, Compass, Plane) with `.animate-float`

### 5.5 — RegisterPage (`src/pages/RegisterPage.jsx`)

**Layout**: Same two-column layout as login

**Form fields**:
- Full name input (required, min 2 chars)
- Email input (required, email validation)
- Password input (required, min 6 chars) with strength indicator:
  - Weak (red, <6 chars)
  - Medium (yellow, 6-10 chars, has letters + numbers)
  - Strong (green, 10+ chars, has letters + numbers + symbols)
  - Visual bar below password input that fills and changes color
- Confirm password input (must match password)
- Optional: Travel preference chips — Adventure, Nature, Food, History, Shopping, Relaxation
  - Use `.chip` / `.chip--selected` CSS classes
  - Multi-select, saves to `travel_preferences` JSONB in profiles
- `<Button variant="primary" size="lg" loading={isLoading}>Create Account</Button>`

**Links**:
- "Already have an account? Login" → navigates to `/login`

**On success**: Navigate to `/dashboard` (Supabase auto-creates profile via trigger)

**Right side decoration**:
- Same gradient background
- "Start Your Journey"
- "Plan trips smarter with SimpliGo"

### 5.6 — ResetPasswordPage (`src/pages/ResetPasswordPage.jsx`)

**Layout**: Centered card, no two-column split

**Form**:
- Email input
- `<Button variant="primary">Send Reset Link</Button>`
- On success: show green success message "Check your email for a password reset link"
- On error: show red error message

**Links**: "Back to Login" → `/login`

### 5.7 — ProfilePage (`src/pages/ProfilePage.jsx`)

**Layout**: Wrapped in `<PageWrapper title="My Profile">`

**Sections**:
1. **Profile Header**:
   - Large colored initials circle (first letter of first + last name)
   - Full name (editable — click pencil icon → inline input → save)
   - Email (read-only)
   - "Member since" date

2. **Travel Preferences**:
   - Editable interest chips (same as registration)
   - Save button appears when changed

3. **Trip Statistics** (cards row):
   - Total trips count (from Supabase trips)
   - Favorite destinations count (from Supabase favorites)
   - Total spent (sum of all expenses)

4. **Recent Trips**: List of last 5 trips with destination, dates, status badge
   - Each has "View" link → `/trip/:tripId`

5. **Actions**:
   - "Change Password" expandable section
   - "Logout" button (variant="danger")

### 5.8 — Auth Styles (`src/styles/auth.css`)

Key styles:
- `.auth-page`: Two-column split layout (grid: 55% 45%)
- `.auth-form-container`: Centered card with form, max-width 440px
- `.auth-decoration`: Right side gradient with centered text
- `.auth-decoration__icons`: Floating icons with `.animate-float` and stagger delays
- `.password-strength`: Progress bar under password input (3 segments)
- `.password-toggle`: Absolute positioned eye icon inside password input
- Responsive: stack columns on mobile (<768px), form takes full width

### 5.9 — Update App.jsx

```jsx
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/common/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import ProfilePage from './pages/ProfilePage'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/profile" element={
              <ProtectedRoute><ProfilePage /></ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute><Placeholder name="Dashboard" /></ProtectedRoute>
            } />
            <Route path="/plan" element={
              <ProtectedRoute><Placeholder name="Trip Planner" /></ProtectedRoute>
            } />
            {/* ... wrap all protected routes in <ProtectedRoute> */}
          </Routes>
        </main>
        <Footer />
      </AuthProvider>
    </ThemeProvider>
  )
}
```

### 5.10 — Update Navbar

Add auth-aware rendering:
```jsx
import { useAuth } from '../../context/AuthContext'

// Inside Navbar component:
const { user, signOut } = useAuth()

// Render conditionally:
{user ? (
  // Logged in: Show user avatar circle + dropdown
  // Dropdown items: Dashboard, Profile, Saved Trips, Logout
) : (
  // Logged out: Show Login + Register buttons
)}
```

User dropdown menu:
- Trigger: clicking initials circle shows dropdown
- Items: Dashboard (LayoutDashboard icon), Profile (User icon), Saved Trips (Heart icon), divider, Logout (LogOut icon, danger color)
- Click outside closes dropdown

---

## Important Supabase Notes

### Email Confirmation
By default, Supabase requires email confirmation. For development, you can disable it:
- Supabase Dashboard → Authentication → Providers → Email → Toggle off "Confirm email"

### Session Persistence
Supabase automatically persists sessions in localStorage. After refresh, `getSession()` returns the saved session.

### Profile Auto-Creation
The trigger from Phase 1 (`on_auth_user_created`) auto-creates a profile row. The `full_name` comes from `options.data.full_name` passed during `signUp`.

---

## Verification

1. **Register**: Fill form → submit → user created in Supabase Auth, profile row created in `profiles` table → redirected to dashboard
2. **Login**: Use registered credentials → session starts → redirected to dashboard
3. **Session persistence**: Refresh page → user stays logged in (no redirect to login)
4. **Logout**: Click logout → session cleared → redirected to home → protected routes redirect to login
5. **Protected routes**: Visit `/dashboard` while logged out → redirected to `/login`
6. **Password reset**: Enter email → "Check email" message appears → Supabase sends reset email
7. **Profile page**: Shows user name, email, can edit name, shows trip stats
8. **Navbar**: Shows login/register buttons (logged out) OR user avatar dropdown (logged in)
9. **Dark mode**: Auth pages look correct in both themes
10. **Mobile**: Auth forms are usable, columns stack properly

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `src/context/AuthContext.jsx` | Auth state management with Supabase |
| `src/hooks/useAuth.js` | Re-export of useAuth hook |
| `src/components/common/ProtectedRoute.jsx` | Route guard for authenticated pages |
| `src/pages/LoginPage.jsx` | Login form with two-column layout |
| `src/pages/RegisterPage.jsx` | Registration form with password strength |
| `src/pages/ResetPasswordPage.jsx` | Password reset email form |
| `src/pages/ProfilePage.jsx` | User profile with editable info and stats |
| `src/styles/auth.css` | Auth page styles |

### Files Modified
| File | Change |
|------|--------|
| `src/App.jsx` | Wrapped in AuthProvider, added auth routes, protected routes |
| `src/components/layout/Navbar.jsx` | Added auth-aware rendering (avatar dropdown vs login buttons) |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 5 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 5 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 6 is being started next, change Phase 6 status to `🟡 In Progress`

---

## What Comes Next

**Phase 6**: API Integration Layer — Google Places, Directions, Wikipedia, and weather API wrappers + curated local data files (entry fees, local food, souvenirs, safety, transport, crowd).
