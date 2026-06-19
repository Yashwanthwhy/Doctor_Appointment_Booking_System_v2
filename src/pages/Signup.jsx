import React, { useState } from 'react'
import { registerUser } from '../utils/auth.js'

function Signup({ onLogin }) {
  const [status, setStatus] = useState({ message: '', error: '' })

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const password = formData.get('password')

    const result = registerUser({ name, email, password })
    if (!result.success) {
      setStatus({ message: '', error: result.message })
      return
    }

    onLogin({ role: 'patient', user: result.user })
  }

  return (
    <main className="app-shell page-shell">
      <section className="panel form-page">
        <p className="eyebrow">Signup</p>
        <h1>Create Patient Account</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Full Name
            <input name="name" type="text" placeholder="Enter full name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="Enter email" required />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="Create password" required />
          </label>
          <button type="submit">Create Account</button>
          {status.message && <p className="success">{status.message}</p>}
          {status.error && <p className="error">{status.error}</p>}
        </form>
      </section>
    </main>
  )
}

export default Signup
