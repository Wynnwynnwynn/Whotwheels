import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Onboarding from './pages/Onboarding'
import Scanner from './pages/Scanner'
import CarProfile from './pages/CarProfile'
import Garage from './pages/Garage'
import Profile from './pages/Profile'

export default function App() {
  return (
    <BrowserRouter>
      <div className="max-w-md mx-auto min-h-screen bg-surface-lowest">
        <Routes>
          <Route path="/"           element={<Navigate to="/onboarding" replace />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/scanner"    element={<Scanner />} />
          <Route path="/car/:id"    element={<CarProfile />} />
          <Route path="/garage"     element={<Garage />} />
          <Route path="/profile"    element={<Profile />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
