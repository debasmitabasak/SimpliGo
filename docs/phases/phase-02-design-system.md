# Phase 2: Design System & Global Styles

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, React Router v6, Vanilla CSS + CSS Variables, Supabase, Google Maps API, Chart.js, Lucide React icons, Google Fonts (Outfit + Inter)

### Current Project State (After Phase 1)
- Vite + React project scaffolded and running
- All npm dependencies installed
- Supabase configured with 4 tables (profiles, trips, expenses, favorites) + RLS policies
- Google Cloud APIs enabled (Maps, Places, Directions, Geocoding)
- Routing skeleton with 17 placeholder routes in `src/App.jsx`
- `src/lib/supabase.js` — Supabase client initialized

---

## What This Phase Builds

The complete CSS design system: color palette, typography, spacing, shadows, animations, component base styles, dark/light mode toggle. Every component built in future phases will use these design tokens.

---

## Design Philosophy

- **Premium feel**: Glassmorphism, gradients, soft colored shadows
- **Travel-themed palette**: Teal primary (ocean/sky), amber accent (sunset/warmth)
- **Modern typography**: Outfit for headings (geometric, bold), Inter for body (clean, readable)
- **Micro-animations**: Subtle hover effects, fade-in on scroll, skeleton loading
- **Dark mode**: Full dark theme support via CSS variables and `.dark` class

---

## Tasks

### 2.1 — CSS Variables (`src/styles/variables.css`)

Create the complete design token file:

```css
:root {
  /* ===== Colors — Light Mode ===== */
  --primary: hsl(174, 72%, 40%);
  --primary-light: hsl(174, 72%, 55%);
  --primary-dark: hsl(174, 72%, 28%);
  --primary-50: hsl(174, 72%, 95%);
  --primary-100: hsl(174, 72%, 88%);

  --accent: hsl(35, 95%, 55%);
  --accent-light: hsl(35, 95%, 70%);
  --accent-dark: hsl(35, 95%, 42%);

  --success: hsl(145, 65%, 42%);
  --success-light: hsl(145, 65%, 92%);
  --warning: hsl(40, 90%, 50%);
  --warning-light: hsl(40, 90%, 92%);
  --danger: hsl(0, 75%, 55%);
  --danger-light: hsl(0, 75%, 93%);
  --info: hsl(210, 80%, 55%);
  --info-light: hsl(210, 80%, 93%);

  /* Backgrounds */
  --bg-primary: hsl(210, 20%, 98%);
  --bg-secondary: hsl(210, 18%, 94%);
  --bg-tertiary: hsl(210, 15%, 90%);
  --bg-card: rgba(255, 255, 255, 0.85);
  --bg-glass: rgba(255, 255, 255, 0.6);
  --bg-overlay: rgba(0, 0, 0, 0.5);

  /* Text */
  --text-primary: hsl(220, 20%, 15%);
  --text-secondary: hsl(220, 10%, 45%);
  --text-tertiary: hsl(220, 8%, 65%);
  --text-inverse: hsl(0, 0%, 100%);

  /* Borders */
  --border-light: hsl(220, 15%, 90%);
  --border-medium: hsl(220, 12%, 82%);

  /* ===== Typography ===== */
  --font-heading: 'Outfit', sans-serif;
  --font-body: 'Inter', sans-serif;

  --fs-xs: 0.75rem;    /* 12px */
  --fs-sm: 0.875rem;   /* 14px */
  --fs-base: 1rem;     /* 16px */
  --fs-md: 1.125rem;   /* 18px */
  --fs-lg: 1.5rem;     /* 24px */
  --fs-xl: 2rem;       /* 32px */
  --fs-2xl: 3rem;      /* 48px */
  --fs-3xl: 4rem;      /* 64px */

  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;

  --lh-tight: 1.2;
  --lh-normal: 1.5;
  --lh-relaxed: 1.75;

  /* ===== Spacing ===== */
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-10: 2.5rem;  /* 40px */
  --space-12: 3rem;    /* 48px */
  --space-16: 4rem;    /* 64px */
  --space-20: 5rem;    /* 80px */

  /* ===== Border Radius ===== */
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-pill: 9999px;
  --radius-circle: 50%;

  /* ===== Shadows ===== */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12);
  --shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.15);
  --shadow-primary: 0 4px 14px hsla(174, 72%, 40%, 0.3);
  --shadow-accent: 0 4px 14px hsla(35, 95%, 55%, 0.3);

  /* ===== Z-Index ===== */
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-modal-backdrop: 300;
  --z-modal: 400;
  --z-toast: 500;
  --z-tooltip: 600;

  /* ===== Transitions ===== */
  --transition-fast: 150ms ease;
  --transition-normal: 300ms ease;
  --transition-slow: 500ms ease;

  /* ===== Container ===== */
  --container-max: 1280px;
  --container-padding: var(--space-6);

  /* ===== Navbar ===== */
  --navbar-height: 70px;
}

/* ===== Dark Mode ===== */
html.dark {
  --bg-primary: hsl(220, 25%, 8%);
  --bg-secondary: hsl(220, 22%, 12%);
  --bg-tertiary: hsl(220, 20%, 16%);
  --bg-card: rgba(30, 35, 50, 0.85);
  --bg-glass: rgba(30, 35, 50, 0.6);
  --bg-overlay: rgba(0, 0, 0, 0.7);

  --text-primary: hsl(210, 20%, 93%);
  --text-secondary: hsl(210, 10%, 60%);
  --text-tertiary: hsl(210, 8%, 45%);

  --border-light: hsl(220, 15%, 20%);
  --border-medium: hsl(220, 12%, 28%);

  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.45);
  --shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.5);
}
```

