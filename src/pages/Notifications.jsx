import React from 'react'
import { formatAppointmentDate, loadAppointments } from '../utils/appointments'

function Notifications() {
  const appointments = loadAppointments()
  const clinicNotifications = [
    'Cardiology appointments are open today from 4:00 PM.',
    'Dermatology doctor is available tomorrow morning.',
    'Bring previous reports for follow-up consultations.',
  ]

  return (
    <main className="app-shell page-shell">
      <section className="panel">
        <p className="eyebrow">Notifications</p>
        <h1>Clinic Notifications</h1>

        {appointments.length > 0 && (
          <div className="notice-list">
            {appointments.map((appointment) => (
              <article className="notice appointment-notice" key={appointment.id}>
                <strong>Appointment booked</strong>
                <span>
                  {appointment.patientName} with {appointment.doctorName}
                </span>
                {appointment.hospitalName && <span>{appointment.hospitalName}</span>}
                <time>
                  {formatAppointmentDate(appointment.date)} - {appointment.time}
                </time>
              </article>
            ))}
          </div>
        )}

        <div className="notice-list">
          {clinicNotifications.map((notification) => (
            <p className="notice" key={notification}>
              {notification}
            </p>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Notifications
