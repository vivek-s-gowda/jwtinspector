// day-12-jwtinspector/src/components/TokenInputPanel.jsx
import React from 'react';

export function TokenInputPanel({
  token,
  onTokenChange,
  parsedJwt,
  onToast
}) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(token);
      onToast('JWT copied to clipboard!');
    } catch {
      onToast('Failed to copy to clipboard');
    }
  };

  const handleClear = () => {
    onTokenChange('');
    onToast('Cleared input token');
  };

  return (
    <div className="panel-card">
      <div className="panel-title">
        <span>Encoded Token Input</span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}
            onClick={handleCopy}
            disabled={!token}
          >
            Copy
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}
            onClick={handleClear}
            disabled={!token}
          >
            Clear
          </button>
        </div>
      </div>

      <textarea
        rows="7"
        className="jwt-input-textarea"
        value={token}
        onChange={(e) => onTokenChange(e.target.value)}
        placeholder="Paste eyJhbGciOi... token here"
      />

      <div style={{ display: 'flex', gap: '1rem', marginTop: '0.75rem', fontSize: '0.75rem' }}>
        <span>
          <strong className="jwt-header-highlight">■ Header:</strong>{' '}
          {parsedJwt?.rawHeader ? `${parsedJwt.rawHeader.length} chars` : '0'}
        </span>
        <span>
          <strong className="jwt-payload-highlight">■ Payload:</strong>{' '}
          {parsedJwt?.rawPayload ? `${parsedJwt.rawPayload.length} chars` : '0'}
        </span>
        <span>
          <strong className="jwt-signature-highlight">■ Signature:</strong>{' '}
          {parsedJwt?.signature ? `${parsedJwt.signature.length} chars` : '0'}
        </span>
      </div>

      {parsedJwt?.error && (
        <div style={{ marginTop: '0.75rem', padding: '0.5rem', background: 'rgba(225, 29, 72, 0.15)', color: '#fda4af', borderRadius: '6px', fontSize: '0.8rem' }}>
          ✖ {parsedJwt.error}
        </div>
      )}
    </div>
  );
}

export default TokenInputPanel;
