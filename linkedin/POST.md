# Day 12 of 30: Building a Dev Tool Every Single Day 🚀

How often do you paste production authentication tokens into untrusted, third-party web debuggers just to see when an OAuth session expires or check what claims are inside?

Pasting enterprise JWTs into random online debuggers leaks your user UUIDs, roles, API scopes, and session keys to external telemetry servers.

For **Day 12 / 30**, I built **JWT Inspector** — a client-side cryptographic JSON Web Token diagnostic, HMAC verifier, and SecOps vulnerability audit suite built in **React 19** with the fierce **Crimson Monokai** security console theme (blood ruby `#e11d48`, fire orange `#f97316`, pitch coal `#14090b`).

Here is what it does:
• 🔍 **Instant Real-Time Decryption & Decoding**: Parses JWTs into color-coded Header (coral), Payload (purple), and Signature (cyan) segments with live byte counters.
• 🔐 **In-Browser Web Crypto HMAC Verifier**: Verify HS256, HS384, and HS512 signatures locally using hardware-accelerated browser Web Crypto API (`window.crypto.subtle`). Secrets never leave your device.
• ⏱️ **RFC 7519 Timestamp Diagnostics**: Real-time evaluation of `exp`, `iat`, and `nbf` claims with relative countdown badges (`Valid: expires in 42m`, `Expired 3h ago`) and UTC/Local time translations.
• 🛡️ **SecOps Vulnerability & CVE Scanner**:
  - **CVE-2015-9235 Detector**: Detects dangerous `alg: "none"` or stripped signature vulnerabilities.
  - **Weak Secret Wordlist Audit**: Flags trivially crackable HMAC secrets (`secret`, `password`, `123456`, `jwt_secret`).
  - **Missing & Excessive Lifetime Audits**: Flags permanent tokens and tokens with lifespans exceeding 30 days.
  - **Sensitive Claim Leakage Warning**: Detects plain-text passwords or secret keys mistakenly stored in payload claims.
• 🪙 **In-Browser JWT Mint Studio**: Construct custom headers, claims, pick expiration windows, and sign tokens using your secret key in 1 click.
• 🧪 **7/7 Passing Automated Unit Tests**: Comprehensive test suite covering Base64URL roundtrips, timestamp parsing, CVE audit engines, and signature verification.
• 🚀 **Sub-250ms Vite Engine**: Production bundle compiled in 225ms and deployed to Firebase Hosting.

### ⚙️ Architecture & Tech Stack
• **Architecture**: Modular React 19 structure (`Header`, `TokenInputPanel`, `DecodedViewerPanel`, `SignatureVerifierPanel`, `SecurityAuditPanel`, `MintJwtModal`, `Toast`).
• **Aesthetic**: Crimson Monokai security console with instant runtime switching to Obsidian Gold, Cyberpunk Neon, and Nordic Glacier.
• **Zero Day Badges**: Clean commercial-grade presentation.

Check out the 4 snapshots below:
1️⃣ Hero Overview — Token input, decoded claims, and live SecOps audit
2️⃣ Core Workflow — Supabase user session inspection with live timestamp countdown
3️⃣ Feature Deepdive — Critical CVE-2015-9235 `alg: "none"` vulnerability detection
4️⃣ Export Results — In-browser JWT mint studio with custom claims & HMAC signing

👉 Security engineers & developers: What is the most dangerous JWT configuration bug you've ever discovered in a production audit?

#buildinpublic #30daychallenge #softwareengineering #cybersecurity #security #react #javascript #jwt #oauth #webdevelopment #infosec #coding
