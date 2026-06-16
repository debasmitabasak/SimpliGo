import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import { TripProvider } from './context/TripContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ProtectedRoute from './components/common/ProtectedRoute'
import Loader from './components/common/Loader'

// Lazy-loaded pages for code splitting
const HomePage = lazy(() => import('./pages/HomePage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const TripPlannerPage = lazy(() => import('./pages/TripPlannerPage'))
const TripResultPage = lazy(() => import('./pages/TripResultPage'))
const ExplorerPage = lazy(() => import('./pages/ExplorerPage'))
const ExplorePage = lazy(() => import('./pages/ExplorePage'))
const FoodGuidePage = lazy(() => import('./pages/FoodGuidePage'))
const ShoppingGuidePage = lazy(() => import('./pages/ShoppingGuidePage'))
const AccommodationPage = lazy(() => import('./pages/AccommodationPage'))
const ItineraryPage = lazy(() => import('./pages/ItineraryPage'))
const BudgetCalculatorPage = lazy(() => import('./pages/BudgetCalculatorPage'))
const ExpenseTrackerPage = lazy(() => import('./pages/ExpenseTrackerPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const SavedTripsPage = lazy(() => import('./pages/SavedTripsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TripProvider>
          <Navbar />
          <main>
            <Suspense fallback={<Loader variant="fullPage" text="Loading..." />}>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />

                {/* Protected routes */}
                <Route path="/dashboard" element={
                  <ProtectedRoute><DashboardPage /></ProtectedRoute>
                } />
                <Route path="/plan" element={
                  <ProtectedRoute><TripPlannerPage /></ProtectedRoute>
                } />
                <Route path="/profile" element={
                  <ProtectedRoute><ProfilePage /></ProtectedRoute>
                } />
                <Route path="/trip/:tripId" element={
                  <ProtectedRoute><TripResultPage /></ProtectedRoute>
                } />
                <Route path="/trip/:tripId/itinerary" element={
                  <ProtectedRoute><ItineraryPage /></ProtectedRoute>
                } />
                <Route path="/expenses" element={
                  <ProtectedRoute><ExpenseTrackerPage /></ProtectedRoute>
                } />
                <Route path="/budget" element={
                  <ProtectedRoute><BudgetCalculatorPage /></ProtectedRoute>
                } />
                <Route path="/saved" element={
                  <ProtectedRoute><SavedTripsPage /></ProtectedRoute>
                } />

                {/* Public destination routes */}
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/explore/:destinationId" element={<ExplorerPage />} />
                <Route path="/accommodation/:destinationId" element={<AccommodationPage />} />
                <Route path="/food/:destinationId" element={<FoodGuidePage />} />
                <Route path="/shopping/:destinationId" element={<ShoppingGuidePage />} />

                {/* 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </TripProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
