# Phase 3: Layout & Common Components

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, React Router v6, Vanilla CSS, Supabase, Google Maps API, Lucide React icons, Google Fonts (Outfit + Inter)

### Current Project State (After Phase 2)
- Vite + React project running with all dependencies
- Supabase configured (4 tables + RLS)
- Google Cloud APIs enabled
- Complete CSS design system: `variables.css` (tokens), `animations.css` (keyframes), `index.css` (reset + base), `components.css` (button/card/badge/input styles)
- `ThemeContext.jsx` — dark/light mode toggle with localStorage
- Routing skeleton with 17 routes

### Key CSS Classes Available (from Phase 2)
- Buttons: `.btn`, `.btn--primary`, `.btn--secondary`, `.btn--outline`, `.btn--ghost`, `.btn--danger`, `.btn--accent`, `.btn--sm`, `.btn--lg`
- Cards: `.card`, `.card--hover`, `.card--glass`
- Badges: `.badge`, `.badge--primary`, `.badge--success`, `.badge--warning`, `.badge--danger`, `.badge--info`
- Inputs: `.input`, `.input-group`, `.input--error`, `.chip`, `.chip--selected`
- Utility: `.container`, `.section`, `.section-title`, `.section-subtitle`, `.skeleton`
- Animations: `.animate-fade-in`, `.animate-fade-in-up`, `.animate-scale-in`, `.animate-shimmer`

---

## What This Phase Builds

All reusable React components that will be used across the entire app: layout shell (Navbar, Footer, PageWrapper) and common UI components (Button, Card, Modal, SearchBar, Badge, Rating, ProgressBar, Tabs, Loader, FilterPanel). Also creates the `useDebounce` hook.

---

## Tasks

### 3.1 — Navbar (`src/components/layout/Navbar.jsx`)

**Props**: None (uses `useAuth` context from Phase 5, `useTheme` from Phase 2)

**Features**:
- SimpliGo brand name/logo (left)
- Navigation links: Home (`/`), Explore, Plan Trip (`/plan`), Dashboard (`/dashboard`)
- Right side: Dark mode toggle (Sun/Moon icon), Login + Register buttons (logged out) OR user avatar dropdown (logged in)
- Mobile: Hamburger icon → slide-out drawer with all links
- Transparent background at top of page → solid `var(--bg-card)` with shadow on scroll
- Fixed position at top (`position: fixed`)
- Height: `var(--navbar-height)` = 70px
- Active route gets highlighted link style

**Note**: Auth-dependent rendering (user avatar vs login buttons) should be implemented as conditional checks. If `useAuth` is not yet available (Phase 5), use a placeholder `const user = null` for now and add auth integration in Phase 5.

**Icons from Lucide**: `Menu`, `X`, `Sun`, `Moon`, `User`, `LogOut`, `MapPin`, `Compass`, `Map`, `LayoutDashboard`

**CSS**: Add styles to `src/styles/components.css` or create inline within component

### 3.2 — Footer (`src/components/layout/Footer.jsx`)

**Features**:
- 4-column grid layout:
  - **Column 1 — Brand**: "SimpliGo" heading, tagline "Your smart travel companion", social media icons (Instagram, Twitter, Facebook, YouTube — visual only, `#` hrefs)
  - **Column 2 — Quick Links**: Home, Plan a Trip, Explore Destinations, Dashboard, Budget Calculator
  - **Column 3 — Top Destinations**: Goa, Jaipur, Manali, Kerala, Varanasi (link to `/explore/:id`)
  - **Column 4 — Contact**: Email icon + "hello@simpligo.in", Phone icon + "+91 98765 43210", Newsletter: email input + "Subscribe" button (visual only)
- Bottom bar: "© 2026 SimpliGo. All rights reserved." centered
- Background: `var(--bg-secondary)`
- Responsive: 4 cols → 2 cols (tablet) → 1 col (mobile)

### 3.3 — PageWrapper (`src/components/layout/PageWrapper.jsx`)

**Props**: `{ children, title, className }`

