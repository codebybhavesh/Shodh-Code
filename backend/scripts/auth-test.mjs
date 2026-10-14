/**
 * auth-test.mjs  –  Full auth flow verification for ShodhCode
 * Tests: register, duplicate register, validation, login, wrong pass, bad email, /me, logout
 */

const BASE = 'http://localhost:5000/api';
const TS   = Date.now();
const TEST_EMAIL = `authtest_${TS}@shodhcode.test`;
const TEST_PASS  = 'SecurePass@123';
const TEST_USER  = `tester_${TS}`;

let PASS = 0, FAIL = 0, token = null;

function ok(label)   { PASS++; console.log(`  ✅  ${label}`); }
function fail(label, detail) { FAIL++; console.error(`  ❌  ${label}`); if (detail) console.error(`       → ${detail}`); }

async function api(path, { method='GET', body, auth } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) headers['Authorization'] = `Bearer ${auth}`;
  const res = await fetch(`${BASE}${path}`, {
    method, headers, body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch {}
  return { status: res.status, data };
}

async function run() {
  console.log('\n══════════════════════════════════════════');
  console.log('  ShodhCode Auth Functionality Tests');
  console.log('══════════════════════════════════════════\n');

  /* ── 1. Health check ─────────────────────────────────────── */
  console.log('── 1. Health Check ──');
  const h = await api('/health');
  h.status === 200 && h.data?.status === 'ok'
    ? ok('GET /api/health → 200 ok')
    : fail('Health check', JSON.stringify(h.data));

  /* ── 2. Register (valid new user) ────────────────────────── */
  console.log('\n── 2. Register (valid) ──');
  const r1 = await api('/auth/register', {
    method: 'POST',
    body: { username: TEST_USER, email: TEST_EMAIL, password: TEST_PASS },
  });
  if (r1.status === 201 && r1.data?.token && r1.data?.user) {
    ok(`Register → 201, token received, user: ${r1.data.user.username}`);
    token = r1.data.token;
  } else {
    fail('Register valid user', `status=${r1.status} body=${JSON.stringify(r1.data)}`);
  }

  /* ── 3. Register duplicate email ────────────────────────── */
  console.log('\n── 3. Register duplicate email ──');
  const r2 = await api('/auth/register', {
    method: 'POST',
    body: { username: `other_${TS}`, email: TEST_EMAIL, password: TEST_PASS },
  });
  r2.status === 409 || r2.status === 422 || r2.status === 400
    ? ok(`Duplicate email → ${r2.status} (correctly rejected)`)
    : fail('Duplicate email should be rejected', `got ${r2.status}: ${JSON.stringify(r2.data)}`);

  /* ── 4. Register with too-short username ─────────────────── */
  console.log('\n── 4. Register validation (short username) ──');
  const r3 = await api('/auth/register', {
    method: 'POST',
    body: { username: 'ab', email: `ab_${TS}@test.com`, password: TEST_PASS },
  });
  r3.status === 422 || r3.status === 400
    ? ok(`Short username → ${r3.status} (validation error)`)
    : fail('Short username should fail validation', `got ${r3.status}`);

  /* ── 5. Register with too-short password ─────────────────── */
  console.log('\n── 5. Register validation (short password) ──');
  const r4 = await api('/auth/register', {
    method: 'POST',
    body: { username: `valid_${TS}`, email: `valid_${TS}@test.com`, password: '123' },
  });
  r4.status === 422 || r4.status === 400
    ? ok(`Short password → ${r4.status} (validation error)`)
    : fail('Short password should fail validation', `got ${r4.status}`);

  /* ── 6. Login (correct credentials) ─────────────────────── */
  console.log('\n── 6. Login (correct credentials) ──');
  const l1 = await api('/auth/login', {
    method: 'POST',
    body: { email: TEST_EMAIL, password: TEST_PASS },
  });
  if (l1.status === 200 && l1.data?.token && l1.data?.user) {
    ok(`Login → 200, token received, user: ${l1.data.user.username}`);
    token = l1.data.token; // refresh token
  } else {
    fail('Login with correct credentials', `status=${l1.status} body=${JSON.stringify(l1.data)}`);
  }

  /* ── 7. Login with wrong password ────────────────────────── */
  console.log('\n── 7. Login (wrong password) ──');
  const l2 = await api('/auth/login', {
    method: 'POST',
    body: { email: TEST_EMAIL, password: 'WrongPass!999' },
  });
  l2.status === 401 || l2.status === 400
    ? ok(`Wrong password → ${l2.status} (rejected)`)
    : fail('Wrong password should be rejected', `got ${l2.status}: ${JSON.stringify(l2.data)}`);

  /* ── 8. Login with non-existent email ────────────────────── */
  console.log('\n── 8. Login (non-existent email) ──');
  const l3 = await api('/auth/login', {
    method: 'POST',
    body: { email: 'ghost@shodhcode.com', password: TEST_PASS },
  });
  l3.status === 401 || l3.status === 404 || l3.status === 400
    ? ok(`Non-existent email → ${l3.status} (rejected)`)
    : fail('Non-existent email should be rejected', `got ${l3.status}: ${JSON.stringify(l3.data)}`);

  /* ── 9. Login with invalid email format ──────────────────── */
  console.log('\n── 9. Login (invalid email format) ──');
  const l4 = await api('/auth/login', {
    method: 'POST',
    body: { email: 'notanemail', password: TEST_PASS },
  });
  l4.status === 422 || l4.status === 400
    ? ok(`Invalid email format → ${l4.status} (validation)`)
    : fail('Invalid email format should fail validation', `got ${l4.status}`);

  /* ── 10. Authenticated /users/me ─────────────────────────── */
  console.log('\n── 10. GET /users/me (with valid token) ──');
  const me = await api('/users/me', { auth: token });
  if (me.status === 200 && me.data?.email === TEST_EMAIL) {
    ok(`/users/me → 200, email matches: ${me.data.email}`);
  } else {
    fail('/users/me with valid token', `status=${me.status} body=${JSON.stringify(me.data)}`);
  }

  /* ── 11. Unauthenticated /users/me ──────────────────────── */
  console.log('\n── 11. GET /users/me (no token) ──');
  const me2 = await api('/users/me');
  me2.status === 401
    ? ok('/users/me without token → 401 (protected)')
    : fail('/users/me without token should be 401', `got ${me2.status}`);

  /* ── 12. Fake/tampered JWT ───────────────────────────────── */
  console.log('\n── 12. GET /users/me (fake token) ──');
  const me3 = await api('/users/me', { auth: 'fake.jwt.token' });
  me3.status === 401
    ? ok('/users/me with fake token → 401 (rejected)')
    : fail('Fake token should be rejected', `got ${me3.status}`);

  /* ── 13. Logout ──────────────────────────────────────────── */
  console.log('\n── 13. POST /auth/logout ──');
  const lo = await api('/auth/logout', { method: 'POST', auth: token });
  lo.status === 200 || lo.status === 204
    ? ok(`Logout → ${lo.status}`)
    : fail('Logout', `status=${lo.status} body=${JSON.stringify(lo.data)}`);

  /* ── Admin login test ────────────────────────────────────── */
  console.log('\n── 14. Admin login ──');
  const admin = await api('/auth/login', {
    method: 'POST',
    body: { email: 'admin@shodhcode.com', password: 'Admin@Shodh2024!' },
  });
  if (admin.status === 200 && admin.data?.user?.role === 'admin') {
    ok(`Admin login → 200, role=admin ✓`);
  } else {
    fail('Admin login', `status=${admin.status} body=${JSON.stringify(admin.data)}`);
  }

  /* ── Summary ─────────────────────────────────────────────── */
  console.log('\n══════════════════════════════════════════');
  console.log(`  Results: ${PASS} passed, ${FAIL} failed`);
  console.log('══════════════════════════════════════════\n');

  process.exit(FAIL > 0 ? 1 : 0);
}

run().catch(e => { console.error('Test runner crashed:', e); process.exit(1); });
