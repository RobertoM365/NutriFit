import { Link } from 'react-router-dom'
import { team } from '../data/team.js'

export default function Team() {
  return (
    <>
      {/* TEAM HEADER */}
      <section className="team-header">
        <div className="wrap">
          <h1>Meet Our Expert Clinicians</h1>
          <p>
            Our multi-disciplinary team combines decades of clinical experience with
            cutting-edge rehabilitative technology to guide your recovery journey with
            precision and care.
          </p>
        </div>
      </section>

      {/* TEAM GRID */}
      <section className="section team-section">
        <div className="wrap">
          <div className="team-grid">
            {team.map((member) => (
              <div className="team-card" key={member.name}>
                <div className={`team-photo ${member.photoClass}`}></div>
                <div className="team-body">
                  <h3>{member.name}</h3>
                  <span className="team-badge">{member.badge}</span>
                  <div className="team-meta">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 15a5 5 0 100-10 5 5 0 000 10z" /><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5" />
                    </svg>
                    <span>{member.experience}</span>
                  </div>
                  <div className="team-meta">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
                    </svg>
                    <span>{member.languages}</span>
                  </div>
                  <Link to="/#contact" className="link-arrow">View Availability →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
