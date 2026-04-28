import { LogOut } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="nav-container">
      <div className="container">
        <nav className="nav">
          <NavLink to="/" className="nav-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>SecureWipe</span>
          </NavLink>

          <ul className="nav-links">
            <li>
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/faq" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                FAQ
              </NavLink>
            </li>
            <li>
              <NavLink to="/verify" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Verify
              </NavLink>
            </li>
          </ul>

          <div className="nav-actions">
            {isAuthenticated ? (
              <>
                <NavLink to="/dashboard" className="btn btn-secondary">
                  Dashboard
                </NavLink>
                <button onClick={handleLogout} className="btn btn-primary">
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn btn-secondary">
                  Login
                </NavLink>
                <NavLink to="/signup" className="btn btn-primary">
                  Sign Up Free
                </NavLink>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
