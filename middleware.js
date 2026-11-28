// Browser login popup (HTTP Basic Auth) for the whole site.
// Credentials come from Vercel environment variables, never from this file:
//   BASIC_AUTH_USER      – the username
//   BASIC_AUTH_PASSWORD  – the password
// If either variable is missing the site stays locked (fail closed), so it is
// never exposed by mistake. To remove protection, delete this file and redeploy.

const REALM = 'AB Group Home Cleaning Services';

function safeEqual(a, b) {
  // constant-time comparison so the password can't be guessed by timing
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

function unauthorized(message) {
  return new Response(message, {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export default function middleware(request) {
  const user = process.env.BASIC_AUTH_USER;
  const pass = process.env.BASIC_AUTH_PASSWORD;

  if (!user || !pass) {
    return new Response('Site protection is not configured yet.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  const header = request.headers.get('authorization') || '';
  const [scheme, encoded] = header.split(' ');
  if (scheme !== 'Basic' || !encoded) return unauthorized('Login required.');

  let decoded = '';
  try {
    decoded = new TextDecoder().decode(Uint8Array.from(atob(encoded), c => c.charCodeAt(0)));
  } catch {
    return unauthorized('Login required.');
  }
  const sep = decoded.indexOf(':');
  const givenUser = sep >= 0 ? decoded.slice(0, sep) : '';
  const givenPass = sep >= 0 ? decoded.slice(sep + 1) : '';

  if (safeEqual(givenUser, user) && safeEqual(givenPass, pass)) {
    return; // correct login: continue to the site
  }
  return unauthorized('Incorrect username or password.');
}
