import React, { useState } from 'react'
import { authenticateAdmin } from '../utils/auth.js'

function AdminLogin({ onLogin }) {
  const [status, setStatus] = useState({ message: '', error: '' })

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const id = formData.get('adminId')
    const password = formData.get('password')

    if (!authenticateAdmin(email, id, password)) {
      setStatus({ message: '', error: 'Invalid admin credentials.' })
      return
    }

    onLogin({ role: 'admin' })
    setStatus({ message: 'Admin login successful.', error: '' })
  }

  return (
    <main className="app-shell page-shell">
      <section className="panel form-page">
        <p className="eyebrow">Admin Login</p>
        <h1>Admin Portal</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Admin Email
            <input name="email" type="email" placeholder="Enter admin email" required />
          </label>
          <label>
            Admin ID
            <input name="adminId" type="text" placeholder="Enter admin ID" required />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="Enter password" required />
          </label>
          <button type="submit">Login as Admin</button>
          <p className="form-note">Demo credentials: admin@medibook.com / ADMIN001 / admin123</p>
          {status.message && <p className="success">{status.message}</p>}
          {status.error && <p className="error">{status.error}</p>}
        </form>
      </section>
    </main>
  )
}

export default AdminLogin
