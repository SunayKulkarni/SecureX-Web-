import { FileText, Lock, Shield, Zap, ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="container">
          <div className="home-hero-content">
            <div className="home-hero-badge">
              <Shield size={16} />
              Enterprise Data Security Platform
            </div>
            <h1 className="home-hero-title">SecureX</h1>
            <h2 className="home-hero-subtitle">Complete Data Security & Recovery Solutions</h2>
            <p className="home-hero-description">
              Military-grade encryption, certified data destruction, and secure recovery. Choose the tool you need to protect your data.
            </p>
          </div>
        </div>
      </section>

      {/* Tool Selection */}
      <section className="home-tools">
        <div className="container">
          <div className="tools-header">
            <h2>Select Your Tool</h2>
            <p>Choose the security solution that fits your needs</p>
          </div>

          <div className="tools-grid">
            {/* SecureWipe */}
            <div className="tool-option">
              <div className="tool-option-header">
                <div className="tool-option-icon wipe">
                  <FileText size={32} />
                </div>
                <h3>SecureWipe</h3>
              </div>

              <div className="tool-option-body">
                <p className="tool-option-subtitle">Secure Data Destruction</p>
                <p className="tool-option-text">
                  Permanently erase sensitive data with cryptographic verification and certified digital certificates.
                </p>

                <div className="tool-option-features">
                  <div className="feature-item">
                    <span className="feature-dot"></span>
                    <span>NIST SP 800-88 Compliant</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-dot"></span>
                    <span>Digital Certificates</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-dot"></span>
                    <span>Full Audit History</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-dot"></span>
                    <span>Cross-Platform Support</span>
                  </div>
                </div>
              </div>

              <div className="tool-option-footer">
                {isAuthenticated ? (
                  <NavLink to="/dashboard" className="tool-option-btn">
                    Enter SecureWipe
                    <ArrowRight size={18} />
                  </NavLink>
                ) : (
                  <NavLink to="/signup?tool=securewipe" className="tool-option-btn">
                    Get Started
                    <ArrowRight size={18} />
                  </NavLink>
                )}
              </div>
            </div>

            {/* SecureRecover */}
            <div className="tool-option disabled">
              <div className="tool-option-header">
                <div className="tool-option-icon recover">
                  <Lock size={32} />
                </div>
                <h3>SecureRecover</h3>
              </div>

              <div className="tool-option-body">
                <p className="tool-option-subtitle">Secure Data Recovery</p>
                <p className="tool-option-text">
                  Safely recover and restore data with enhanced security protocols and integrity verification.
                </p>

                <div className="tool-option-features">
                  <div className="feature-item">
                    <span className="feature-dot"></span>
                    <span>Secure Recovery</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-dot"></span>
                    <span>Integrity Verification</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-dot"></span>
                    <span>Recovery Monitoring</span>
                  </div>
                  <div className="feature-item">
                    <span className="feature-dot"></span>
                    <span>Detailed Reports</span>
                  </div>
                </div>
              </div>

              <div className="tool-option-footer">
                <button className="tool-option-btn" disabled>
                  Coming Soon
                </button>
                <p className="coming-soon-text">Available Q3 2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="home-benefits">
        <div className="container">
          <div className="benefits-header">
            <h2>Why SecureX?</h2>
            <p>Enterprise-grade security for organizations that demand the best</p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <Shield size={24} />
              </div>
              <h3>Military-Grade Security</h3>
              <p>Industry-leading encryption and security protocols approved for enterprise use.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <Zap size={24} />
              </div>
              <h3>Lightning Fast</h3>
              <p>Optimized performance with minimal system overhead for seamless operations.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <FileText size={24} />
              </div>
              <h3>Compliance Ready</h3>
              <p>Meet NIST, HIPAA, GDPR, and ISO standards with built-in compliance tools.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <Lock size={24} />
              </div>
              <h3>Fully Audited</h3>
              <p>Complete audit trails and detailed reports for every operation performed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="home-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Secure Your Data?</h2>
            <p>Start with SecureWipe today. SecureRecover coming soon.</p>
            {!isAuthenticated && (
              <NavLink to="/signup?tool=securewipe" className="btn btn-primary">
                Get Started Free
                <ArrowRight size={18} />
              </NavLink>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
