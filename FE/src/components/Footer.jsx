import { NavLink } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <div className="footer-brand">
              <span className="footer-brand-logo">●</span>
              <span className="footer-brand-text">SecureWipe</span>
            </div>
            <p className="footer-tagline">Certified data sanitization for peace of mind</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <ul className="footer-links">
              <li className="footer-link">
                <NavLink to="/">Home</NavLink>
              </li>
              <li className="footer-link">
                <NavLink to="/faq">FAQ</NavLink>
              </li>
              <li className="footer-link">
                <NavLink to="/verify">Verify</NavLink>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li className="footer-link">
                <NavLink to="/download">Download</NavLink>
              </li>
              <li className="footer-link">
                <a href="#help">Help Center</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li className="footer-link">
                <a href="#privacy">Privacy Policy</a>
              </li>
              <li className="footer-link">
                <a href="#terms">Terms of Service</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 SecureWipe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
