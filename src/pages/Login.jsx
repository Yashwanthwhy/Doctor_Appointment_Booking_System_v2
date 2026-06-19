import React, { useState } from 'react'
import { authenticatePatient } from '../utils/auth.js'

function Login({ onLogin }) {
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')
    const user = authenticatePatient(email, password)

    if (!user) {
      setError('Invalid email or password.')
      return
    }

    onLogin({ role: 'patient', user })
  }

  return (
    <main className="app-shell page-shell">
      <section className="panel form-page">
        <p className="eyebrow">Login</p>
        <h1>Patient Login</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input name="email" type="email" placeholder="Enter email" required />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="Enter password" required />
          </label>
          <button type="submit">Login</button>
          {error && <p className="error">{error}</p>}
        </form>
      </section>
    </main>
  )
}

export default Login
