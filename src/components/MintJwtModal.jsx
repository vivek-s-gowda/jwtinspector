// day-12-jwtinspector/src/components/MintJwtModal.jsx
import React, { useState } from 'react';
import { mintJwt } from '../jwtEngine.js';

export function MintJwtModal({ isOpen, onClose, onApplyMinted, onToast }) {
  const [headerJson, setHeaderJson] = useState(JSON.stringify({ alg: 'HS256', typ: 'JWT' }, null, 2));
  const [payloadJson, setPayloadJson] = useState(JSON.stringify({
    sub: 'usr_custom_99',
    name: 'Elena Rostova',
    role: 'platform_engineer',
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 86400
  }, null, 2));
  const [secret, setSecret] = useState('super_secret_minting_key_2026');
  const [mintedToken, setMintedToken] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleMint = async () => {
    setErrorMsg('');
    try {
      const header = JSON.parse(headerJson);
      const payload = JSON.parse(payloadJson);
      const token = await mintJwt(header, payload, secret);
      setMintedToken(token);
      onToast('Minted new signed JWT!');
    } catch (err) {
      setErrorMsg(`Minting failed: ${err.message}`);
    }
  };

  const handleLoadIntoInspector = () => {
    if (mintedToken) {
      onApplyMinted(mintedToken, secret);
      onClose();
      onToast('Loaded minted token into inspector workspace!');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">Mint & Sign Custom JWT</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Construct custom claims and compute HMAC-SHA256 signature
            </p>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose} style={{ fontSize: '1.25rem' }}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          {errorMsg && (
            <div style={{ padding: '0.5rem', background: 'rgba(225, 29, 72, 0.2)', color: '#f87171', borderRadius: '6px', fontSize: '0.8rem', marginBottom: '1rem' }}>
              ⚠ {errorMsg}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                Header JSON
              </label>
              <textarea
                rows="6"
                className="decoded-box"
                style={{ width: '100%', outline: 'none' }}
                value={headerJson}
                onChange={(e) => setHeaderJson(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                Signing Secret
              </label>
              <input
                type="text"
                className="jwt-input-textarea"
                style={{ height: '40px', padding: '0.45rem', fontSize: '0.8rem', marginBottom: '0.75rem' }}
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={handleMint}
              >
                Sign & Mint Token
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
              Payload JSON (Claims)
            </label>
            <textarea
              rows="7"
              className="decoded-box"
              style={{ width: '100%', outline: 'none' }}
              value={payloadJson}
              onChange={(e) => setPayloadJson(e.target.value)}
            />
          </div>

          {mintedToken && (
            <div>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                Minted JWT Token:
              </label>
              <textarea
                rows="4"
                readOnly
                className="jwt-input-textarea"
                style={{ background: '#0a0305', color: 'var(--primary)' }}
                value={mintedToken}
              />
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          {mintedToken && (
            <button type="button" className="btn btn-primary" onClick={handleLoadIntoInspector}>
              Load into Inspector
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default MintJwtModal;