### 2.2 — Animations (`src/styles/animations.css`)

```css
/* ===== Keyframe Animations ===== */

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes slideInRight {
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 5px hsla(174, 72%, 40%, 0.3); }
  50% { box-shadow: 0 0 20px hsla(174, 72%, 40%, 0.5); }
}

/* ===== Animation Utility Classes ===== */
.animate-fade-in { animation: fadeIn var(--transition-normal) ease forwards; }
.animate-fade-in-up { animation: fadeInUp var(--transition-normal) ease forwards; }
.animate-fade-in-down { animation: fadeInDown var(--transition-normal) ease forwards; }
.animate-slide-in-left { animation: slideInLeft var(--transition-normal) ease forwards; }
.animate-slide-in-right { animation: slideInRight var(--transition-normal) ease forwards; }
.animate-scale-in { animation: scaleIn var(--transition-normal) ease forwards; }
.animate-pulse { animation: pulse 2s ease-in-out infinite; }
.animate-shimmer {
  background: linear-gradient(90deg, var(--bg-secondary) 25%, var(--bg-tertiary) 50%, var(--bg-secondary) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}
.animate-float { animation: float 3s ease-in-out infinite; }
.animate-spin { animation: spin 1s linear infinite; }

/* Staggered children delays */
.stagger-1 { animation-delay: 0.1s; }
.stagger-2 { animation-delay: 0.2s; }
.stagger-3 { animation-delay: 0.3s; }
.stagger-4 { animation-delay: 0.4s; }
.stagger-5 { animation-delay: 0.5s; }
```

### 2.3 — Global Styles (`src/index.css`)