**Features**:
- Wraps page content with: `padding-top: var(--navbar-height)` (to offset fixed navbar)
- `<div className="container">` for max-width centering
- Fade-in animation on mount (`.animate-fade-in`)
- Sets `document.title` based on `title` prop (e.g., "Plan Trip — SimpliGo")
- Scrolls to top on mount (`window.scrollTo(0, 0)`)

### 3.4 — Button (`src/components/common/Button.jsx`)

**Props**:
```
{
  variant = 'primary',  // 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'accent'
  size = 'md',          // 'sm' | 'md' | 'lg'
  loading = false,
  disabled = false,
  icon: Icon,           // Lucide icon component
  iconPosition = 'left', // 'left' | 'right'
  onClick,
  children,
  type = 'button',      // 'button' | 'submit'
  className = '',
  ...rest               // spread remaining props (e.g., aria attributes)
}
```

**Renders**: `<button>` with appropriate CSS classes from `components.css`. Shows spinner icon when `loading=true`.

### 3.5 — Card (`src/components/common/Card.jsx`)

**Props**:
```
{
  image,          // image URL (optional)
  imageAlt = '',
  imageHeight,    // CSS height for image (e.g., '200px')
  badge,          // ReactNode for badge overlay (optional)
  hover = true,   // enable hover lift effect
  glass = false,  // glassmorphism variant
  className = '',
  onClick,
  children
}
```

### 3.6 — Modal (`src/components/common/Modal.jsx`)

**Props**:
```
{
  isOpen,       // boolean
  onClose,      // function
  title,        // string
  size = 'md',  // 'sm' | 'md' | 'lg'
  children,     // body content
  footer        // ReactNode for footer buttons (optional)
}
```

**Features**:
- Portal rendered (use `ReactDOM.createPortal` to `document.body`)
- Dark backdrop with `var(--bg-overlay)`, click to close
- Scale-in animation when opening
- Escape key closes modal
- Prevents body scroll when open (`document.body.style.overflow = 'hidden'`)
- Close (X) button top-right
- Size variants: sm (400px), md (560px), lg (720px) max-width

### 3.7 — SearchBar (`src/components/common/SearchBar.jsx`)

**Props**:
```
{
  placeholder = 'Search...',
  value,
  onChange,
  suggestions = [],   // array of { label, value, icon }
  onSelect,           // (suggestion) => void
  loading = false,
  className = ''
}
```

**Features**:
- `Search` icon (Lucide) on left inside input
- Debounced onChange using `useDebounce` hook
- Clear (X) button when text present
- Dropdown below input showing suggestions (absolute positioned)
- Suggestion items clickable → calls `onSelect`
- Loading spinner in dropdown while fetching
- Keyboard: ArrowDown/Up to navigate, Enter to select, Escape to close

### 3.8 — Badge (`src/components/common/Badge.jsx`)

**Props**: `{ variant = 'primary', dot = false, children, className }`

Uses `.badge` + `.badge--{variant}` CSS classes. If `dot=true`, renders a small colored circle before text.

### 3.9 — Rating (`src/components/common/Rating.jsx`)

**Props**: `{ value = 0, max = 5, count, size = 'sm', className }`

- Renders filled/half/empty stars using `Star` icon from Lucide
- `value` supports decimals (e.g., 4.3 → 4 full + 1 half star)
- `count` renders "(245 reviews)" text after stars
- `size`: sm = 14px, md = 18px, lg = 24px icons
- Star colors: filled = `var(--accent)`, empty = `var(--text-tertiary)`

### 3.10 — ProgressBar (`src/components/common/ProgressBar.jsx`)

**Props**: `{ value = 0, max = 100, label, color, showPercent = true, animated = true, className }`

- Track (background) + fill bar
- Auto color based on percentage: green (0-60%), yellow (60-85%), red (85-100%) — unless `color` prop overrides
- Animated fill width on mount (CSS transition: width 0.8s ease)
- Optional label text above bar
- Optional percentage text inside/after bar

