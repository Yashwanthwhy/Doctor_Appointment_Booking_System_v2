import { LitElement, css, html } from 'lit'

const doctors = [
  {
    id: 'ananya-rao',
    name: 'Dr. Ananya Rao',
    specialty: 'Cardiologist',
    experience: '12 years',
    rating: '4.9',
    location: 'Heart Care Wing',
    fee: 'Rs 900',
    next: 'Today, 4:30 PM',
    color: '#0f766e',
  },
  {
    id: 'vikram-shah',
    name: 'Dr. Vikram Shah',
    specialty: 'Dermatologist',
    experience: '9 years',
    rating: '4.8',
    location: 'Skin & Laser Clinic',
    fee: 'Rs 650',
    next: 'Tomorrow, 10:00 AM',
    color: '#b45309',
  },
  {
    id: 'meera-iyer',
    name: 'Dr. Meera Iyer',
    specialty: 'Pediatrician',
    experience: '15 years',
    rating: '5.0',
    location: 'Child Wellness Center',
    fee: 'Rs 700',
    next: 'Mon, 11:30 AM',
    color: '#7c3aed',
  },
  {
    id: 'arjun-menon',
    name: 'Dr. Arjun Menon',
    specialty: 'Orthopedic Surgeon',
    experience: '11 years',
    rating: '4.7',
    location: 'Bone & Joint Unit',
    fee: 'Rs 850',
    next: 'Tue, 2:00 PM',
    color: '#2563eb',
  },
]

const timeSlots = ['09:00 AM', '10:30 AM', '12:00 PM', '02:30 PM', '04:00 PM']

export class MyElement extends LitElement {
  static get properties() {
    return {
      selectedDoctorId: { type: String },
      appointments: { type: Array },
      patientName: { state: true },
      patientPhone: { state: true },
      selectedDate: { state: true },
      selectedTime: { state: true },
      visitReason: { state: true },
      message: { state: true },
    }
  }

  constructor() {
    super()
    this.selectedDoctorId = doctors[0].id
    this.appointments = []
    this.patientName = ''
    this.patientPhone = ''
    this.selectedDate = this._today()
    this.selectedTime = timeSlots[0]
    this.visitReason = 'General consultation'
    this.message = ''
  }

  get selectedDoctor() {
    return doctors.find((doctor) => doctor.id === this.selectedDoctorId) ?? doctors[0]
  }

