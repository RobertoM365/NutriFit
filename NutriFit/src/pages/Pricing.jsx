import { Link } from 'react-router-dom'
import { pricingPlans, faqItems } from '../data/pricing.js'
import FaqAccordion from '../components/FaqAccordion.jsx'

export default function Pricing() {
  return (
    <>
      {/* PRICING HEADER */}
      <section className="pricing-header">
        <div className="wrap">
          <h1>Transparent Pricing for Premium Care</h1>
          <p>
            Focused on your recovery with clear, upfront costs and comprehensive insurance
            coordination. No hidden fees, just expert clinical care.
          </p>
        </div>
      </section>

      {/* PRICING PLANS */}
      <section className="section pricing-section">
        <div className="wrap">
          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <div
                className={`price-card${plan.featured ? ' price-featured' : ''}`}
                key={plan.title}
              >
                {plan.badge && <span className="popular-badge">{plan.badge}</span>}
                <span className={`price-tag${plan.featured ? ' price-tag-light' : ''}`}>
                  {plan.tag}
                </span>
                <h3>{plan.title}</h3>
                <div className="price-amount">
                  {plan.price}<span>{plan.unit}</span>
                </div>
                <ul className="price-features">
                  {plan.features.map((f) => (
                    <li key={f}><span className="check">✓</span> {f}</li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={`btn price-btn${plan.featured ? ' price-btn-solid' : ' btn-outline'}`}
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <div className="wrap">
          <div className="faq-layout">
            <div className="faq-intro">
              <h2>Billing &amp; Insurance FAQ</h2>
              <p>Find answers to common questions about our payment processes and insurance coordination.</p>
              <div className="faq-help-box">
                <h4>Need Help?</h4>
                <p>Our dedicated billing specialists are available Mon-Fri, 9am-5pm.</p>
                <a href="tel:+15550123456" className="faq-phone">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.34 1.79.65 2.65a2 2 0 01-.45 2.11L8.09 9.7a16 16 0 006 6l1.22-1.22a2 2 0 012.11-.45c.86.31 1.75.53 2.65.65A2 2 0 0122 16.92z" />
                  </svg>
                  (555) 012-3456
                </a>
              </div>
            </div>

            <FaqAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="wrap">
          <div className="cta-banner">
            <h2>Ready to start your recovery?</h2>
            <p>Book your initial assessment today and let our experts design a treatment plan that fits your life and budget.</p>
            <div className="cta-actions">
              <Link to="/booking" className="btn btn-cta-solid">Book Your Appointment</Link>
              <Link to="/#services" className="btn btn-cta-outline">View All Services</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}