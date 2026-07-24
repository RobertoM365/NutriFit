import { Link } from 'react-router-dom'
import { featuredServices, compactServices } from '../data/services.js'

export default function Services() {
  return (
    <>
      {/* SERVICES HEADER */}
      <section className="services-header">
        <div className="wrap">
          <h1>Expert Care Tailored to Your Recovery</h1>
          <p>
            Explore our range of clinical therapies designed for precision recovery, performance
            enhancement, and long-term wellness. Our expert practitioners combine medical science
            with human-centric care.
          </p>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="section services-section">
        <div className="wrap">
          {featuredServices.map((service) => (
            <div
              className={`service-feature-row${service.layout === 'photo-right' ? ' reverse' : ''}`}
              key={service.title}
            >
              <div className="service-photo-block">
                <img src={service.image} alt={service.imageAlt} />
              </div>
              <div className="service-feature-content">
                <span className="service-tag">{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-meta-row">
                  <div className="service-meta-item">
                    <span className="meta-label">Duration</span>
                    <span className="meta-value">{service.duration}</span>
                  </div>
                  <div className="service-meta-item">
                    <span className="meta-label">Price Range</span>
                    <span className="meta-value">{service.price}</span>
                  </div>
                </div>
                <Link to="/booking" className="btn btn-primary">
                  Book This Service →
                </Link>
              </div>
            </div>
          ))}

          {/* COMPACT SERVICES */}
          <div className="services-grid-compact">
            {compactServices.map((service) => (
              <div className="service-card-compact" key={service.title}>
                <div className="service-photo-block">
                  <img src={service.image} alt={service.imageAlt} />
                </div>
                <div className="service-feature-content">
                  <span className="service-tag">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}