  render() {
    return html`
      <main class="app-shell">
        <section class="hero">
          <div>
            <p class="eyebrow">MediBook Clinic</p>
            <h1>Book doctor appointments without the waiting-room chaos.</h1>
            <p class="hero-copy">
              Choose a specialist, pick a time, and keep every visit organized
              in one clean dashboard.
            </p>
          </div>
          <div class="hero-panel" aria-label="Clinic summary">
            <span>24/7 helpdesk</span>
            <strong>38</strong>
            <p>appointments available this week</p>
          </div>
        </section>

        <section class="stats" aria-label="Clinic statistics">
          <div>
            <strong>18</strong>
            <span>Specialists</span>
          </div>
          <div>
            <strong>4.8/5</strong>
            <span>Patient rating</span>
          </div>
          <div>
            <strong>15 min</strong>
            <span>Average booking time</span>
          </div>
        </section>

        <section class="workspace">
          <div class="doctor-panel">
            <div class="section-heading">
              <p class="eyebrow">Available Doctors</p>
              <h2>Choose your specialist</h2>
            </div>
            <div class="doctor-list">
              ${doctors.map((doctor) => this._renderDoctorCard(doctor))}
            </div>
          </div>

          <form class="booking-panel" @submit=${this._bookAppointment}>
            <div class="section-heading">
              <p class="eyebrow">Appointment Details</p>
              <h2>Book with ${this.selectedDoctor.name}</h2>
            </div>

            <div class="selected-doctor">
              <div
                class="avatar"
                style="--doctor-color: ${this.selectedDoctor.color}"
                aria-hidden="true"
              >
                ${this._initials(this.selectedDoctor.name)}
              </div>
              <div>
                <strong>${this.selectedDoctor.specialty}</strong>
                <span>${this.selectedDoctor.location} · ${this.selectedDoctor.fee}</span>
              </div>
            </div>

            <label>
              Patient name
              <input
                required
                type="text"
                autocomplete="name"
                .value=${this.patientName}
                @input=${(event) => (this.patientName = event.target.value)}
                placeholder="Enter full name"
              />
            </label>

            <label>
              Phone number
              <input
                required
                type="tel"
                autocomplete="tel"
                .value=${this.patientPhone}
                @input=${(event) => (this.patientPhone = event.target.value)}
                placeholder="Enter mobile number"
              />
            </label>

            <div class="field-grid">
              <label>
                Date
                <input
                  required
                  type="date"
                  min=${this._today()}
                  .value=${this.selectedDate}
                  @input=${(event) => (this.selectedDate = event.target.value)}
                />
              </label>

              <label>
                Time
                <select
                  .value=${this.selectedTime}
                  @change=${(event) => (this.selectedTime = event.target.value)}
                >
                  ${timeSlots.map((slot) => html`<option value=${slot}>${slot}</option>`)}
                </select>
              </label>
            </div>

            <label>
              Reason for visit
              <select
                .value=${this.visitReason}
                @change=${(event) => (this.visitReason = event.target.value)}
              >
                <option>General consultation</option>
                <option>Follow-up visit</option>
                <option>Report review</option>
                <option>Emergency concern</option>
              </select>
            </label>

            <button type="submit">Confirm Appointment</button>
            ${this.message ? html`<p class="success">${this.message}</p>` : ''}
          </form>
        </section>

        <section class="appointments">
          <div class="section-heading">
            <p class="eyebrow">Schedule</p>
            <h2>Upcoming appointments</h2>
          </div>
          ${this.appointments.length
            ? html`
                <div class="appointment-list">
                  ${this.appointments.map((appointment) =>
                    this._renderAppointment(appointment),
                  )}
                </div>
              `
            : html`
                <div class="empty-state">
                  <strong>No appointments booked yet</strong>
                  <span>Your confirmed appointments will appear here.</span>
                </div>
              `}
        </section>
      </main>
    `
  }

  _renderDoctorCard(doctor) {
    const isSelected = doctor.id === this.selectedDoctorId

    return html`
      <button
        type="button"
        class="doctor-card ${isSelected ? 'selected' : ''}"
        @click=${() => this._selectDoctor(doctor.id)}
        aria-pressed=${isSelected}
      >
        <div class="card-top">
          <div class="avatar" style="--doctor-color: ${doctor.color}" aria-hidden="true">
            ${this._initials(doctor.name)}
          </div>
          <span class="rating">★ ${doctor.rating}</span>
        </div>
        <strong>${doctor.name}</strong>
        <span>${doctor.specialty}</span>
        <dl>
          <div>
            <dt>Experience</dt>
            <dd>${doctor.experience}</dd>
          </div>
          <div>
            <dt>Next slot</dt>
            <dd>${doctor.next}</dd>
          </div>
        </dl>
      </button>
    `
  }

  _renderAppointment(appointment) {
    return html`
      <article class="appointment-card">
        <div>
          <strong>${appointment.patientName}</strong>
          <span>${appointment.reason}</span>
        </div>
        <div>
          <strong>${appointment.doctorName}</strong>
          <span>${appointment.specialty}</span>
        </div>
        <time>${this._formatDate(appointment.date)} · ${appointment.time}</time>
      </article>
    `
  }

  _selectDoctor(doctorId) {
    this.selectedDoctorId = doctorId
    this.message = ''
  }

