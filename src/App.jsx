import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Feedback from './pages/Feedback.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Notifications from './pages/Notifications.jsx'
import Services from './pages/Services.jsx'
import Signup from './pages/Signup.jsx'
import { clearSession, loadSession, saveSession } from './utils/auth.js'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [session, setSession] = useState(loadSession)

  function handleLogin(sessionData) {
    saveSession(sessionData)
    setSession(sessionData)
    setCurrentPage(sessionData.role === 'admin' ? 'admin-dashboard' : 'home')
  }

  function handleLogout() {
    clearSession()
    setSession(null)
    setCurrentPage('home')
  }

  function renderPage() {
    if (currentPage === 'services') return <Services />
    if (currentPage === 'notifications') return <Notifications />
    if (currentPage === 'feedback') return <Feedback />
    if (currentPage === 'login') return <Login onLogin={handleLogin} />
    if (currentPage === 'admin-login') return <AdminLogin onLogin={handleLogin} />
    if (currentPage === 'signup') return <Signup onLogin={handleLogin} />
    if (currentPage === 'admin-dashboard') return <AdminDashboard onLogout={handleLogout} />
    return <Home session={session} onNavigate={setCurrentPage} />
  }

  return (
    <>
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        session={session}
        onLogout={handleLogout}
      />
      {renderPage()}
    </>
  )
}

export default App
