// day-12-jwtinspector/src/components/Header.jsx
import React from 'react';
import { THEMES } from '../themes.js';
import { SAMPLE_TOKENS } from '../sampleTokens.js';

export function Header({
  activeTheme,
  onThemeChange,
  onLoadSampleToken,
  onOpenMintModal
}) {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="brand-section">
          <div className="brand-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </div>
          <div>
            <div className="brand-title">
              JWT Inspector
              <span className="brand-badge">SecOps Pro</span>
            </div>
            <p className="brand-tagline">Cryptographic Token Diagnostics, HMAC Verifier & CVE Audit Suite</p>
          </div>
        </div>

        <div className="header-actions">
          {/* Sample Token Presets */}
          <select
            className="custom-select"
            defaultValue=""
            onChange={(e) => {
              if (e.target.value) {
                onLoadSampleToken(e.target.value);
                e.target.value = '';
              }
            }}
            aria-label="Load Sample JWT"
          >
            <option value="" disabled>Load Sample Token...</option>
            {Object.values(SAMPLE_TOKENS).map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>

          {/* Mint JWT Button */}
          <button
            type="button"
            className="btn btn-primary"
            onClick={onOpenMintModal}
            title="Create and sign a custom JWT"
          >
            + Mint JWT
          </button>

          {/* Theme Selector */}
          <select
            className="custom-select"
            value={activeTheme}
            onChange={(e) => onThemeChange(e.target.value)}
            aria-label="Color Theme"
          >
            {Object.values(THEMES).map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} {t.isPrimary ? '★' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}

export default Header;