```css
/* ===== Imports ===== */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');
@import './styles/variables.css';
@import './styles/animations.css';
@import './styles/components.css';

/* ===== CSS Reset ===== */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  font-family: var(--font-body);
  font-size: var(--fs-base);
  font-weight: var(--fw-regular);
  line-height: var(--lh-normal);
  color: var(--text-primary);
  background-color: var(--bg-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  transition: background-color var(--transition-normal), color var(--transition-normal);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: var(--fw-bold);
  line-height: var(--lh-tight);
  color: var(--text-primary);
}

h1 { font-size: var(--fs-3xl); }
h2 { font-size: var(--fs-2xl); }
h3 { font-size: var(--fs-xl); }
h4 { font-size: var(--fs-lg); }
h5 { font-size: var(--fs-md); }
h6 { font-size: var(--fs-base); }

a {
  color: var(--primary);
  text-decoration: none;
  transition: color var(--transition-fast);
}
a:hover { color: var(--primary-dark); }

img {
  max-width: 100%;
  height: auto;
  display: block;
}

ul, ol { list-style: none; }

button {
  font-family: var(--font-body);
  cursor: pointer;
  border: none;
  outline: none;
  background: none;
}

input, textarea, select {
  font-family: var(--font-body);
  font-size: var(--fs-base);
  outline: none;
  border: none;
}

/* ===== Focus Visible (Accessibility) ===== */
:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
  border-radius: var(--radius-xs);
}

/* ===== Selection ===== */
::selection {
  background-color: var(--primary-100);
  color: var(--primary-dark);
}

/* ===== Scrollbar ===== */
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: var(--bg-secondary); }
::-webkit-scrollbar-thumb {
  background: var(--text-tertiary);
  border-radius: var(--radius-pill);
}
::-webkit-scrollbar-thumb:hover { background: var(--text-secondary); }

/* ===== Utility Classes ===== */
.container {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--container-padding);
}

.section {
  padding: var(--space-20) 0;
}

.section-title {
  font-size: var(--fs-2xl);
  margin-bottom: var(--space-3);
  text-align: center;
}

.section-subtitle {
  font-size: var(--fs-md);
  color: var(--text-secondary);
  text-align: center;
  margin-bottom: var(--space-12);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.text-center { text-align: center; }
.text-primary { color: var(--primary); }
.text-accent { color: var(--accent); }
.text-secondary { color: var(--text-secondary); }

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

/* ===== Responsive ===== */
@media (max-width: 768px) {
  h1 { font-size: var(--fs-2xl); }
  h2 { font-size: var(--fs-xl); }
  h3 { font-size: var(--fs-lg); }
  .section { padding: var(--space-12) 0; }
  .section-title { font-size: var(--fs-xl); }
  :root {
    --container-padding: var(--space-4);
  }
}

@media (max-width: 480px) {
  h1 { font-size: var(--fs-xl); }
  h2 { font-size: var(--fs-lg); }
}
```

### 2.4 — Component Base Styles (`src/styles/components.css`)

