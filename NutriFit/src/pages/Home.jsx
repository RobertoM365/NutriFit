import { Link } from 'react-router-dom'
import { testimonials } from '../data/testimonials.js'
import WhatsAppButton from '../components/WhatsAppButton.jsx'

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-photo">
          <img
            src="/media/landing_photo.png"
            alt="Fisioterapeuta atendiendo a un paciente en consulta"
            width="1376"
            height="768"
          />
          <div className="hero-photo-overlay"></div>
        </div>
        <div className="wrap">
          <div className="hero-content">
            <span className="eyebrow">Expert Physiotherapy Clinic</span>
            <h1>Restore Your Movement, Reclaim Your Life</h1>
            <p className="hero-sub">
              Experience precision-led physical therapy designed to accelerate recovery and
              enhance your daily performance through clinical expertise.
            </p>
            <div className="hero-cta">
              <Link to="/booking" className="btn btn-primary">Book Your Session</Link>
              <Link to="/services" className="btn btn-outline">Explore Services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CLINICAL EXCELLENCE */}
      <section className="excellence" id="about">
        <div className="wrap">
          <div className="excellence-grid">
            <div className="ex-media">
              <div className="ex-photo-tall"></div>
              <div className="stat-box dark">
                <span className="num">24/7</span>
                <span className="lbl">Support Access</span>
              </div>
              <div className="stat-box teal">
                <span className="num">15+</span>
                <span className="lbl">Years of Experience</span>
              </div>
              <div className="ex-photo-small"></div>
            </div>

            <div className="excellence-copy">
              <h2>Clinical Excellence in Every Session</h2>

              <div className="feature">
                <div className="icon-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2l3 6 6 1-4.5 4.5 1 6.5L12 17l-5.5 3 1-6.5L3 9l6-1z" />
                  </svg>
                </div>
                <div>
                  <h4>Certified Experts</h4>
                  <p>Our team consists of doctoral-level practitioners with specialized certifications in sports and orthopedic care.</p>
                </div>
              </div>

              <div className="feature">
                <div className="icon-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 12h8M12 8v8" />
                  </svg>
                </div>
                <div>
                  <h4>Modern Facilities</h4>
                  <p>We utilize the latest in rehabilitation technology, including diagnostic ultrasound and advanced movement analysis.</p>
                </div>
              </div>

              <div className="feature">
                <div className="icon-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-7-4.5-9.5-9C1 8 2.5 4 6 4c2 0 3.3 1.2 4 2.2C10.7 5.2 12 4 14 4c3.5 0 5 4 3.5 8-2.5 4.5-9.5 9-9.5 9z" />
                  </svg>
                </div>
                <div>
                  <h4>Personalized Approach</h4>
                  <p>No generic plans. Every patient receives a custom-tailored recovery roadmap based on their unique biomechanics.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PATIENT SUCCESS STORIES */}
      <section className="section" id="testimonials">
        <div className="wrap">
          <div className="section-head">
            <h2>Patient Success Stories</h2>
            <p>Real recoveries, told by the people who lived them.</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div className="testi-card" key={t.name}>
                <div className="testi-head">
                  <div className="avatar"></div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-role">{t.role}</div>
                  </div>
                </div>
                <div className="stars">★★★★★</div>
                <p className="testi-text">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIND CLINIC */}
      <section className="section" id="contact">
        <div className="wrap">
          <div className="clinic-card">
            <div className="clinic-info">
              <h2>Find Our Clinic</h2>

              <div className="clinic-row">
                <span className="ic">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z" /><circle cx="12" cy="11" r="2.2" />
                  </svg>
                </span>
                <div>
                  <strong>Precision Medical Plaza</strong>
                  <span>Suite 402, 128 Medical Row, San Francisco, CA</span>
                </div>
              </div>

              <div className="clinic-row">
                <span className="ic">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.34 1.79.65 2.65a2 2 0 01-.45 2.11L8.09 9.7a16 16 0 006 6l1.22-1.22a2 2 0 012.11-.45c.86.31 1.75.53 2.65.65A2 2 0 0122 16.92z" />
                  </svg>
                </span>
                <div><strong>+1 (555) 234-8900</strong></div>
              </div>

              <div className="clinic-row">
                <span className="ic">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" />
                  </svg>
                </span>
                <div>
                  <strong>Mon - Fri: 8:00 AM - 7:00 PM</strong>
                  <span>Sat: 9:00 AM - 2:00 PM</span>
                </div>
              </div>

              <WhatsAppButton />
            </div>

            <div className="clinic-map">
              <div className="phone-mock">
                <div className="phone-screen">
                  <div className="river"></div>
                  <div className="pin"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}