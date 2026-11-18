// day-12-jwtinspector/src/components/SignatureVerifierPanel.jsx
import React, { useState } from 'react';
import { verifyHs256Signature } from '../jwtEngine.js';

export function SignatureVerifierPanel({
  token,
  secret,
  onSecretChange,
  onToast
}) {
  const [verificationResult, setVerificationResult] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async () => {
    if (!token) {
      onToast('No token provided.');
      return;
    }
    if (!secret) {
      onToast('Please enter secret to verify signature.');
      return;
    }

    setIsVerifying(true);
    try {
      const result = await verifyHs256Signature(token, secret);
      setVerificationResult(result);
      if (result.verified) {
        onToast('HMAC Signature VERIFIED successfully! ✓');
      } else {
        onToast('Signature MISMATCH: Invalid secret or tampered token.');
      }
    } catch (err) {
      onToast(err.message || 'Verification failed');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="panel-card">
      <div className="panel-title">
        <span>Signature Verifier (HS256)</span>
        {verificationResult && (
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            padding: '0.15rem 0.5rem',
            borderRadius: '4px',
            background: verificationResult.verified ? 'rgba(52, 211, 153, 0.2)' : 'rgba(225, 29, 72, 0.2)',
            color: verificationResult.verified ? '#34d399' : '#f87171',
            border: `1px solid ${verificationResult.verified ? '#34d399' : '#e11d48'}`
          }}>
            {verificationResult.verified ? 'Signature Verified ✓' : 'Invalid Signature ✖'}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          className="jwt-input-textarea"
          style={{ height: '40px', padding: '0.45rem 0.75rem', fontSize: '0.825rem' }}
          placeholder="Enter HMAC secret key to verify..."
          value={secret}
          onChange={(e) => onSecretChange(e.target.value)}
        />
        <button
          type="button"
          className="btn btn-primary"
          style={{ padding: '0.45rem 0.85rem' }}
          onClick={handleVerify}
          disabled={isVerifying}
        >
          {isVerifying ? 'Checking...' : 'Verify'}
        </button>
      </div>

      <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
        Computed via Web Crypto API in browser. Secrets are never transmitted to any external server.
      </p>
    </div>
  );
}

export default SignatureVerifierPanel;
