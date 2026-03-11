 import { Routes, Route, useLocation } from 'react-router-dom'
 import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './routes/PrivateRoute'
import DashboardAluno from './pages/DashboardAluno'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Trilhas from './pages/Trilhas'
import Eventos from './pages/Eventos'
import Sobre from './pages/Sobre'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'

export default function App() {
  const location = useLocation()

  const hideLayout =
    location.pathname.startsWith('/aluno') ||
    location.pathname.startsWith('/login') ||
    location.pathname.startsWith('/register') ||
    location.pathname.startsWith('/forgot-password')

  return (
    <AuthProvider>
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trilhas" element={<Trilhas />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/aluno"
          element={
            <PrivateRoute>
              <DashboardAluno />
            </PrivateRoute>
          }
        />
      </Routes>

      {!hideLayout && <Footer />}
    </AuthProvider>
  )
}
