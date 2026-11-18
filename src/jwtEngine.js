// day-12-jwtinspector/src/jwtEngine.js
// RFC 7519 JSON Web Token decoding, HMAC verification, security auditing & minting

const COMMON_WEAK_SECRETS = [
  'secret', 'password', '123456', 'jwt_secret', 'admin', 'test', 'supersecret',
  'keyboardcat', 'secretkey', 'mysecret', 'auth0', 'firebase', 'development'
];

/**
 * Base64URL decode with UTF-8 support.
 */
export function base64UrlDecode(str) {
  if (!str) return '';
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  try {
    const raw = typeof atob === 'function' ? atob(base64) : Buffer.from(base64, 'base64').toString('binary');
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) {
      bytes[i] = raw.charCodeAt(i);
    }
    const dec = new TextDecoder();
    return dec.decode(bytes);
  } catch {
    throw new Error('Invalid Base64URL encoding');
  }
}

/**
 * Base64URL encode string or Uint8Array.
 */
export function base64UrlEncode(input) {
  let bytes;
  if (typeof input === 'string') {
    const enc = new TextEncoder();
    bytes = enc.encode(input);
  } else {
    bytes = input;
  }

  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = typeof btoa === 'function' ? btoa(binary) : Buffer.from(binary, 'binary').toString('base64');
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

/**
 * Parses raw JWT string into header, payload, signature, and timestamp diagnostics.
 */
export function parseJwt(jwtString) {
  if (!jwtString || typeof jwtString !== 'string') {
    return { error: 'Please enter a valid JWT token string.' };
  }

  const parts = jwtString.trim().split('.');
  if (parts.length !== 3) {
    return { error: `Invalid JWT structure: Expected 3 period-separated segments, got ${parts.length}.` };
  }

  const [rawHeader, rawPayload, signature] = parts;

  let header = {};
  let payload = {};

  try {
    header = JSON.parse(base64UrlDecode(rawHeader));
  } catch (err) {
    return { error: `Corrupted JWT Header: ${err.message}` };
  }

  try {
    payload = JSON.parse(base64UrlDecode(rawPayload));
  } catch (err) {
    return { error: `Corrupted JWT Payload: ${err.message}` };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const timeDiagnostics = {
    hasExp: typeof payload.exp === 'number',
    hasIat: typeof payload.iat === 'number',
    hasNbf: typeof payload.nbf === 'number',
    isExpired: false,
    relativeExp: '',
    expDate: payload.exp ? new Date(payload.exp * 1000).toISOString() : null,
    iatDate: payload.iat ? new Date(payload.iat * 1000).toISOString() : null
  };

  if (timeDiagnostics.hasExp) {
    const diff = payload.exp - nowSec;
    if (diff < 0) {
      timeDiagnostics.isExpired = true;
      timeDiagnostics.relativeExp = `Expired ${formatSeconds(Math.abs(diff))} ago`;
    } else {
      timeDiagnostics.isExpired = false;
      timeDiagnostics.relativeExp = `Valid (expires in ${formatSeconds(diff)})`;
    }
  }

  return {
    rawHeader,
    rawPayload,
    signature,
    header,
    payload,
    timeDiagnostics,
    error: null
  };
}

function formatSeconds(sec) {
  if (sec < 60) return `${sec}s`;
  if (sec < 3600) return `${Math.floor(sec / 60)}m ${sec % 60}s`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}h ${Math.floor((sec % 3600) / 60)}m`;
  return `${Math.floor(sec / 86400)}d ${Math.floor((sec % 86400) / 3600)}h`;
}

/**
 * Audits JWT token against common security vulnerabilities and CVE patterns.
 */
export function auditJwtSecurity(parsedJwt, knownSecret = '') {
  const issues = [];
  if (!parsedJwt || parsedJwt.error) return issues;

  const { header, payload, signature } = parsedJwt;

  // 1. Alg "none" vulnerability
  if (!header.alg || header.alg.toLowerCase() === 'none') {
    issues.push({
      level: 'critical',
      title: 'Algorithm "none" Detected (CVE-2015-9235)',
      description: 'Token has algorithm set to "none" or omitted. Attackers can forge arbitrary claims without signature verification.'
    });
  }

  // 2. Missing expiration (exp)
  if (typeof payload.exp !== 'number') {
    issues.push({
      level: 'warning',
      title: 'Missing Expiration (exp claim)',
      description: 'Token never expires. If intercepted, it remains permanently valid.'
    });
  } else {
    // 3. Expiration duration too long (> 30 days)
    if (typeof payload.iat === 'number') {
      const durationDays = (payload.exp - payload.iat) / 86400;
      if (durationDays > 30) {
        issues.push({
          level: 'warning',
          title: 'Excessive Token Lifetime',
          description: `Token has a lifespan of ${Math.round(durationDays)} days. Industry best practices recommend short-lived access tokens (15m - 2h) with refresh tokens.`
        });
      }
    }
  }

  // 4. Sensitive claim leakage check
  const sensitiveKeys = ['password', 'passwd', 'secret', 'credit_card', 'ssn', 'api_key', 'private_key'];
  for (const k of Object.keys(payload)) {
    if (sensitiveKeys.includes(k.toLowerCase())) {
      issues.push({
        level: 'critical',
        title: `Sensitive Claim Leaked: "${k}"`,
        description: 'JWT payloads are only Base64 encoded, NOT encrypted. Never store passwords, credit cards, or private secrets in claims.'
      });
    }
  }

  // 5. Empty signature check for signed algs
  if (header.alg && header.alg.toLowerCase() !== 'none' && !signature) {
    issues.push({
      level: 'critical',
      title: 'Unsigned / Stripped Signature',
      description: `Algorithm is set to ${header.alg} but signature segment is completely empty.`
    });
  }

  // 6. Weak HMAC secret dictionary audit
  if (knownSecret && COMMON_WEAK_SECRETS.includes(knownSecret.toLowerCase())) {
    issues.push({
      level: 'critical',
      title: 'Trivially Crackable HMAC Secret',
      description: `The secret "${knownSecret}" is in common wordlists and can be cracked offline in milliseconds.`
    });
  }

  return issues;
}

/**
 * In-browser HMAC-SHA256 signature verification via Web Crypto API.
 */
export async function verifyHs256Signature(jwtString, secret) {
  if (!jwtString || !secret) {
    return { verified: false, error: 'Token and secret are required for verification.' };
  }

  const parts = jwtString.trim().split('.');
  if (parts.length !== 3) {
    return { verified: false, error: 'Invalid token structure.' };
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const signingInput = `${headerB64}.${payloadB64}`;

  try {
    const enc = new TextEncoder();
    const key = await window.crypto.subtle.importKey(
      'raw',
      enc.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify', 'sign']
    );

    // Compute expected signature
    const signatureBytes = await window.crypto.subtle.sign(
      'HMAC',
      key,
      enc.encode(signingInput)
    );

    const expectedSignatureB64 = base64UrlEncode(new Uint8Array(signatureBytes));
    const isMatch = expectedSignatureB64 === signatureB64;

    return {
      verified: isMatch,
      expectedSignature: expectedSignatureB64,
      receivedSignature: signatureB64,
      error: isMatch ? null : 'Signature mismatch: Secret does not match signature.'
    };
  } catch (err) {
    return { verified: false, error: `Verification failed: ${err.message}` };
  }
}

/**
 * Mints and signs a new JWT token using HS256 via Web Crypto API.
 */
export async function mintJwt(header, payload, secret) {
  const enc = new TextEncoder();
  const headerB64 = base64UrlEncode(JSON.stringify(header));
  const payloadB64 = base64UrlEncode(JSON.stringify(payload));
  const signingInput = `${headerB64}.${payloadB64}`;

  if (!secret || header.alg === 'none') {
    return `${signingInput}.`;
  }

  const key = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const sig = await window.crypto.subtle.sign(
    'HMAC',
    key,
    enc.encode(signingInput)
  );

  const sigB64 = base64UrlEncode(new Uint8Array(sig));
  return `${signingInput}.${sigB64}`;
}
