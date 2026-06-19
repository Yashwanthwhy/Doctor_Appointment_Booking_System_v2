import React, { useMemo } from 'react'
import { formatAppointmentDate, loadAppointments } from '../utils/appointments'

const WEEKLY_CAPACITY = 30

function getWeekRange(date) {
  const current = new Date(date)
  const day = current.getDay()
  const monday = new Date(current)
  monday.setDate(current.getDate() - ((day + 6) % 7))
  monday.setHours(0, 0, 0, 0)

  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  sunday.setHours(23, 59, 59, 999)

  return { start: monday, end: sunday }
}

function AdminDashboard({ onLogout }) {
  const appointments = loadAppointments()

  const { bookedThisWeek, remainingThisWeek, appointmentsThisWeek } = useMemo(() => {
    const { start, end } = getWeekRange(new Date())
    const weekAppointments = appointments.filter((appointment) => {
      const appointmentDate = new Date(`${appointment.date}T00:00:00`)
      return appointmentDate >= start && appointmentDate <= end
    })

    return {
      bookedThisWeek: weekAppointments.length,
      remainingThisWeek: Math.max(WEEKLY_CAPACITY - weekAppointments.length, 0),
      appointmentsThisWeek: weekAppointments,
    }
  }, [appointments])

  return (
    <main className="app-shell page-shell">
      <section className="panel form-page">
        <div className="section-heading">
          <p className="eyebrow">Admin Portal</p>
          <h1>Weekly Appointment Dashboard</h1>
        </div>
        <div className="dashboard-cards">
          <div className="dashboard-card">
            <strong>{bookedThisWeek}</strong>
            <span>Booked this week</span>
          </div>
          <div className="dashboard-card">
            <strong>{remainingThisWeek}</strong>
            <span>Remaining slots</span>
          </div>
          <div className="dashboard-card">
            <strong>{WEEKLY_CAPACITY}</strong>
            <span>Weekly capacity</span>
          </div>
        </div>

        <section className="panel appointments">
          <div className="section-heading">
            <p className="eyebrow">Appointments</p>
            <h2>This Week&apos;s Bookings</h2>
          </div>

          {appointmentsThisWeek.length > 0 ? (
            <div className="appointment-list">
              {appointmentsThisWeek.map((appointment) => (
                <article className="appointment-card" key={appointment.id}>
                  <div>
                    <strong>{appointment.patientName}</strong>
                    <span>{appointment.reason}</span>
                  </div>
                  <div>
                    <strong>{appointment.doctorName}</strong>
                    <span>{appointment.specialty}</span>
                    {appointment.hospitalName && <span>{appointment.hospitalName}</span>}
                  </div>
                  <time>
                    {formatAppointmentDate(appointment.date)} - {appointment.time}
                  </time>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <strong>No appointments booked this week.</strong>
              <span>Check back after patients schedule appointments.</span>
            </div>
          )}
        </section>

        <button type="button" className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </section>
    </main>
  )
}

export default AdminDashboard
