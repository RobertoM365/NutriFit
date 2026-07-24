function IconGlobe() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
    </svg>
  )
}
function IconShare() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 11v9H4a1 1 0 01-1-1v-7a1 1 0 011-1h3zm0 0l4.4-8.8a1.5 1.5 0 012.1-.6c.7.4 1 1.2.8 2l-1 4.4h5a2 2 0 012 2.3l-1.4 7A2 2 0 0117 20H9a2 2 0 01-2-2v-7z" />
    </svg>
  )
}
function IconMail() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h3>PhysioCare Precision</h3>
            <p>Dedicated to providing high-end clinical excellence through specialized physical therapy and restorative movement programs.</p>
            <div className="social-icons">
              <a href="#" aria-label="Sitio web"><IconGlobe /></a>
              <a href="#" aria-label="Recomendar"><IconShare /></a>
              <a href="mailto:hello@physiocare.com" aria-label="Correo"><IconMail /></a>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <ul className="footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Insurance Partners</a></li>
              <li><a href="#">Sitemap</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p className="footer-address">123 Wellness Blvd<br />Clinical District, NY 10012</p>
            <p className="footer-address"><a href="mailto:hello@physiocare.com">hello@physiocare.com</a></p>
            <div className="insurance-list">
              <span>Aetna</span>
              <span>Cigna</span>
              <span>BlueCross</span>
              <span>UnitedHealth</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © 2024 PhysioCare Precision. Expert Clinical Care.
        </div>
      </div>
    </footer>
  )
}