### 3.11 — Tabs (`src/components/common/Tabs.jsx`)

**Props**: `{ tabs = [{ label, content, icon }], defaultIndex = 0, className }`

- Tab headers in a horizontal row
- Active tab has bottom border highlight (2px solid `var(--primary)`) with sliding animation
- Content panel below with fade transition on tab switch
- On mobile: tabs become horizontally scrollable (`overflow-x: auto`)

### 3.12 — Loader (`src/components/common/Loader.jsx`)

**Props**: `{ variant = 'inline', text = 'Loading...', className }`

**Variants**:
- `fullPage`: Centered on screen with backdrop, spinning circle + text
- `inline`: Small spinner inline with text
- `skeleton`: Renders shimmer blocks (use `.skeleton` CSS class) — children define shape

### 3.13 — FilterPanel (`src/components/common/FilterPanel.jsx`)

**Props**:
```
{
  filters = [
    {
      key: 'budget',
      label: 'Budget',
      type: 'radio',         // 'checkbox' | 'radio' | 'range'
      options: [
        { label: 'Budget ₹', value: 'budget' },
        { label: 'Standard ₹₹', value: 'standard' },
        { label: 'Premium ₹₹₹', value: 'premium' }
      ]
    },
    {
      key: 'type',
      label: 'Type',
      type: 'checkbox',
      options: [
        { label: 'Hotel', value: 'hotel' },
        { label: 'Hostel', value: 'hostel' },
      ]
    }
  ],
  values = {},       // current filter values { budget: 'standard', type: ['hotel'] }
  onChange,           // (key, value) => void
  onClear,           // () => void
  className = ''
}
```

**Features**:
- Collapsible sections with header + chevron icon
- Section toggle animation (height transition)
- "Clear All" button at top

### 3.14 — useDebounce Hook (`src/hooks/useDebounce.js`)

```javascript
import { useState, useEffect } from 'react'

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
```

---

## Verification

1. Import and render Navbar at top of App → shows brand, links, dark mode toggle
2. Import and render Footer at bottom → shows 4-column layout
3. Create a test page that renders every common component:
   - Button (all variants + sizes + loading)
   - Card (with image, with badge, glass variant)
   - Modal (open/close)
   - SearchBar (type, see suggestions)
   - Badge (all variants)
   - Rating (various values)
   - ProgressBar (various percentages)
   - Tabs (3 tabs with content)
   - Loader (all variants)
   - FilterPanel (checkbox + radio groups)
4. Test mobile: Navbar hamburger menu opens/closes, Footer stacks, components don't overflow
5. Test dark mode: Toggle theme, all components look correct in both modes

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `src/components/layout/Navbar.jsx` | Top navigation bar with responsive mobile menu |
| `src/components/layout/Footer.jsx` | 4-column footer with links and contact |
| `src/components/layout/PageWrapper.jsx` | Page wrapper with padding, title, scroll-to-top |
| `src/components/common/Button.jsx` | Reusable button with variants, sizes, loading |
| `src/components/common/Card.jsx` | Card with image, badge, glass, hover |
| `src/components/common/Modal.jsx` | Portal modal with backdrop, animation, escape |
| `src/components/common/SearchBar.jsx` | Debounced search with suggestions dropdown |
| `src/components/common/Badge.jsx` | Colored status badges |
| `src/components/common/Rating.jsx` | Star rating display |
| `src/components/common/ProgressBar.jsx` | Animated progress bar with auto-color |
| `src/components/common/Tabs.jsx` | Tab navigation with sliding indicator |
| `src/components/common/Loader.jsx` | Full-page, inline, and skeleton loaders |
| `src/components/common/FilterPanel.jsx` | Collapsible filter sections |
| `src/hooks/useDebounce.js` | Debounce hook for search inputs |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 3 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 3 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 4 is being started next, change Phase 4 status to `🟡 In Progress`

---

## What Comes Next

**Phase 4**: Home Page — Hero section, search trip, popular destinations, travel categories, testimonials, weather highlights, inspiration cards.
