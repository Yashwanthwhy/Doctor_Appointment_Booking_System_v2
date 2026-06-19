import React, { useState } from 'react'

function Feedback() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Thank you for your feedback.')
    event.currentTarget.reset()
  }

  return (
    <main className="app-shell page-shell">
      <section className="panel form-page">
        <p className="eyebrow">Feedback</p>
        <h1>Patient Feedback</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" placeholder="Enter your name" required />
          </label>
          <label>
            Feedback
            <textarea placeholder="Write your feedback" rows="5" required />
          </label>
          <button type="submit">Submit Feedback</button>
          {message && <p className="success">{message}</p>}
        </form>
      </section>
    </main>
  )
}

export default Feedback
