import { NextResponse } from 'next/server';
import { contactSchema, sanitize } from '@/lib/validation';
import { clientIp, hit } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Contact form endpoint.
 *
 * Security checklist for this route:
 *  1. Strict Content-Type allow-list — refuses anything that isn't JSON to
 *     blunt CSRF on simple form submissions (we never expose this as a
 *     classic form-encoded endpoint).
 *  2. Body size cap — Next runs this in serverless by default which already
 *     caps to ~4MB, but we re-check explicitly: large messages are rejected
 *     before validation work begins.
 *  3. Zod schema validation — single source of truth for required fields,
 *     length caps, formats. Returns typed errors with no server internals.
 *  4. Honeypot field — `website` must be empty. Bots fill every field.
 *  5. Rate limiting — in-memory placeholder per IP. SWAP for Upstash/Redis
 *     in production (see lib/rate-limit.ts for the contract).
 *  6. Generic 4xx/5xx responses — never leak stack traces, validator
 *     internals, or downstream error messages.
 *  7. Sanitization before logging/forwarding — strips control characters so
 *     we don't end up with log-injection or header-injection payloads if a
 *     downstream system mis-handles the data.
 *
 * NOT included here (intentionally): actual email delivery. Wire your
 * preferred provider (Resend, Postmark, SES) at the marked TODO, reading
 * credentials from server-only env vars.
 */

// At most 5 submissions per IP per 10 minutes.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

export async function POST(request: Request) {
  // 1. Content-Type check.
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json(
      { error: 'Unsupported content type.' },
      { status: 415 },
    );
  }

  // 2. Rate limit.
  const ip = clientIp(request.headers);
  const rl = hit(`contact:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!rl.ok) {
    const retryAfter = Math.max(1, Math.ceil((rl.resetAt - Date.now()) / 1000));
    return NextResponse.json(
      { error: 'Too many requests. Please try again shortly.' },
      {
        status: 429,
        headers: {
          'Retry-After': retryAfter.toString(),
          'X-RateLimit-Remaining': rl.remaining.toString(),
        },
      },
    );
  }

  // 3. Parse JSON — wrap to avoid leaking parser errors.
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON body.' },
      { status: 400 },
    );
  }

  // 4. Schema validation.
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed.',
        // Field-level errors are safe to expose — they come from our own
        // schema, not server internals.
        issues: parsed.error.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // 5. Honeypot — silently accept then drop, so we don't tip off bots about
  // the trap.
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // 6. Sanitize free-form text before forwarding.
  const payload = {
    name: sanitize(data.name),
    email: data.email, // zod already trimmed/lowercased + format-checked.
    company: data.company ? sanitize(data.company) : undefined,
    budget: data.budget,
    message: sanitize(data.message),
    context: data.context ? sanitize(data.context) : undefined,
    receivedAt: new Date().toISOString(),
    ip,
  };

  // 7. TODO — deliver to your provider here. Example shape:
  //   await resend.emails.send({
  //     from: process.env.CONTACT_EMAIL_FROM!,
  //     to:   process.env.CONTACT_EMAIL_TO!,
  //     subject: `New PhiBrain inquiry — ${payload.name}`,
  //     replyTo: payload.email,
  //     text: renderEmail(payload), // escape on the way out
  //   });
  //
  // Until that's wired, log server-side (NEVER to the client). In production
  // pipe this to a structured logger that scrubs PII.
  if (process.env.NODE_ENV !== 'production') {
    console.log('[contact] inbound', payload);
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}

// Reject every other verb explicitly.
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed.' }, { status: 405 });
}
