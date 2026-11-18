// day-12-jwtinspector/src/App.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { parseJwt } from './jwtEngine.js';
import { SAMPLE_TOKENS } from './sampleTokens.js';
import { THEMES, DEFAULT_THEME_ID } from './themes.js';

import { Header } from './components/Header.jsx';
import { TokenInputPanel } from './components/TokenInputPanel.jsx';
import { DecodedViewerPanel } from './components/DecodedViewerPanel.jsx';
import { SignatureVerifierPanel } from './components/SignatureVerifierPanel.jsx';
import { SecurityAuditPanel } from './components/SecurityAuditPanel.jsx';
import { MintJwtModal } from './components/MintJwtModal.jsx';
import { Toast } from './components/Toast.jsx';

export function App() {
  const [themeId, setThemeId] = useState(DEFAULT_THEME_ID);
  const [token, setToken] = useState(SAMPLE_TOKENS.auth0.token);
  const [secret, setSecret] = useState(SAMPLE_TOKENS.auth0.secret);
  const [isMintModalOpen, setIsMintModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Apply Theme CSS variables
  useEffect(() => {
    const theme = THEMES[themeId] || THEMES[DEFAULT_THEME_ID];
    const root = document.documentElement;
    root.style.setProperty('--primary', theme.colors.primary);
    root.style.setProperty('--secondary', theme.colors.secondary);
    root.style.setProperty('--accent', theme.colors.accent);
    root.style.setProperty('--bg', theme.colors.bg);
    root.style.setProperty('--card', theme.colors.card);
    root.style.setProperty('--card-hover', theme.colors.cardHover);
    root.style.setProperty('--border', theme.colors.border);
    root.style.setProperty('--text', theme.colors.text);
    root.style.setProperty('--text-muted', theme.colors.textMuted);
    root.style.setProperty('--badge', theme.colors.badge);
    root.style.setProperty('--glow', theme.colors.glow);
  }, [themeId]);

  // Handle URL hash changes for snapshot capture
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#workflow') {
        setToken(SAMPLE_TOKENS.supabase.token);
        setSecret(SAMPLE_TOKENS.supabase.secret);
        setIsMintModalOpen(false);
      } else if (hash === '#deepdive') {
        setToken(SAMPLE_TOKENS.vulnerableNone.token);
        setSecret('');
        setIsMintModalOpen(false);
      } else if (hash === '#export') {
        setIsMintModalOpen(true);
      } else if (hash === '#overview' || !hash) {
        setIsMintModalOpen(false);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const addToast = (message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const parsedJwt = useMemo(() => {
    return parseJwt(token);
  }, [token]);

  const handleLoadSample = (sampleId) => {
    const s = SAMPLE_TOKENS[sampleId];
    if (s) {
      setToken(s.token);
      setSecret(s.secret || '');
      addToast(`Loaded ${s.name}`);
    }
  };

  const handleApplyMinted = (mintedToken, mintedSecret) => {
    setToken(mintedToken);
    setSecret(mintedSecret);
  };

  return (
    <div className="app-container">
      <Header
        activeTheme={themeId}
        onThemeChange={setThemeId}
        onLoadSampleToken={handleLoadSample}
        onOpenMintModal={() => setIsMintModalOpen(true)}
      />

      <main className="main-content">
        <div className="inspector-grid">
          {/* Left Column: Encoded Input & Security Audit */}
          <div>
            <TokenInputPanel
              token={token}
              onTokenChange={setToken}
              parsedJwt={parsedJwt}
              onToast={addToast}
            />

            <SignatureVerifierPanel
              token={token}
              secret={secret}
              onSecretChange={setSecret}
              onToast={addToast}
            />

            <SecurityAuditPanel
              parsedJwt={parsedJwt}
              secret={secret}
            />
          </div>

          {/* Right Column: Decoded Header & Payload Claims */}
          <div>
            <DecodedViewerPanel parsedJwt={parsedJwt} />
          </div>
        </div>
      </main>

      <MintJwtModal
        isOpen={isMintModalOpen}
        onClose={() => setIsMintModalOpen(false)}
        onApplyMinted={handleApplyMinted}
        onToast={addToast}
      />

      <Toast toasts={toasts} />
    </div>
  );
}

export default App;
