import { useState } from 'react';
import { CheckCircle2, Upload } from 'lucide-react';

const API = 'http://localhost:3000';

export default function Verify() {
  const [verifyMethod, setVerifyMethod] = useState('id'); // 'id' or 'file'
  const [certId, setCertId] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);

  const handleVerifyById = async (e) => {
    e.preventDefault();
    if (!certId.trim()) {
      setError('Please enter a certificate ID');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API}/api/cert/verify-by-id/${certId}`, {
        method: 'GET',
      });

      if (!response.ok) {
        setError('Certificate not found');
        setLoading(false);
        return;
      }

      const data = await response.json();
      setVerificationResult(data.certificate);
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyByFile = async (e) => {
    e.preventDefault();
    if (!uploadedFile) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('json_file', uploadedFile);

    try {
      const response = await fetch(`${API}/api/cert/verify`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Verification failed');
        setLoading(false);
        return;
      }

      // Fetch the full certificate details
      try {
        const jsonData = JSON.parse(await uploadedFile.text());
        const certResponse = await fetch(`${API}/api/cert/verify-by-id/${jsonData.id}`);
        const certData = await certResponse.json();
        setVerificationResult(certData.certificate);
      } catch (err) {
        setVerificationResult({ id: 'cert-id' });
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCertId('');
    setUploadedFile(null);
    setVerificationResult(null);
    setError('');
  };

  if (verificationResult) {
    return (
      <div className="page-container">
        <div className="container">
          <div className="verify-wrapper">
            <div className="card">
              <div className="result-header">
                <CheckCircle2 size={48} className="result-icon" />
                <h1 className="result-title">Certificate Valid ✓</h1>
              </div>

              <div className="result-section">
                <h3 className="card-title">Certificate Details</h3>
                <div className="result-grid">
                  <div>
                    <span className="result-label">Certificate ID</span>
                    <div className="result-mono">{verificationResult.id}</div>
                  </div>
                  <div>
                    <span className="result-label">Issued Date</span>
                    <div>{new Date(verificationResult.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
              </div>

              <div className="result-section">
                <h3 className="card-title">Device Information</h3>
                <div className="result-grid">
                  <div>
                    <span className="result-label">Device Name</span>
                    <div>{verificationResult.device_name}</div>
                  </div>
                  <div>
                    <span className="result-label">Capacity</span>
                    <div>{verificationResult.capacity}</div>
                  </div>
                </div>
              </div>

              <div className="result-section">
                <h3 className="card-title">Sanitization Details</h3>
                <div className="result-grid">
                  <div>
                    <span className="result-label">Method</span>
                    <div>{verificationResult.method}</div>
                  </div>
                  <div>
                    <span className="result-label">Passes</span>
                    <div>{verificationResult.passes}</div>
                  </div>
                  <div>
                    <span className="result-label">Date Completed</span>
                    <div>{new Date(verificationResult.wipe_date).toLocaleDateString()}</div>
                  </div>
                </div>
              </div>

              <div className="result-section">
                <h3 className="card-title">Digital Signature</h3>
                <div className="code-block">
                  <span>{verificationResult.hash}</span>
                </div>
              </div>

              <button onClick={handleReset} className="btn btn-primary btn-full">
                Verify Another Certificate
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="container">
        <div className="verify-wrapper">
          <div className="page-header text-center">
            <h1>Verify Certificate</h1>
            <p>Authenticate your SecureWipe digital certificate</p>
          </div>

          <div className="card">
            {error && <div className="error-box">{error}</div>}

            {/* Tab Selection */}
            <div className="verify-tabs">
              <button
                onClick={() => { setVerifyMethod('id'); setError(''); }}
                className={`tab-button ${verifyMethod === 'id' ? 'active' : ''}`}
              >
                Enter Certificate ID
              </button>
              <button
                onClick={() => { setVerifyMethod('file'); setError(''); }}
                className={`tab-button ${verifyMethod === 'file' ? 'active' : ''}`}
              >
                Upload JSON File
              </button>
            </div>

            {/* Method: ID */}
            {verifyMethod === 'id' && (
              <form onSubmit={handleVerifyById}>
                <div className="form-group">
                  <label htmlFor="certId" className="label">Certificate ID</label>
                  <input
                    id="certId"
                    type="text"
                    value={certId}
                    onChange={(e) => { setCertId(e.target.value); setError(''); }}
                    className="input"
                    placeholder="Enter your certificate ID"
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                  {loading ? 'Verifying...' : 'Verify Certificate'}
                </button>
              </form>
            )}

            {/* Method: File Upload */}
            {verifyMethod === 'file' && (
              <form onSubmit={handleVerifyByFile}>
                <div className="form-group">
                  <label htmlFor="certFile" className="label">Certificate File</label>
                  <div className="file-upload-wrapper">
                    <input
                      type="file"
                      id="certFile"
                      className="file-input"
                      accept=".json"
                      onChange={(e) => setUploadedFile(e.target.files[0])}
                    />
                    <div className="file-upload-ui">
                      <div className="file-upload-icon">
                        <Upload size={24} />
                      </div>
                      <div className="file-upload-text">
                        {uploadedFile ? (
                          <span>{uploadedFile.name}</span>
                        ) : (
                          <>
                            <span>Click to upload</span> or drag and drop
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                  {loading ? 'Verifying...' : 'Verify by File'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
