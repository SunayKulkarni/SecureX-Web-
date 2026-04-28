import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, Eye, EyeOff, DownloadCloud } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatDate, maskProductKey } from '../utils/format';

const API = 'http://localhost:3000';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showFullKey, setShowFullKey] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user?.token) {
        navigate('/login');
        return;
      }

      try {
        const response = await fetch(`${API}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        if (!response.ok) {
          if (response.status === 401 || response.status === 403) {
            navigate('/login');
          }
          throw new Error('Failed to fetch data');
        }

        const data = await response.json();
        setDashboardData(data);
        localStorage.setItem('fullProductKey', data.user.product_key);
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user, navigate]);

  const handleCopyKey = async () => {
    const fullKey = localStorage.getItem('fullProductKey') || dashboardData?.user?.product_key;
    if (fullKey) {
      await navigator.clipboard.writeText(fullKey);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="container">
          <div className="page-header">
            <h1 className="skeleton skeleton-text skeleton-title"></h1>
            <p className="skeleton skeleton-line"></p>
          </div>

          <div className="dashboard-stats">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton skeleton-card"></div>
            ))}
          </div>

          <div className="skeleton skeleton-card key-card"></div>
          <div className="skeleton skeleton-card"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="container">
          <div className="error-box">{error}</div>
        </div>
      </div>
    );
  }

  const { user: userData, userStats, cert } = dashboardData || {};

  return (
    <div className="page-container">
      <main className="container">
        <div className="page-header">
          <h1>Dashboard</h1>
          <p>Welcome back, {userData?.name}. Here's your SecureWipe overview.</p>
        </div>

        {/* Main Content Grid */}
        <div className="dashboard-grid">
          {/* Left Column */}
          <div className="dashboard-main">
            {/* Stats Row */}
            <section className="dashboard-stats">
              <div className="stat-card">
                <div className="stat-card-label">Total Wipes</div>
                <div className="stat-card-value">{userStats?.total_wipes || 0}</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-label">Certificates Issued</div>
                <div className="stat-card-value">{userStats?.certificates_issued || 0}</div>
                <div className="stat-card-subtitle">100% verified</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-label">Compliance Rate</div>
                <div className="stat-card-value">99.9%</div>
                <div className="stat-card-subtitle">NIST Compliant</div>
              </div>
            </section>

            {/* Product Key Card */}
            <section className="card key-card">
              <div>
                <label className="label">Your Product Key</label>
                <div className="key-row">
                  <code className="key-code">
                    {showFullKey ? userData?.product_key : maskProductKey(userData?.product_key || '')}
                  </code>
                  <div className="key-actions">
                    <button
                      onClick={() => setShowFullKey(!showFullKey)}
                      className="icon-button"
                      type="button"
                      aria-label="Toggle product key visibility"
                    >
                      {showFullKey ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                    <button
                      onClick={handleCopyKey}
                      className="icon-button"
                      type="button"
                      title="Copy key"
                    >
                      <Copy size={18} />
                    </button>
                  </div>
                </div>
                {copiedKey && <p className="copy-success">Copied to clipboard!</p>}
              </div>
            </section>

            {/* Recent Activity (Placeholder) */}
            <section className="card">
              <h3 className="card-title">Recent Activity</h3>
              <p className="text-muted">No recent activity to display.</p>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="dashboard-sidebar">
            {/* Quick Actions */}
            <section className="card">
              <h3 className="card-title">Quick Actions</h3>
              <div className="quick-actions">
                <button className="btn btn-secondary btn-full">
                  <DownloadCloud size={16} />
                  <span>Download Client</span>
                </button>
                <button className="btn btn-secondary btn-full" onClick={() => navigate('/verify')}>
                  <span>Verify Certificate</span>
                </button>
              </div>
            </section>

            {/* Certificate Info */}
            {cert && (
              <section className="card">
                <h3 className="card-title">Latest Certificate</h3>
                <div className="cert-info">
                  <p>
                    <strong>ID:</strong> {cert.id}
                  </p>
                  <p>
                    <strong>Issued:</strong> {formatDate(cert.created_at)}
                  </p>
                </div>
                <button
                  className="btn btn-outline btn-full"
                  onClick={() => navigate(`/certificate/${cert.id}`)}
                >
                  View Certificate
                </button>
              </section>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