```css
/* ===== Button ===== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  cursor: pointer;
  border: 2px solid transparent;
  white-space: nowrap;
}

.btn--primary {
  background: var(--primary);
  color: var(--text-inverse);
}
.btn--primary:hover {
  background: var(--primary-dark);
  box-shadow: var(--shadow-primary);
  transform: translateY(-1px);
}

.btn--secondary {
  background: var(--bg-secondary);
  color: var(--text-primary);
}
.btn--secondary:hover {
  background: var(--bg-tertiary);
}

.btn--outline {
  background: transparent;
  border-color: var(--primary);
  color: var(--primary);
}
.btn--outline:hover {
  background: var(--primary);
  color: var(--text-inverse);
}

.btn--ghost {
  background: transparent;
  color: var(--text-secondary);
}
.btn--ghost:hover {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.btn--danger {
  background: var(--danger);
  color: var(--text-inverse);
}
.btn--danger:hover {
  background: hsl(0, 75%, 45%);
}

.btn--accent {
  background: var(--accent);
  color: var(--text-inverse);
}
.btn--accent:hover {
  background: var(--accent-dark);
  box-shadow: var(--shadow-accent);
  transform: translateY(-1px);
}

.btn--sm { padding: var(--space-2) var(--space-4); font-size: var(--fs-xs); }
.btn--lg { padding: var(--space-4) var(--space-8); font-size: var(--fs-base); }

.btn:disabled, .btn--loading {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}

.btn__spinner {
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: var(--radius-circle);
  animation: spin 0.6s linear infinite;
}

/* ===== Card ===== */
.card {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  transition: all var(--transition-normal);
}

.card--hover:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.card--glass {
  background: var(--bg-glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.card__image {
  width: 100%;
  border-radius: var(--radius-md);
  object-fit: cover;
  margin-bottom: var(--space-4);
}

.card__badge {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
}

/* ===== Badge ===== */
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1) var(--space-3);
  font-size: var(--fs-xs);
  font-weight: var(--fw-semibold);
  border-radius: var(--radius-pill);
}

.badge--primary { background: var(--primary-50); color: var(--primary-dark); }
.badge--success { background: var(--success-light); color: var(--success); }
.badge--warning { background: var(--warning-light); color: var(--warning); }
.badge--danger { background: var(--danger-light); color: var(--danger); }
.badge--info { background: var(--info-light); color: var(--info); }

/* ===== Form Inputs ===== */
.input-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.input-group label {
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  color: var(--text-secondary);
}

.input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  background: var(--bg-primary);
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-size: var(--fs-base);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-50);
}

.input--error {
  border-color: var(--danger);
}
.input--error:focus {
  box-shadow: 0 0 0 3px var(--danger-light);
}

.input-error-text {
  font-size: var(--fs-xs);
  color: var(--danger);
}

.textarea {
  min-height: 100px;
  resize: vertical;
}

/* ===== Chip / Tag ===== */
.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  border-radius: var(--radius-pill);
  border: 1.5px solid var(--border-medium);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.chip:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.chip--selected {
  background: var(--primary);
  border-color: var(--primary);
  color: var(--text-inverse);
}

/* ===== Skeleton ===== */
.skeleton {
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  animation: shimmer 1.5s ease-in-out infinite;
  background: linear-gradient(90deg, var(--bg-secondary) 25%, var(--bg-tertiary) 50%, var(--bg-secondary) 75%);
  background-size: 200% 100%;
}

.skeleton--text { height: 16px; width: 100%; }
.skeleton--title { height: 28px; width: 60%; }
.skeleton--image { height: 200px; width: 100%; border-radius: var(--radius-md); }
.skeleton--circle { width: 48px; height: 48px; border-radius: var(--radius-circle); }
```

### 2.5 — Theme Context (`src/context/ThemeContext.jsx`)

```jsx
import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('simpligo_theme')
    return saved || 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('simpligo_theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
```

### 2.6 — Wrap App in ThemeProvider

Update `src/App.jsx` to wrap everything in `<ThemeProvider>`:
```jsx
import { ThemeProvider } from './context/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <Routes>
        {/* ...existing routes... */}
      </Routes>
    </ThemeProvider>
  )
}
```

---

## Verification

1. `npm run dev` — app loads with correct fonts (Outfit headings, Inter body)
2. Background is light (`--bg-primary`), text is dark (`--text-primary`)
3. Open browser DevTools → add class `dark` to `<html>` → background becomes dark, text becomes light
4. `.card`, `.btn--primary`, `.badge--success` classes render correctly in Elements panel
5. Animation classes work: add `animate-fade-in-up` to any element → it animates on load

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `src/styles/variables.css` | All CSS design tokens (colors, spacing, typography, shadows, z-index) |
| `src/styles/animations.css` | Keyframe animations + utility animation classes |
| `src/index.css` | Global reset, base styles, utility classes, responsive rules |
| `src/styles/components.css` | Base styles for buttons, cards, badges, inputs, chips, skeletons |
| `src/context/ThemeContext.jsx` | Dark/light mode context with localStorage persistence |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 2 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 2 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 3 is being started next, change Phase 3 status to `🟡 In Progress`

---

## What Comes Next

**Phase 3**: Layout & Common Components — Navbar, Footer, PageWrapper, and all reusable React components (Button, Card, Modal, SearchBar, etc.).
