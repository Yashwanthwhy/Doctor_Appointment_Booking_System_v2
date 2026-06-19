import React from 'react'

function Services() {
  const services = [
    {
      name: 'Cardiology consultation',
      doctors: ['Dr. Ananya Rao', 'Dr. Kiran Mehta'],
    },
    {
      name: 'Dermatology care',
      doctors: ['Dr. Vikram Shah', 'Dr. Nisha Kapoor'],
    },
    {
      name: 'Pediatric checkup',
      doctors: ['Dr. Meera Iyer', 'Dr. Rahul Nair'],
    },
    {
      name: 'Orthopedic treatment',
      doctors: ['Dr. Arjun Menon', 'Dr. Priya Sharma'],
    },
    {
      name: 'Report review',
      doctors: ['Dr. Kavita Reddy', 'Dr. Sameer Joshi'],
    },
    {
      name: 'Emergency support',
      doctors: ['Dr. Neha Gupta', 'Dr. Aditya Verma'],
    },
  ]

  return (
    <main className="app-shell page-shell">
      <section className="panel">
        <p className="eyebrow">Services</p>
        <h1>Medical Services</h1>
        <div className="simple-grid">
          {services.map((service) => (
            <article className="simple-card" key={service.name}>
              <strong>{service.name}</strong>
              <div className="doctor-name-list">
                {service.doctors.map((doctor) => (
                  <span key={doctor}>{doctor}</span>
                ))}
              </div>
              <span>Book appointments with trusted clinic specialists.</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Services
