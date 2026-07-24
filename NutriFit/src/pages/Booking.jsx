import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  bookingServices,
  bookingTherapists,
  timeSlots,
  unavailableSlots,
  clinicSurcharge,
  clinicInfo,
  prepChecklist,
} from '../data/bookingData.js'

const STEPS = [
  { id: 1, label: 'Service' },
  { id: 2, label: 'Therapist' },
  { id: 3, label: 'Time' },
  { id: 4, label: 'Info' },
  { id: 5, label: 'Payment' },
]

// Patrón fijo para simular un código QR (solo visual, datos estáticos)
const QR_PATTERN = [
  1, 1, 1, 0, 1, 0, 1, 1, 1,
  1, 0, 1, 1, 0, 1, 1, 0, 1,
  1, 0, 1, 0, 1, 0, 1, 0, 1,
  0, 0, 0, 1, 1, 0, 0, 0, 0,
  1, 1, 0, 0, 1, 1, 0, 1, 1,
  0, 0, 1, 1, 0, 1, 1, 0, 0,
  1, 0, 1, 0, 1, 0, 1, 0, 1,
  1, 0, 1, 1, 0, 1, 1, 0, 1,
  1, 1, 1, 0, 1, 0, 1, 1, 1,
]

function buildWeekDays(weekOffset) {
  const today = new Date()
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + weekOffset * 7 + i)
    return d
  })
}

function formatLongDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function Booking() {
  const [step, setStep] = useState(1)
  const [confirmed, setConfirmed] = useState(false)

  const [serviceId, setServiceId] = useState('sports-recovery')
  const [therapistId, setTherapistId] = useState('marcus-chen')
  const [weekOffset, setWeekOffset] = useState(0)
  const [selectedDay, setSelectedDay] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [info, setInfo] = useState({ name: '', email: '', phone: '', notes: '' })
  const [payment, setPayment] = useState({
    cardholder: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    saveCard: false,
  })

  const days = useMemo(() => buildWeekDays(weekOffset), [weekOffset])

  const service = bookingServices.find((s) => s.id === serviceId)
  const therapist = bookingTherapists.find((t) => t.id === therapistId)
  const totalFee = service ? service.price + clinicSurcharge : 0

  const canContinue = {
    1: !!serviceId,
    2: !!therapistId,
    3: !!selectedDay && !!selectedTime,
    4: info.name.trim() && info.email.trim() && info.phone.trim(),
    5: payment.cardholder.trim() && payment.cardNumber.trim() && payment.expiry.trim() && payment.cvc.trim(),
  }[step]

  const goNext = () => {
    if (step === 5) {
      setConfirmed(true)
      return
    }
    setStep((s) => Math.min(s + 1, 5))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const goBack = () => {
    setStep((s) => Math.max(s - 1, 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const downloadIcs = () => {
    const startDate = selectedDay || new Date()
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:${service?.title || 'Sesión'} - PhysioCare Precision`,
      `DESCRIPTION:Cita con ${therapist?.name || 'especialista'}`,
      `LOCATION:${clinicInfo.name}, ${clinicInfo.address}`,
      `DTSTART:${startDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\n')
    const blob = new Blob([ics], { type: 'text/calendar' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'cita-physiocare.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  if (confirmed) {
    return (
      <section className="section booking-section">
        <div className="wrap wrap-narrow">
          <div className="confirmation-card">
            <div className="confirmation-banner">
              <div className="confirmation-check">✓</div>
              <h1>Appointment Confirmed!</h1>
              <p>Your healing journey with {therapist?.name || 'our team'} begins soon.</p>
            </div>

            <div className="confirmation-body">
              <div className="confirmation-col">
                <h4>Your Receipt &amp; QR</h4>
                <p className="confirmation-hint">
                  Please show this QR code at the reception desk when you arrive at the clinic.
                </p>
                <div className="qr-box">
                  {QR_PATTERN.map((cell, i) => (
                    <span key={i} className={cell ? 'qr-cell filled' : 'qr-cell'}></span>
                  ))}
                </div>
                <div className="confirmation-ref">REF: PC-{Math.floor(10000 + Math.random() * 89999)}</div>
                <button className="btn btn-primary" onClick={downloadIcs}>
                  Add to Calendar
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => alert('Descargando recibo (demo)')}
                >
                  Download Receipt (PDF)
                </button>
              </div>

              <div className="confirmation-col">
                <div className="confirmation-box">
                  <h4>How to prepare</h4>
                  <ul className="prep-list">
                    {prepChecklist.map((item) => (
                      <li key={item}>
                        <span className="check">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="confirmation-box location-box">
                  <h4>Location</h4>
                  <p>
                    {clinicInfo.name}
                    <br />
                    {clinicInfo.address}
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(clinicInfo.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="link-arrow"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            <div className="confirmation-footer">
              <Link to="/" className="link-arrow">← Back to Home</Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section booking-section">
      <div className="wrap wrap-narrow">
        {/* STEPPER */}
        <div className="booking-stepper">
          {STEPS.map((s, i) => (
            <div className="stepper-item" key={s.id}>
              <div className="stepper-node-wrap">
                <div
                  className={
                    'stepper-circle' +
                    (step === s.id ? ' active' : '') +
                    (step > s.id ? ' completed' : '')
                  }
                >
                  {step > s.id ? '✓' : s.id}
                </div>
                <span className={'stepper-label' + (step >= s.id ? ' active' : '')}>{s.label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={'stepper-line' + (step > s.id ? ' filled' : '')}></div>
              )}
            </div>
          ))}
        </div>

        {/* STEP 1: SERVICE */}
        {step === 1 && (
          <>
            <div className="section-head">
              <h2>Select Therapy Service</h2>
              <p>Choose the treatment that best fits your clinical needs. Our specialists are ready to help you restore your mobility.</p>
            </div>
            <div className="service-select-grid">
              {bookingServices.map((s) => {
                const selected = s.id === serviceId
                return (
                  <div className={'service-select-card' + (selected ? ' selected' : '')} key={s.id}>
                    <div className={`service-select-photo ${s.photoClass}`}></div>
                    <div className="service-select-body">
                      <div className="service-select-top">
                        <h3>{s.title}</h3>
                        <span className="duration-pill">{s.duration}</span>
                      </div>
                      <p>{s.description}</p>
                      <div className="service-select-bottom">
                        <span className="service-price">${s.price}</span>
                        <button
                          className={'btn' + (selected ? ' btn-primary' : ' btn-outline')}
                          onClick={() => setServiceId(s.id)}
                        >
                          {selected ? 'Selected ✓' : 'Select →'}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {/* STEP 2: THERAPIST */}
        {step === 2 && (
          <>
            <div className="section-head">
              <h2>Choose Your Specialist</h2>
              <p>Our team of licensed physical therapists are experts in their clinical fields.</p>
            </div>
            <div className="therapist-list">
              {bookingTherapists.map((t) => {
                const selected = t.id === therapistId
                return (
                  <button
                    key={t.id}
                    className={'therapist-card' + (selected ? ' selected' : '')}
                    onClick={() => setTherapistId(t.id)}
                  >
                    <div className={`therapist-avatar ${t.photoClass || ''}`}>
                      {!t.photoClass && (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="9" cy="8" r="3" /><path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6" />
                          <circle cx="18" cy="9" r="2.4" /><path d="M14.5 14.2c2.4.4 4.5 2.1 4.5 4.8" />
                        </svg>
                      )}
                    </div>
                    <div className="therapist-info">
                      <div className="therapist-name-row">
                        <strong>{t.name}</strong>
                        {t.badge && <span className="team-badge">{t.badge}</span>}
                      </div>
                      {t.rating ? (
                        <span className="therapist-meta">
                          ★ {t.rating.toFixed(1)} ({t.reviews}+ reviews) · {t.specialty}
                        </span>
                      ) : (
                        <span className="therapist-meta">{t.description}</span>
                      )}
                    </div>
                    <span className={'radio-dot' + (selected ? ' selected' : '')}></span>
                  </button>
                )
              })}
            </div>
          </>
        )}

        {/* STEP 3: TIME */}
        {step === 3 && (
          <div className="booking-layout">
            <div className="booking-main-card">
              <h3>Step 3: Choose Date &amp; Time</h3>
              <div className="calendar-nav">
                <button onClick={() => setWeekOffset((w) => Math.max(w - 1, 0))} aria-label="Semana anterior">←</button>
                <span>{days[0].toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                <button onClick={() => setWeekOffset((w) => w + 1)} aria-label="Semana siguiente">→</button>
              </div>
              <div className="calendar-week">
                {days.map((d) => {
                  const isSelected = selectedDay && d.toDateString() === selectedDay.toDateString()
                  return (
                    <button
                      key={d.toISOString()}
                      className={'calendar-day' + (isSelected ? ' selected' : '')}
                      onClick={() => setSelectedDay(d)}
                    >
                      <span className="cal-dow">{d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}</span>
                      <span className="cal-date">{d.getDate()}</span>
                    </button>
                  )
                })}
              </div>

              {Object.entries(timeSlots).map(([period, slots]) => (
                <div className="time-slot-group" key={period}>
                  <span className="time-slot-label">
                    {period === 'morning' ? '☀ Morning' : period === 'afternoon' ? '☀ Afternoon' : '☾ Evening'}
                  </span>
                  <div className="time-slot-grid">
                    {slots.map((slot) => {
                      const disabled = unavailableSlots.includes(slot)
                      const selected = selectedTime === slot
                      return (
                        <button
                          key={slot}
                          disabled={disabled}
                          className={'time-slot' + (selected ? ' selected' : '') + (disabled ? ' disabled' : '')}
                          onClick={() => setSelectedTime(slot)}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <BookingSummary service={service} therapist={therapist} day={selectedDay} time={selectedTime} totalFee={service?.price} showFeeOnly />
          </div>
        )}

        {/* STEP 4: INFO */}
        {step === 4 && (
          <div className="booking-layout">
            <div className="booking-main-card">
              <h3>Step 4: Your Information</h3>
              <div className="booking-form">
                <label>
                  Full Name
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={info.name}
                    onChange={(e) => setInfo({ ...info, name: e.target.value })}
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    placeholder="john@email.com"
                    value={info.email}
                    onChange={(e) => setInfo({ ...info, email: e.target.value })}
                  />
                </label>
                <label>
                  Phone
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={info.phone}
                    onChange={(e) => setInfo({ ...info, phone: e.target.value })}
                  />
                </label>
                <label>
                  Notes for your therapist (optional)
                  <textarea
                    rows={4}
                    placeholder="Tell us anything relevant about your condition..."
                    value={info.notes}
                    onChange={(e) => setInfo({ ...info, notes: e.target.value })}
                  />
                </label>
              </div>
            </div>

            <BookingSummary service={service} therapist={therapist} day={selectedDay} time={selectedTime} totalFee={service?.price} showFeeOnly />
          </div>
        )}

        {/* STEP 5: PAYMENT */}
        {step === 5 && (
          <div className="booking-layout">
            <div className="booking-main-card">
              <h3>Secure Payment</h3>
              <div className="wallet-buttons">
                <button className="wallet-btn apple-pay">🍎 Pay with Apple Pay</button>
                <button className="wallet-btn google-pay">G Pay with Google Pay</button>
              </div>
              <div className="divider-text">Or pay with card</div>
              <div className="booking-form">
                <label>
                  Cardholder Name
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={payment.cardholder}
                    onChange={(e) => setPayment({ ...payment, cardholder: e.target.value })}
                  />
                </label>
                <label>
                  Card Number
                  <input
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    value={payment.cardNumber}
                    onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                  />
                </label>
                <div className="form-row-2">
                  <label>
                    Expiry Date
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={payment.expiry}
                      onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                    />
                  </label>
                  <label>
                    CVC
                    <input
                      type="text"
                      placeholder="***"
                      value={payment.cvc}
                      onChange={(e) => setPayment({ ...payment, cvc: e.target.value })}
                    />
                  </label>
                </div>
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={payment.saveCard}
                    onChange={(e) => setPayment({ ...payment, saveCard: e.target.checked })}
                  />
                  Save this card for future clinical sessions
                </label>
              </div>
            </div>

            <BookingSummary service={service} therapist={therapist} day={selectedDay} time={selectedTime} totalFee={totalFee} showBreakdown />
          </div>
        )}

        {/* NAV BUTTONS */}
        <div className="booking-nav">
          {step > 1 ? (
            <button className="link-arrow booking-back" onClick={goBack}>← Back</button>
          ) : <span />}
          <button className="btn btn-primary" disabled={!canContinue} onClick={goNext}>
            {step === 5 ? `Confirm and Pay $${totalFee}` : `Continue →`}
          </button>
        </div>
      </div>
    </section>
  )
}

function BookingSummary({ service, therapist, day, time, totalFee, showFeeOnly, showBreakdown }) {
  return (
    <div className="booking-summary-card">
      <h4>Booking Summary</h4>
      {therapist && therapist.id !== 'no-preference' ? (
        <div className="summary-therapist">
          <div className={`summary-avatar ${therapist.photoClass || ''}`}></div>
          <div>
            <span className="summary-therapist-tag">THERAPIST</span>
            <strong>{therapist.name}</strong>
          </div>
        </div>
      ) : (
        <div className="summary-therapist">
          <div className="summary-avatar"></div>
          <div>
            <span className="summary-therapist-tag">THERAPIST</span>
            <strong>First available specialist</strong>
          </div>
        </div>
      )}

      <div className="summary-detail-box">
        {service && (
          <div className="summary-row">
            <span>📋 {service.title}</span>
          </div>
        )}
        {day && (
          <div className="summary-row">
            <span>📅 {formatLongDate(day)}</span>
          </div>
        )}
        {time && (
          <div className="summary-row">
            <span>⏱ {time}{service ? ` (${service.duration})` : ''}</span>
          </div>
        )}
      </div>

      {showBreakdown ? (
        <div className="summary-fees">
          <div className="fee-row"><span>Session Fee</span><span>${service?.price}.00</span></div>
          <div className="fee-row"><span>Clinical Surcharge</span><span>$10.00</span></div>
          <div className="fee-row total"><span>Total Amount</span><span>${totalFee}.00</span></div>
        </div>
      ) : (
        <div className="summary-total">
          <span>Total Fee</span>
          <strong>${totalFee || 0}.00</strong>
        </div>
      )}
    </div>
  )
}