  _bookAppointment(event) {
    event.preventDefault()

    const appointment = {
      id: crypto.randomUUID(),
      patientName: this.patientName.trim(),
      phone: this.patientPhone.trim(),
      doctorName: this.selectedDoctor.name,
      specialty: this.selectedDoctor.specialty,
      date: this.selectedDate,
      time: this.selectedTime,
      reason: this.visitReason,
    }

    this.appointments = [appointment, ...this.appointments]
    this.patientName = ''
    this.patientPhone = ''
    this.visitReason = 'General consultation'
    this.message = `Appointment confirmed with ${this.selectedDoctor.name}.`
  }

  _initials(name) {
    return name
      .replace('Dr. ', '')
      .split(' ')
      .map((part) => part[0])
      .join('')
  }

  _today() {
    return new Date().toISOString().slice(0, 10)
  }

  _formatDate(date) {
    return new Intl.DateTimeFormat('en', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(`${date}T00:00:00`))
  }

  static get styles() {
    return css`
      :host {
        --page: #f7faf9;
        --panel: #ffffff;
        --panel-soft: #eef8f5;
        --text: #1f2937;
        --muted: #64748b;
        --line: #dce7e3;
        --primary: #0f766e;
        --primary-dark: #115e59;
        --accent: #b45309;
        --shadow: 0 18px 50px rgba(15, 23, 42, 0.1);

        display: block;
        min-height: 100svh;
        color: var(--text);
        font-family:
          Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
          'Segoe UI', sans-serif;
        background:
          radial-gradient(circle at top left, rgba(20, 184, 166, 0.18), transparent 34rem),
          linear-gradient(135deg, #f7faf9 0%, #eef5ff 48%, #fff7ed 100%);
      }

      * {
        box-sizing: border-box;
      }

      .app-shell {
        width: min(1180px, calc(100% - 32px));
        margin: 0 auto;
        padding: 32px 0;
      }

      .hero {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 280px;
        gap: 28px;
        align-items: stretch;
        min-height: 320px;
        padding: 42px;
        border: 1px solid rgba(15, 118, 110, 0.16);
        border-radius: 8px;
        background: linear-gradient(135deg, #0f766e, #0b7db6);
        color: #ffffff;
        box-shadow: var(--shadow);
      }

      .eyebrow {
        margin: 0 0 10px;
        color: var(--primary);
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0;
        text-transform: uppercase;
      }

      .hero .eyebrow {
        color: #99f6e4;
      }

      h1,
      h2,
      p {
        margin: 0;
      }

      h1 {
        max-width: 760px;
        font-size: clamp(40px, 8vw, 72px);
        line-height: 0.96;
        letter-spacing: 0;
      }

      .hero-copy {
        max-width: 620px;
        margin-top: 22px;
        color: #d9fffa;
        font-size: 19px;
      }

      .hero-panel {
        align-self: end;
        padding: 24px;
        border: 1px solid rgba(255, 255, 255, 0.26);
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(12px);
      }

      .hero-panel span,
      .hero-panel p {
        color: #d9fffa;
      }

      .hero-panel strong {
        display: block;
        margin: 10px 0;
        font-size: 58px;
        line-height: 1;
      }

      .stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 14px;
        margin: 18px 0;
      }

      .stats div,
      .booking-panel,
      .doctor-panel,
      .appointments {
        border: 1px solid var(--line);
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.88);
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
      }

      .stats div {
        padding: 18px 20px;
      }

      .stats strong {
        display: block;
        font-size: 28px;
      }

      .stats span,
      .doctor-card span,
      .selected-doctor span,
      .appointment-card span,
      .empty-state span {
        color: var(--muted);
      }

      .workspace {
        display: grid;
        grid-template-columns: minmax(0, 1.1fr) minmax(360px, 0.9fr);
        gap: 18px;
        align-items: start;
      }

      .doctor-panel,
      .booking-panel,
      .appointments {
        padding: 24px;
      }

      .section-heading {
        margin-bottom: 18px;
      }

      h2 {
        font-size: 28px;
        line-height: 1.12;
        letter-spacing: 0;
      }

      .doctor-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
      }

      .doctor-card {
        display: grid;
        gap: 12px;
        width: 100%;
        min-height: 212px;
        padding: 18px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: #ffffff;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
        transition:
          border-color 160ms ease,
          box-shadow 160ms ease,
          transform 160ms ease;
      }

      .doctor-card:hover,
      .doctor-card.selected {
        border-color: rgba(15, 118, 110, 0.48);
        box-shadow: 0 12px 26px rgba(15, 118, 110, 0.12);
        transform: translateY(-2px);
      }

      .doctor-card:focus-visible,
      input:focus-visible,
      select:focus-visible,
      button:focus-visible {
        outline: 3px solid rgba(20, 184, 166, 0.36);
        outline-offset: 2px;
      }

      .card-top,
      .selected-doctor,
      .appointment-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
      }

      .avatar {
        display: grid;
        place-items: center;
        width: 48px;
        height: 48px;
        border-radius: 8px;
        background: var(--doctor-color);
        color: #ffffff;
        font-weight: 800;
      }

      .rating {
        padding: 5px 9px;
        border-radius: 999px;
        background: #fff7ed;
        color: var(--accent);
        font-size: 14px;
        font-weight: 800;
      }

      dl {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin: 0;
      }

      dt {
        color: var(--muted);
        font-size: 12px;
      }

      dd {
        margin: 2px 0 0;
        font-weight: 800;
      }

      .booking-panel {
        position: sticky;
        top: 16px;
        display: grid;
        gap: 16px;
      }

      .selected-doctor {
        justify-content: flex-start;
        padding: 14px;
        border-radius: 8px;
        background: var(--panel-soft);
      }

      .selected-doctor div:last-child {
        display: grid;
        gap: 3px;
      }

      label {
        display: grid;
        gap: 7px;
        color: #334155;
        font-size: 14px;
        font-weight: 800;
      }

      input,
      select {
        width: 100%;
        min-height: 46px;
        padding: 0 12px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: #ffffff;
        color: var(--text);
        font: inherit;
      }

      .field-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      button[type='submit'] {
        min-height: 50px;
        border: 0;
        border-radius: 8px;
        background: var(--primary);
        color: #ffffff;
        font: inherit;
        font-weight: 900;
        cursor: pointer;
      }

      button[type='submit']:hover {
        background: var(--primary-dark);
      }

      .success {
        padding: 12px;
        border-radius: 8px;
        background: #dcfce7;
        color: #166534;
        font-weight: 800;
      }

      .appointments {
        margin-top: 18px;
      }

      .appointment-list {
        display: grid;
        gap: 10px;
      }

      .appointment-card {
        padding: 16px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: #ffffff;
      }

      .appointment-card div {
        display: grid;
        gap: 4px;
      }

      time {
        color: var(--primary-dark);
        font-weight: 900;
        white-space: nowrap;
      }

      .empty-state {
        display: grid;
        gap: 6px;
        padding: 24px;
        border: 1px dashed #a7c5bd;
        border-radius: 8px;
        background: #f8fffc;
      }

      @media (max-width: 900px) {
        .hero,
        .workspace {
          grid-template-columns: 1fr;
        }

        .booking-panel {
          position: static;
        }

        .hero {
          padding: 30px;
        }
      }

      @media (max-width: 680px) {
        .app-shell {
          width: min(100% - 20px, 1180px);
          padding: 10px 0;
        }

        .hero {
          min-height: auto;
          padding: 24px;
        }

        h1 {
          font-size: 40px;
        }

        .stats,
        .doctor-list,
        .field-grid {
          grid-template-columns: 1fr;
        }

        .doctor-panel,
        .booking-panel,
        .appointments {
          padding: 18px;
        }

        .appointment-card {
          align-items: flex-start;
          flex-direction: column;
        }
      }
    `
  }
}

window.customElements.define('my-element', MyElement)
