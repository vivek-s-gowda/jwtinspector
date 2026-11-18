# JWT Inspector — Cryptographic Token Diagnostic & Security Audit Suite

> Day 12 of the 30-Day Dev Tool Challenge. A client-side cryptographic JSON Web Token diagnostic, HMAC verifier, and SecOps vulnerability audit suite with zero external server transmission.

![JWT Inspector Hero](linkedin/snapshots/01_hero_overview.png)

## ✨ Features
- **Client-Side Decoding**: Instant parsing of Header, Payload, and Signature segments without sending sensitive tokens over the wire.
- **HMAC Signature Verifier**: Validates HS256 signatures via hardware-accelerated Web Crypto API (`window.crypto.subtle`).
- **RFC 7519 Timestamp Evaluation**: Human-friendly relative countdown badges for `exp`, `iat`, and `nbf` claims.
- **Vulnerability & CVE Audit**:
  - Flags `alg: "none"` exploit (CVE-2015-9235).
  - Detects weak / default dictionary secrets (`secret`, `password`, `123456`).
  - Warns on missing expiration or excessive lifetimes (> 30 days).
  - Detects sensitive credential leakage in unencrypted claims.
- **In-Browser JWT Mint**: Construct custom claims, pick expiration windows, and sign tokens using your secret key in 1 click.
- **Crimson Monokai Theme**: Blood ruby (`#e11d48`) and fire orange (`#f97316`) on pitch coal (`#14090b`).
- **Modular React 19 Architecture**: Decomposed into clean components in `src/components/`.

## 🛠️ Quick Start

### 1. Install & Run Locally
```bash
cd day-12-jwtinspector
npm run dev
```

### 2. Run Automated Tests
```bash
npm test
```
All 7 unit tests run through Node's native test runner (`node --test tests/*.test.js`).

### 3. Build for Production
```bash
npm run build
```
Generates a minified, tree-shaken static bundle in `dist/` in ~220ms with Vite.

## 📁 Project Structure
```
day-12-jwtinspector/
├── index.html
├── package.json
├── vite.config.js
├── firebase.json
├── .firebaserc
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── jwtEngine.js
│   ├── sampleTokens.js
│   ├── themes.js
│   ├── style.css
│   └── components/
│       ├── Header.jsx
│       ├── TokenInputPanel.jsx
│       ├── DecodedViewerPanel.jsx
│       ├── SignatureVerifierPanel.jsx
│       ├── SecurityAuditPanel.jsx
│       ├── MintJwtModal.jsx
│       └── Toast.jsx
├── tests/
│   └── jwtEngine.test.js
└── linkedin/
    ├── POST.md
    └── snapshots/
        ├── 01_hero_overview.png
        ├── 02_core_workflow.png
        ├── 03_feature_deepdive.png
        └── 04_export_results.png
```

## 📜 License
MIT © sgowdavivek <sgowdavivek@gmail.com>
