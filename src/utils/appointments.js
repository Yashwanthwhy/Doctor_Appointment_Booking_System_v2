const APPOINTMENTS_STORAGE_KEY = 'medibookAppointments'

export function loadAppointments() {
  try {
    const savedAppointments = localStorage.getItem(APPOINTMENTS_STORAGE_KEY)
    return savedAppointments ? JSON.parse(savedAppointments) : []
  } catch {
    return []
  }
}

export function saveAppointments(appointments) {
  localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments))
}

export function formatAppointmentDate(date) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`))
}
