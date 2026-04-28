import { Shield, FileText, BarChart3, HardDrive, Zap } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-wrap">
        <div className="container">
          <div className="hero">
            <div className="hero-left">
              <div className="hero-badge-wrap">
                <div className="hero-badge">
                  <Shield size={16} />
                  NIST SP 800-88 Rev. 1 Compliant
                </div>
              </div>
              <h1>
                Certified <em>data wiping</em> you can trust
              </h1>
              <p>
                Securely wipe drives with cryptographic verification. Get instant digital certificates for every sanitization with our NIST-compliant platform.
              </p>
              <div className="hero-buttons">
                {isAuthenticated ? (
                  <>
                    <NavLink to="/dashboard" className="btn btn-primary">
                      Go to Dashboard
                    </NavLink>
                    <NavLink to="/verify" className="btn btn-outline">
                      Verify Certificate
                    </NavLink>
                  </>
                ) : (
                  <>
                    <NavLink to="/signup" className="btn btn-primary">
                      Get Started Free
                    </NavLink>
                    <NavLink to="/verify" className="btn btn-outline">
                      Verify Certificate
                    </NavLink>
                  </>
                )}
              </div>
              <div className="hero-badges">
                <div className="hero-badge">
                  <HardDrive size={16} />
                  Cross-Platform Support
                </div>
                <div className="hero-badge">
                  <Zap size={16} />
                  Offline Bootable
                </div>
                <div className="hero-badge">
                  <FileText size={16} />
                  Digital Certificates
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why SecureWipe?</h2>
            <p className="section-subtitle">Everything you need for certified data sanitization</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card card">
              <div className="feature-icon">
                <Shield size={24} />
              </div>
              <h3>Cryptographic Verification</h3>
              <p>Every wipe generates an SHA-256 digital certificate proving secure data destruction.</p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <BarChart3 size={24} />
              </div>
              <h3>Wipe History Monitoring</h3>
              <p>Track all sanitization activities with timestamps, methods, and verification status.</p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <FileText size={24} />
              </div>
              <h3>Comprehensive Auditing</h3>
              <p>Export detailed reports for compliance with NIST SP 800-88 Rev. 1 standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
          </div>

          <div className="how-it-works-container">
            <div className="how-step">
              <div className="step-circle">1</div>
              <h3>Select & Scan</h3>
              <p>Launch our desktop app and scan your drive. Get your unique product key from your dashboard.</p>
            </div>

            <div className="how-step">
              <div className="step-circle">2</div>
              <h3>Secure Wipe</h3>
              <p>Choose your wiping method. Our app handles the rest with cryptographic verification.</p>
            </div>

            <div className="how-step">
              <div className="step-circle">3</div>
              <h3>Get Certificate</h3>
              <p>Receive an instant digital certificate. Verify it anytime with our verification portal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-banner">
        <div className="container">
          <h2>SecureWipe by the Numbers</h2>

          <div className="stats-grid">
            <div>
              <div className="stat-number">99.9%</div>
              <p>Data Destruction Accuracy</p>
            </div>
            <div>
              <div className="stat-number">100%</div>
              <p>NIST Compliant</p>
            </div>
            <div>
              <div className="stat-number">24/7</div>
              <p>Verification Available</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="10 13 12 15 16 11"/>
    </svg>
  );
}
