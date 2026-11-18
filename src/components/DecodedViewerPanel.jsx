// day-12-jwtinspector/src/components/DecodedViewerPanel.jsx
import React from 'react';

export function DecodedViewerPanel({ parsedJwt }) {
  if (!parsedJwt || parsedJwt.error) {
    return (
      <div className="panel-card" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Paste a valid JWT in the input panel to inspect decoded headers, claims, and payload.
        </p>
      </div>
    );
  }

  const { header, payload, timeDiagnostics } = parsedJwt;

  return (
    <div>
      {/* Header Panel */}
      <div className="panel-card">
        <div className="panel-title">
          <span>Decoded Header</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Algorithm: <strong style={{ color: 'var(--primary)' }}>{header.alg || 'none'}</strong>
          </span>
        </div>
        <pre className="decoded-box">
          <code>{JSON.stringify(header, null, 2)}</code>
        </pre>
      </div>

      {/* Payload Panel */}
      <div className="panel-card">
        <div className="panel-title">
          <span>Decoded Claims & Payload</span>
          {timeDiagnostics.hasExp && (
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '0.15rem 0.5rem',
              borderRadius: '4px',
              background: timeDiagnostics.isExpired ? 'rgba(225, 29, 72, 0.2)' : 'rgba(52, 211, 153, 0.2)',
              color: timeDiagnostics.isExpired ? '#f87171' : '#34d399',
              border: `1px solid ${timeDiagnostics.isExpired ? '#e11d48' : '#34d399'}`
            }}>
              {timeDiagnostics.relativeExp}
            </span>
          )}
        </div>

        {/* Timestamps audit row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.5rem', marginBottom: '0.75rem' }}>
          {timeDiagnostics.expDate && (
            <div style={{ background: '#0a0405', padding: '0.4rem 0.6rem', borderRadius: '6px', fontSize: '0.7rem', border: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Expires (exp):</span>
              <div style={{ color: 'var(--text)', fontFamily: 'monospace' }}>
                {timeDiagnostics.expDate.replace('T', ' ').substring(0, 19)}
              </div>
            </div>
          )}
          {timeDiagnostics.iatDate && (
            <div style={{ background: '#0a0405', padding: '0.4rem 0.6rem', borderRadius: '6px', fontSize: '0.7rem', border: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Issued (iat):</span>
              <div style={{ color: 'var(--text)', fontFamily: 'monospace' }}>
                {timeDiagnostics.iatDate.replace('T', ' ').substring(0, 19)}
              </div>
            </div>
          )}
        </div>

        <pre className="decoded-box">
          <code>{JSON.stringify(payload, null, 2)}</code>
        </pre>
      </div>
    </div>
  );
}

export default DecodedViewerPanel;
