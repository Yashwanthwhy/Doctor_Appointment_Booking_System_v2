import React, { useMemo, useState } from 'react'
import {
  formatAppointmentDate,
  loadAppointments,
  saveAppointments,
} from '../utils/appointments'

const defaultDoctors = [
  {
    id: 'rajesh-kumar',
    name: 'Dr. Rajesh Kumar',
    specialty: 'Cardiologist',
    hospitalName: 'Apollo Hospitals, Jubilee Hills',
    experience: '10 years',
    location: 'Heart Care Wing',
    fee: 'Rs 900',
    next: 'Today, 4:30 PM',
    color: '#0b7db6',
  },
  {
    id: 'priya-sharma',
    name: 'Dr. Priya Sharma',
    specialty: 'Cardiologist',
    hospitalName: 'Yashoda Hospitals, Secunderabad',
    experience: '8 years',
    location: 'Heart Care Wing',
    fee: 'Rs 850',
    next: 'Today, 6:00 PM',
    color: '#0b7db6',
  },
  {
    id: 'amit-reddy',
    name: 'Dr. Amit Reddy',
    specialty: 'Cardiologist',
    hospitalName: 'KIMS Hospitals, Secunderabad',
    experience: '12 years',
    location: 'Heart Care Wing',
    fee: 'Rs 950',
    next: 'Tomorrow, 9:30 AM',
    color: '#0b7db6',
  },
  {
    id: 'neha-patel',
    name: 'Dr. Neha Patel',
    specialty: 'Dermatologist',
    hospitalName: 'AIG Hospitals, Gachibowli',
    experience: '6 years',
    location: 'Skin Care Clinic',
    fee: 'Rs 650',
    next: 'Tomorrow, 11:00 AM',
    color: '#0f766e',
  },
  {
    id: 'kiran-rao',
    name: 'Dr. Kiran Rao',
    specialty: 'Dermatologist',
    hospitalName: 'CARE Hospitals, Banjara Hills',
    experience: '9 years',
    location: 'Skin Care Clinic',
    fee: 'Rs 700',
    next: 'Mon, 12:00 PM',
    color: '#0f766e',
  },
  {
    id: 'sneha-gupta',
    name: 'Dr. Sneha Gupta',
    specialty: 'Dermatologist',
    hospitalName: 'Continental Hospitals, Gachibowli',
    experience: '7 years',
    location: 'Skin Care Clinic',
    fee: 'Rs 650',
    next: 'Tue, 3:30 PM',
    color: '#0f766e',
  },
  {
    id: 'arun-varma',
    name: 'Dr. Arun Varma',
    specialty: 'Neurologist',
    hospitalName: 'Apollo Hospitals, Jubilee Hills',
    experience: '11 years',
    location: 'Neuro Care Unit',
    fee: 'Rs 1000',
    next: 'Today, 5:00 PM',
    color: '#7c3aed',
  },
  {
    id: 'lavanya-reddy',
    name: 'Dr. Lavanya Reddy',
    specialty: 'Gynecologist',
    hospitalName: 'Yashoda Hospitals, Secunderabad',
    experience: '9 years',
    location: 'Women Care Wing',
    fee: 'Rs 800',
    next: 'Tomorrow, 10:00 AM',
    color: '#be185d',
  },
  {
    id: 'suresh-naidu',
    name: 'Dr. Suresh Naidu',
    specialty: 'Orthopedic',
    hospitalName: 'KIMS Hospitals, Secunderabad',
    experience: '14 years',
    location: 'Bone and Joint Center',
    fee: 'Rs 900',
    next: 'Mon, 4:00 PM',
    color: '#b45309',
  },
  {
    id: 'meghana-kapoor',
    name: 'Dr. Meghana Kapoor',
    specialty: 'Pediatrician',
    hospitalName: 'Rainbow Children Hospital, Banjara Hills',
    experience: '8 years',
    location: 'Child Care Clinic',
    fee: 'Rs 700',
    next: 'Tue, 11:30 AM',
    color: '#0891b2',
  },
  {
    id: 'farhan-ali',
    name: 'Dr. Farhan Ali',
    specialty: 'ENT Specialist',
    hospitalName: 'MediCover Hospitals, Hitec City',
    experience: '10 years',
    location: 'ENT Clinic',
    fee: 'Rs 650',
    next: 'Wed, 2:30 PM',
    color: '#4f46e5',
  },
  {
    id: 'shreya-menon',
    name: 'Dr. Shreya Menon',
    specialty: 'General Physician',
    hospitalName: 'Star Hospitals, Banjara Hills',
    experience: '7 years',
    location: 'General Medicine',
    fee: 'Rs 500',
    next: 'Today, 7:00 PM',
    color: '#16a34a',
  },
  {
    id: 'naveen-chandra',
    name: 'Dr. Naveen Chandra',
    specialty: 'General Physician',
    hospitalName: 'Apollo Hospitals, Jubilee Hills',
    experience: '12 years',
    location: 'General Medicine',
    fee: 'Rs 600',
    next: 'Tomorrow, 12:30 PM',
    color: '#16a34a',
  },
  {
    id: 'divya-murthy',
    name: 'Dr. Divya Murthy',
    specialty: 'Pediatrician',
    hospitalName: 'Yashoda Hospitals, Secunderabad',
    experience: '10 years',
    location: 'Child Care Clinic',
    fee: 'Rs 750',
    next: 'Mon, 9:30 AM',
    color: '#0891b2',
  },
  {
    id: 'mahesh-goud',
    name: 'Dr. Mahesh Goud',
    specialty: 'ENT Specialist',
    hospitalName: 'KIMS Hospitals, Secunderabad',
    experience: '9 years',
    location: 'ENT Clinic',
    fee: 'Rs 700',
    next: 'Tue, 5:30 PM',
    color: '#4f46e5',
  },
  {
    id: 'swathi-iyer',
    name: 'Dr. Swathi Iyer',
    specialty: 'Neurologist',
    hospitalName: 'AIG Hospitals, Gachibowli',
    experience: '13 years',
    location: 'Neuro Care Unit',
    fee: 'Rs 1100',
    next: 'Wed, 10:00 AM',
    color: '#7c3aed',
  },
  {
    id: 'vikas-rao',
    name: 'Dr. Vikas Rao',
    specialty: 'Orthopedic',
    hospitalName: 'CARE Hospitals, Banjara Hills',
    experience: '15 years',
    location: 'Bone and Joint Center',
    fee: 'Rs 950',
    next: 'Today, 3:00 PM',
    color: '#b45309',
  },
  {
    id: 'rithika-sen',
    name: 'Dr. Rithika Sen',
    specialty: 'Gynecologist',
    hospitalName: 'Continental Hospitals, Gachibowli',
    experience: '11 years',
    location: 'Women Care Wing',
    fee: 'Rs 850',
    next: 'Tomorrow, 4:00 PM',
    color: '#be185d',
  },
  {
    id: 'manoj-kumar',
    name: 'Dr. Manoj Kumar',
    specialty: 'Cardiologist',
    hospitalName: 'Sunshine Hospitals, Secunderabad',
    experience: '16 years',
    location: 'Heart Care Wing',
    fee: 'Rs 1000',
    next: 'Mon, 6:00 PM',
    color: '#0b7db6',
  },
  {
    id: 'pooja-shah',
    name: 'Dr. Pooja Shah',
    specialty: 'General Physician',
    hospitalName: 'Sunshine Hospitals, Secunderabad',
    experience: '8 years',
    location: 'General Medicine',
    fee: 'Rs 550',
    next: 'Tomorrow, 9:00 AM',
    color: '#16a34a',
  },
  {
    id: 'keerthi-nair',
    name: 'Dr. Keerthi Nair',
    specialty: 'Dermatologist',
    hospitalName: 'Rainbow Children Hospital, Banjara Hills',
    experience: '8 years',
    location: 'Skin Care Clinic',
    fee: 'Rs 700',
    next: 'Tue, 1:30 PM',
    color: '#0f766e',
  },
  {
    id: 'sameer-hussain',
    name: 'Dr. Sameer Hussain',
    specialty: 'Neurologist',
    hospitalName: 'MediCover Hospitals, Hitec City',
    experience: '10 years',
    location: 'Neuro Care Unit',
    fee: 'Rs 950',
    next: 'Wed, 11:30 AM',
    color: '#7c3aed',
  },
  {
    id: 'anusha-devi',
    name: 'Dr. Anusha Devi',
    specialty: 'Gynecologist',
    hospitalName: 'Star Hospitals, Banjara Hills',
    experience: '12 years',
    location: 'Women Care Wing',
    fee: 'Rs 900',
    next: 'Today, 2:00 PM',
    color: '#be185d',
  },
]

