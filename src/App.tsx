import { useEffect, type ReactNode } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useApp } from './context/AppContext'
import CheckoutPage from './pages/CheckoutPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import PaymentPendingPage from './pages/PaymentPendingPage'
import ProfilePage from './pages/ProfilePage'
import SignUpPage from './pages/SignUpPage'
import VehicleDetailPage from './pages/VehicleDetailPage'

function Protected({ children }: { children: ReactNode }) {
  const { user } = useApp()
  const location = useLocation()
  return user ? children : <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
}

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])
  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/armada/:id" element={<VehicleDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/daftar" element={<SignUpPage />} />
        <Route path="/lupa-password" element={<ForgotPasswordPage />} />
        <Route path="/checkout" element={<Protected><CheckoutPage /></Protected>} />
        <Route path="/pembayaran/:orderId" element={<Protected><PaymentPendingPage /></Protected>} />
        <Route path="/akun" element={<Protected><ProfilePage /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
