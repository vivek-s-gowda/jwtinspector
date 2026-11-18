// day-12-jwtinspector/tests/jwtEngine.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  base64UrlEncode,
  base64UrlDecode,
  parseJwt,
  auditJwtSecurity
} from '../src/jwtEngine.js';

test('base64UrlEncode and base64UrlDecode roundtrip cleanly', () => {
  const original = '{"sub":"usr_test_123","role":"admin","aud":["https://api.domain.io"]}';
  const encoded = base64UrlEncode(original);
  assert.ok(!encoded.includes('+') && !encoded.includes('/') && !encoded.includes('='));
  const decoded = base64UrlDecode(encoded);
  assert.strictEqual(decoded, original);
});

test('parseJwt parses valid token with header, payload and signature', () => {
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE4MDMzOTUyMDB9.sampleSig';
  const parsed = parseJwt(token);

  assert.strictEqual(parsed.error, null);
  assert.strictEqual(parsed.header.alg, 'HS256');
  assert.strictEqual(parsed.payload.sub, '1234567890');
  assert.strictEqual(parsed.payload.name, 'John Doe');
  assert.strictEqual(parsed.timeDiagnostics.hasExp, true);
  assert.strictEqual(parsed.timeDiagnostics.isExpired, false);
});

test('parseJwt handles expired timestamps properly', () => {
  const pastTimestamp = 1516242622; // Jan 18 2018
  const token = `eyJhbGciOiJIUzI1NiJ9.${base64UrlEncode(JSON.stringify({ sub: "user", exp: pastTimestamp }))}.sig`;
  const parsed = parseJwt(token);

  assert.strictEqual(parsed.timeDiagnostics.isExpired, true);
  assert.match(parsed.timeDiagnostics.relativeExp, /Expired/);
});

test('parseJwt returns descriptive error for invalid structures', () => {
  const singlePart = 'justastring';
  const res1 = parseJwt(singlePart);
  assert.ok(res1.error.includes('Invalid JWT structure'));

  const badBase64 = 'abc.!!!.def';
  const res2 = parseJwt(badBase64);
  assert.ok(res2.error.includes('Corrupted'));
});

test('auditJwtSecurity detects CVE-2015-9235 (alg none vulnerability)', () => {
  const parsed = {
    header: { alg: 'none', typ: 'JWT' },
    payload: { sub: 'admin' },
    signature: ''
  };
  const issues = auditJwtSecurity(parsed);
  const noneIssue = issues.find(i => i.title.includes('none'));
  assert.ok(noneIssue);
  assert.strictEqual(noneIssue.level, 'critical');
});

test('auditJwtSecurity warns on missing exp and sensitive claim leaks', () => {
  const parsed = {
    header: { alg: 'HS256' },
    payload: { sub: 'usr_42', password: 'plainPassword123' },
    signature: 'sig'
  };
  const issues = auditJwtSecurity(parsed);

  const expIssue = issues.find(i => i.title.includes('Missing Expiration'));
  assert.ok(expIssue && expIssue.level === 'warning');

  const leakIssue = issues.find(i => i.title.includes('Sensitive Claim Leaked'));
  assert.ok(leakIssue && leakIssue.level === 'critical');
});

test('auditJwtSecurity flags weak dictionary HMAC secrets', () => {
  const parsed = {
    header: { alg: 'HS256' },
    payload: { sub: 'usr_42', exp: 1999999999 },
    signature: 'sig'
  };
  const issues = auditJwtSecurity(parsed, 'secret');
  const weakIssue = issues.find(i => i.title.includes('Crackable'));
  assert.ok(weakIssue && weakIssue.level === 'critical');
});
