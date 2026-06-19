import React from 'react'

function Navbar({ currentPage, onNavigate, session, onLogout }) {
  const links = session?.role === 'admin'
    ? [
        { id: 'admin-dashboard', label: 'Admin Dashboard' },
        { id: 'home', label: 'Home' },
      ]
    : session?.role === 'patient'
      ? [
          { id: 'home', label: 'Book Appointment' },
          { id: 'services', label: 'Services' },
          { id: 'notifications', label: 'Notifications' },
          { id: 'feedback', label: 'Feedback' },
        ]
      : [
          { id: 'home', label: 'Home' },
          { id: 'services', label: 'Services' },
          { id: 'notifications', label: 'Notifications' },
          { id: 'feedback', label: 'Feedback' },
          { id: 'login', label: 'Login' },
          { id: 'admin-login', label: 'Admin Login' },
        ]

  return (
    <header className="navbar">
      <button className="brand" type="button" onClick={() => onNavigate('home')}>
        <span className="brand-icon">+</span>
        <span>MediBook</span>
      </button>

      <nav aria-label="Main navigation">
        {links.map((link) => (
          <button
            className={currentPage === link.id ? 'active' : ''}
            key={link.id}
            type="button"
            onClick={() => onNavigate(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>

      {session && (
        <div className="navbar-actions">
          <span className="navbar-user">
            {session.role === 'admin' ? 'Admin' : `Hi, ${session.user.name}`}
          </span>
          <button className="logout-button" type="button" onClick={onLogout}>
            Logout
          </button>
        </div>
      )}
    </header>
  )
}

export default Navbar
