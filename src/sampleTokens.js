// day-12-jwtinspector/src/sampleTokens.js
// Curated JWT presets for security auditing and debugging

export const SAMPLE_TOKENS = {
  auth0: {
    id: 'auth0',
    name: 'Auth0 API Access Token',
    description: 'Standard RS256 OAuth access token with scopes and permissions',
    secret: 'my_super_secret_auth0_key_2026',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJodHRwczovL2Rldi1hdXRoMC51cy5hdXRoMC5jb20vIiwic3ViIjoiYXV0aDB8NjU3YWY4OTAxMjM0NTYiLCJhdWQiOiJodHRwczovL2FwaS5lbnRlcnByaXNlLmNvbSIsImlhdCI6MTc3MjU0OTIwMCwiZXhwIjoxODAzMzk1MjAwLCJzY29wZSI6InJlYWQ6cHJvZmlsZSB3cml0ZTpjYXJ0IiwiZW1haWwiOiJlbGVuYS5yb3N0b3ZhQGV4YW1wbGUuaW8ifQ.2Lq0r_yP8F95e_h08dZlKxN9U2X7cO9A9vU0K-P_9jA'
  },
  supabase: {
    id: 'supabase',
    name: 'Supabase User Session',
    description: 'Authenticated user token with role, app metadata, and user UUID',
    secret: 'super_secret_jwt_signing_secret_99881122',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5enByb2plY3QiLCJyb2xlIjoiYXV0aGVudGljYXRlZCIsInVzZXJfbWV0YWRhdGEiOnsiZnVsbF9uYW1lIjoiQWxleCBSaXZlcmEiLCJhdmF0YXJfdXJsIjoiaHR0cHM6Ly9leGFtcGxlLmlvL2F2YXRhci5wbmcifSwiZXhwIjoxODAzMzk1MjAwLCJpYXQiOjE3NzI1NDkyMDB9.s7FvT_j_6O45e3cK2A1L9mP7qR5sT3uV1wX0yZ2aB4C'
  },
  expired: {
    id: 'expired',
    name: 'Expired Token (1999)',
    description: 'Expired authentication token demonstrating past timestamp audit',
    secret: 'test_secret',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyNDI2MjJ9.4pcPyMD09olqZaXYKcq4QveEIphIMSnTF0NIqr93ZcA'
  },
  vulnerableNone: {
    id: 'vulnerableNone',
    name: 'CVE-2015-9235 (alg: none)',
    description: 'Insecure token using algorithm none with stripped signature',
    secret: '',
    token: 'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJhZG1pbiIsInJvbGUiOiJzdXBlcmFkbWluIiwiaWF0IjoxNzcyNTQ5MjAwfQ.'
  }
};
