import { Shield, FileText, BarChart3, HardDrive, Zap, ArrowRight, Lock } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* Hero Section - Tool Selection */}
      <section className="hero-wrap">
        <div className="container">
          <div className="tool-selector-header">
            <h1>SecureX Platform</h1>
            <p>Choose your data security solution</p>
          </div>

          <div className="tool-selector-grid">
            {/* SecureWipe Tool */}
            <div className="tool-card">
              <div className="tool-card-header secure-wipe">
                <div className="tool-icon-bg">
                  <FileText size={32} />
                </div>
                <h2>SecureWipe</h2>
              </div>
              <div className="tool-card-content">
                <p className="tool-description">
                  Securely wipe and destroy data with cryptographic verification and digital certificates.
                </p>
                <ul className="tool-features">
                  <li>
                    <Shield size={16} />
                    Certified data destruction
                  </li>
                  <li>
                    <Zap size={16} />
                    NIST SP 800-88 compliant
                  </li>
                  <li>
                    <BarChart3 size={16} />
                    Track wipe history
                  </li>
                  <li>
                    <FileText size={16} />
                    Digital certificates
                  </li>
                </ul>
              </div>
              <div className="tool-card-footer">
                {isAuthenticated ? (
                  <NavLink to="/dashboard" className="btn btn-primary btn-full">
                    Go to SecureWipe
                    <ArrowRight size={16} />
                  </NavLink>
                ) : (
                  <NavLink to="/signup" className="btn btn-primary btn-full">
                    Get Started with SecureWipe
                    <ArrowRight size={16} />
                  </NavLink>
                )}
              </div>
            </div>

            {/* Recovery Tool */}
            <div className="tool-card">
              <div className="tool-card-header secure-recovery">
                <div className="tool-icon-bg">
                  <Lock size={32} />
                </div>
                <h2>SecureRecover</h2>
              </div>
              <div className="tool-card-content">
                <p className="tool-description">
                  Safely recover and restore data with enhanced security protocols and verification.
                </p>
                <ul className="tool-features">
                  <li>
                    <Lock size={16} />
                    Secure recovery protocols
                  </li>
                  <li>
                    <Shield size={16} />
                    Data integrity verification
                  </li>
                  <li>
                    <BarChart3 size={16} />
                    Recovery monitoring
                  </li>
                  <li>
                    <FileText size={16} />
                    Recovery reports
                  </li>
                </ul>
              </div>
              <div className="tool-card-footer">
                <button className="btn btn-secondary btn-full" disabled>
                  Coming Soon
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Enterprise Security Solutions</h2>
            <p className="section-subtitle">Comprehensive tools for data protection and recovery</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card card">
              <div className="feature-icon">
                <Shield size={24} />
              </div>
              <h3>Military-Grade Encryption</h3>
              <p>Industry-leading encryption standards for maximum data protection and secure operations.</p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <BarChart3 size={24} />
              </div>
              <h3>Comprehensive Auditing</h3>
              <p>Track all activities with detailed logs, timestamps, and verification status for compliance.</p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <FileText size={24} />
              </div>
              <h3>Compliance Reports</h3>
              <p>Export detailed reports for NIST, HIPAA, GDPR, and other regulatory compliance standards.</p>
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
