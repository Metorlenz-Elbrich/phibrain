import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Security middleware.
 *
 * Sets defense-in-depth HTTP response headers on every request:
 *  - Strict Content-Security-Policy (CSP) with a per-request nonce. Inline
 *    scripts injected by Next.js (e.g. the runtime bootstrap) are allowed only
 *    when carrying this nonce, blocking attacker-injected inline payloads.
 *  - HSTS to force HTTPS once the site is served from production.
 *  - X-Frame-Options + frame-ancestors to mitigate clickjacking.
 *  - X-Content-Type-Options to disable MIME sniffing.
 *  - Referrer-Policy to limit data leakage to third parties.
 *  - Permissions-Policy to disable powerful APIs we do not use.
 *  - Cross-Origin-Opener-Policy / Cross-Origin-Resource-Policy for isolation.
 *
 * Bot/abuse rate limiting should be enforced at the edge (Vercel / WAF /
 * upstash-ratelimit). See app/api/contact/route.ts for a per-IP token bucket
 * placeholder.
 */
export function middleware(request: NextRequest) {
  const nonce = generateNonce();
  const isDev = process.env.NODE_ENV !== 'production';

  // Pass nonce through to Server Components so they can render <Script nonce=...>.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  const csp = [
    `default-src 'self'`,
    // 'strict-dynamic' lets nonce'd scripts load further scripts; we keep
    // 'unsafe-eval' only in dev because Next.js HMR needs it.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' ${
      isDev ? "'unsafe-eval'" : ''
    }`,
    // Tailwind injects inline styles at build time; 'unsafe-inline' on styles
    // is the accepted tradeoff (styles cannot run JS).
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: https:`,
    `font-src 'self' data:`,
    `connect-src 'self' ${isDev ? 'ws: wss:' : ''}`,
    `frame-ancestors 'none'`,
    `form-action 'self'`,
    `base-uri 'self'`,
    `object-src 'none'`,
    `upgrade-insecure-requests`,
  ]
    .filter(Boolean)
    .join('; ');

  response.headers.set('Content-Security-Policy', csp);
  response.headers.set('x-nonce', nonce);
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()',
  );
  response.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  response.headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  response.headers.set('X-DNS-Prefetch-Control', 'on');

  if (!isDev) {
    response.headers.set(
      'Strict-Transport-Security',
      'max-age=63072000; includeSubDomains; preload',
    );
  }

  return response;
}

/**
 * Cryptographically random nonce (base64, 16 bytes).
 * Uses Web Crypto so it works in the Edge runtime.
 */
function generateNonce(): string {
  const arr = new Uint8Array(16);
  crypto.getRandomValues(arr);
  let bin = '';
  for (const b of arr) bin += String.fromCharCode(b);
  return typeof btoa !== 'undefined'
    ? btoa(bin)
    : Buffer.from(bin, 'binary').toString('base64');
}

export const config = {
  // Apply to all routes except Next.js internals and static assets.
  matcher: [
    {
      source:
        '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)',
    },
  ],
};
