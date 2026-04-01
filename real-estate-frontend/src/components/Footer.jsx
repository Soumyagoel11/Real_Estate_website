import { Link } from 'react-router-dom'
import { FaHome, FaEnvelope, FaPhone, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <Link to="/" className="footer-brand">
            <FaHome />
            <span>EstateHub</span>
          </Link>
          <p className="footer-description">
            Your trusted platform for finding the perfect property. We connect buyers with their dream homes.
          </p>
          <div className="social-links">
            <a href="#" className="social-link"><FaFacebook /></a>
            <a href="#" className="social-link"><FaTwitter /></a>
            <a href="#" className="social-link"><FaInstagram /></a>
            <a href="#" className="social-link"><FaLinkedin /></a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/properties">Browse Properties</Link></li>
            <li><Link to="/map-explorer">Map Explorer</Link></li>
            <li><Link to="/add-property">Post Property</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Property Types</h4>
          <ul>
            <li><Link to="/properties?type=apartment">Apartments</Link></li>
            <li><Link to="/properties?type=villa">Villas</Link></li>
            <li><Link to="/properties?type=plot">Plots</Link></li>
            <li><Link to="/properties?type=commercial">Commercial</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul className="contact-info">
            <li>
              <FaEnvelope />
              <span>support@estatehub.com</span>
            </li>
            <li>
              <FaPhone />
              <span>+91 9876543210</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} EstateHub. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