const timeSlots = ['09:00 AM', '10:30 AM', '12:00 PM', '02:30 PM', '04:00 PM']
const defaultHospitals = [
  'Apollo Hospitals, Jubilee Hills',
  'Yashoda Hospitals, Secunderabad',
  'KIMS Hospitals, Secunderabad',
  'AIG Hospitals, Gachibowli',
  'CARE Hospitals, Banjara Hills',
  'Continental Hospitals, Gachibowli',
  'Sunshine Hospitals, Secunderabad',
  'Rainbow Children Hospital, Banjara Hills',
  'MediCover Hospitals, Hitec City',
  'Star Hospitals, Banjara Hills',
]
const doctors = loadStoredList('medibookDoctorsByHospital', defaultDoctors)
const hospitals = loadStoredList('medibookHospitals', defaultHospitals)
const specialties = ['All', ...new Set(doctors.map((doctor) => doctor.specialty))]

function loadStoredList(key, fallbackList) {
  try {
    const savedList = localStorage.getItem(key)

    if (savedList) {
      return JSON.parse(savedList)
    }

    localStorage.setItem(key, JSON.stringify(fallbackList))
    return fallbackList
  } catch {
    return fallbackList
  }
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

function initials(name) {
  return name
    .replace('Dr. ', '')
    .split(' ')
    .map((part) => part[0])
    .join('')
}

function Home({ session, onNavigate }) {
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0].id)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')
  const [selectedHospital, setSelectedHospital] = useState('All')
  const [appointments, setAppointments] = useState(loadAppointments)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const isPatientLoggedIn = session?.role === 'patient'

  const visibleDoctors = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    return doctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(normalizedSearch) ||
        doctor.specialty.toLowerCase().includes(normalizedSearch) ||
        doctor.hospitalName.toLowerCase().includes(normalizedSearch)
      const matchesSpecialty =
        selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty
      const matchesHospital =
        selectedHospital === 'All' || doctor.hospitalName === selectedHospital

      return matchesSearch && matchesSpecialty && matchesHospital
    })
  }, [searchTerm, selectedHospital, selectedSpecialty])

  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => doctor.id === selectedDoctorId) || doctors[0],
    [selectedDoctorId],
  )

  function handleDoctorSelect(doctorId) {
    setSelectedDoctorId(doctorId)
    setMessage('')
  }

  function findFirstDoctor(hospitalName, specialty) {
    return doctors.find((doctor) => {
      const matchesHospital =
        hospitalName === 'All' || doctor.hospitalName === hospitalName
      const matchesSpecialty = specialty === 'All' || doctor.specialty === specialty

      return matchesHospital && matchesSpecialty
    })
  }

  function handleHospitalChange(hospitalName) {
    setSelectedHospital(hospitalName)
    setMessage('')

    const firstDoctor = findFirstDoctor(hospitalName, selectedSpecialty)
    if (firstDoctor) {
      setSelectedDoctorId(firstDoctor.id)
    }
  }

  function handleSpecialtyChange(specialty) {
    setSelectedSpecialty(specialty)
    setMessage('')

    const firstDoctor = findFirstDoctor(selectedHospital, specialty)
    if (firstDoctor) {
      setSelectedDoctorId(firstDoctor.id)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!isPatientLoggedIn) {
      setError('Please login as a patient before booking an appointment.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const appointment = {
      id: crypto.randomUUID(),
      patientName: session.user.name,
      phone: formData.get('patientPhone').trim(),
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      hospitalName: selectedDoctor.hospitalName,
      date: formData.get('appointmentDate'),
      time: formData.get('appointmentTime'),
      reason: formData.get('visitReason'),
    }

    setAppointments((currentAppointments) => {
      const updatedAppointments = [appointment, ...currentAppointments]
      saveAppointments(updatedAppointments)
      return updatedAppointments
    })
    setMessage(`Appointment confirmed with ${selectedDoctor.name}.`)
    setError('')
    event.currentTarget.reset()
    event.currentTarget.appointmentDate.value = today()
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">MediBook Clinic</p>
          <h1>Doctor Appointment Booking System</h1>
          <p>
            Select a specialist, enter patient details, choose a date and time,
            and confirm an appointment.
          </p>
        </div>

        <div className="hero-card">
          <span>Available this week</span>
          <strong>38</strong>
          <p>appointments</p>
        </div>
      </section>

      <section className="stats" aria-label="Clinic statistics">
        <div>
          <strong>{doctors.length}</strong>
          <span>Specialists</span>
        </div>
        <div>
          <strong>4.8/5</strong>
          <span>Patient Rating</span>
        </div>
        <div>
          <strong>15 min</strong>
          <span>Average Booking</span>
        </div>
      </section>

      <section className="workspace">
        <section className="panel find-doctor-panel">
          <h2>Find Your Doctor</h2>

          <div className="doctor-controls">
            <input
              aria-label="Search doctor"
              type="search"
              placeholder="Search doctor, specialty, hospital..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <select
              aria-label="Filter by hospital"
              value={selectedHospital}
              onChange={(event) => handleHospitalChange(event.target.value)}
            >
              <option>All</option>
              {hospitals.map((hospital) => (
                <option key={hospital}>{hospital}</option>
              ))}
            </select>
            <select
              aria-label="Filter by specialty"
              value={selectedSpecialty}
              onChange={(event) => handleSpecialtyChange(event.target.value)}
            >
              {specialties.map((specialty) => (
                <option key={specialty}>{specialty}</option>
              ))}
            </select>
          </div>

          <div className="doctor-list">
            {visibleDoctors.map((doctor) => (
              <button
                className={`doctor-card ${doctor.id === selectedDoctorId ? 'selected' : ''}`}
                key={doctor.id}
                type="button"
                onClick={() => handleDoctorSelect(doctor.id)}
              >
                <div className="doctor-symbol" style={{ background: doctor.color }}>
                  {initials(doctor.name)}
                </div>
                <strong>{doctor.name}</strong>
                <span>{doctor.specialty}</span>
                <span>{doctor.hospitalName}</span>
                <span>{doctor.experience} Experience</span>
                <span>{doctor.next}</span>
                <span className="doctor-card-action">Book Appointment</span>
              </button>
            ))}
          </div>

          {visibleDoctors.length === 0 && (
            <div className="empty-state">
              <strong>No doctors found</strong>
              <span>Try another name or specialty.</span>
            </div>
          )}
        </section>

        <section className="panel">
          <div className="section-heading">
            <p className="eyebrow">Booking</p>
            <h2>Appointment Details</h2>
          </div>

          <div className="selected-doctor">
            <div className="avatar" style={{ background: selectedDoctor.color }}>
              {initials(selectedDoctor.name)}
            </div>
            <div>
              <strong>{selectedDoctor.name}</strong>
              <span>
                {selectedDoctor.specialty} - {selectedDoctor.hospitalName} -{' '}
                {selectedDoctor.fee}
              </span>
            </div>
          </div>

          {!isPatientLoggedIn ? (
            <div className="empty-state">
              <strong>Patient login required to book appointments.</strong>
              <span>
                Please{' '}
                <button
                  type="button"
                  className="link-button"
                  onClick={() => onNavigate('login')}
                >
                  login
                </button>{' '}
                or{' '}
                <button
                  type="button"
                  className="link-button"
                  onClick={() => onNavigate('signup')}
                >
                  sign up
                </button>{' '}
                to continue.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label>
                Patient Name
                <input
                  name="patientName"
                  type="text"
                  placeholder="Enter full name"
                  defaultValue={session.user.name}
                  readOnly
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  name="patientPhone"
                  type="tel"
                  inputMode="numeric"
                  maxLength="10"
                  pattern="[0-9]{10}"
                  placeholder="Enter mobile number"
                  title="Enter a 10 digit phone number"
                  onInput={(event) => {
                    event.currentTarget.value = event.currentTarget.value
                      .replace(/\D/g, '')
                      .slice(0, 10)
                  }}
                  required
                />
              </label>

              <div className="field-grid">
                <label>
                  Date
                  <input
                    name="appointmentDate"
                    type="date"
                    min={today()}
                    defaultValue={today()}
                    required
                  />
                </label>

                <label>
                  Time
                  <select name="appointmentTime" defaultValue={timeSlots[0]}>
                    {timeSlots.map((slot) => (
                      <option key={slot}>{slot}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                Reason for Visit
                <select name="visitReason" defaultValue="General consultation">
                  <option>General consultation</option>
                  <option>Follow-up visit</option>
                  <option>Report review</option>
                  <option>Emergency concern</option>
                </select>
              </label>

              <button type="submit">Confirm Appointment</button>
              {message && <p className="success">{message}</p>}
              {error && <p className="error">{error}</p>}
            </form>
          )}
        </section>
      </section>

      <section className="panel appointments">
        <div className="section-heading">
          <p className="eyebrow">Schedule</p>
          <h2>Upcoming Appointments</h2>
        </div>

        {appointments.length > 0 ? (
          <div className="appointment-list">
            {appointments.map((appointment) => (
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
            <strong>No appointments booked yet</strong>
            <span>Your confirmed appointments will appear here.</span>
          </div>
        )}
      </section>
    </main>
  )
}

export default Home
