import { Copy } from 'lucide-react';
import { useState } from 'react';
import { maskProductKey } from '../utils/format';

export default function Download() {
  const [copiedKey, setCopiedKey] = useState(false);
  const fullKey = localStorage.getItem('fullProductKey') || 'Secure-XXXXXXXXXXX-wipe';

  const handleCopyKey = async () => {
    await navigator.clipboard.writeText(fullKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="page-container">
      <div className="container">
        <div className="download-wrapper">
          <div className="page-header text-center">
            <h1>Download SecureWipe Desktop App</h1>
            <p>Securely wipe drives from your computer</p>
          </div>

          {/* Product Key Display */}
          <div className="card key-card">
            <h2 className="card-title">Your Product Key</h2>
            <p className="text-secondary">
              You'll need this key to authenticate your wipes with our platform.
            </p>

            <div className="key-row">
              <code className="key-code">{maskProductKey(fullKey)}</code>
              <button
                onClick={handleCopyKey}
                className="icon-button"
                type="button"
                title="Copy key"
              >
                <Copy size={18} />
              </button>
            </div>

            {copiedKey && <p className="copy-success">Copied to clipboard!</p>}
          </div>

          {/* Instructions */}
          <div className="card">
            <h2 className="card-title">How to Use</h2>

            <ol className="download-steps">
              <li>
                <strong>Download</strong> the SecureWipe app for your platform below
              </li>
              <li>
                <strong>Install</strong> the application on your computer
              </li>
              <li>
                <strong>Launch</strong> the app and paste your product key when prompted
              </li>
              <li>
                <strong>Select</strong> the drive you want to wipe and choose a sanitization method
              </li>
              <li>
                <strong>Verify</strong> your certificate on this platform once complete
              </li>
            </ol>
          </div>

          {/* Download Buttons */}
          <div className="section-header">
            <h2 className="section-title">Choose Your Platform</h2>
          </div>

          <div className="download-grid">
            <a
              href="https://download.securewipe.example.com/windows"
              className="card platform-card"
            >
              <div className="platform-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>
                </svg>
              </div>
              <h3>Windows</h3>
              <p className="text-secondary">Windows 10+</p>
            </a>

            <a
              href="https://download.securewipe.example.com/linux"
              className="card platform-card"
            >
              <div className="platform-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 2c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8z"/>
                </svg>
              </div>
              <h3>Linux</h3>
              <p className="text-secondary">Ubuntu 20.04+</p>
            </a>

            <a
              href="https://download.securewipe.example.com/android"
              className="card platform-card"
            >
              <div className="platform-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 4h12v2H6V4zm10 13h2v3h-2v-3zm-8 0h2v3H8v-3zm7-7H7v7h8v-7zm2-2h1v2h-1V8zm-12 0h1v2H7V8z"/>
                </svg>
              </div>
              <h3>Android</h3>
              <p className="text-secondary">Android 10+</p>
            </a>
          </div>

          {/* System Requirements */}
          <div className="card">
            <h2 className="card-title">System Requirements</h2>

            <div className="system-req">
              <div>
                <h3>Windows</h3>
                <ul className="req-list">
                  <li>Windows 10 or later</li>
                  <li>4GB RAM minimum</li>
                  <li>500MB disk space</li>
                  <li>Admin privileges</li>
                </ul>
              </div>

              <div>
                <h3>Linux</h3>
                <ul className="req-list">
                  <li>Ubuntu 20.04+</li>
                  <li>4GB RAM minimum</li>
                  <li>500MB disk space</li>
                  <li>Root/sudo access</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
