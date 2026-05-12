import { z } from 'zod';

/**
 * Server-side input schema for the contact form.
 *
 * Why Zod here:
 *  - Single source of truth for client + server validation (defense in depth).
 *  - `safeParse` returns a structured error we can serialize without leaking
 *    server internals to the client.
 *  - Length caps mitigate trivial DoS-via-large-payload before we touch any
 *    downstream provider (SMTP/Resend/CRM).
 *
 * Honeypot field (`website`) — bots fill every field by default, so any
 * non-empty value here flags the submission as automated. Real users never
 * see or fill this field (it is visually hidden + aria-hidden).
 */
export const contactSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(80, 'Name is too long'),
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Please enter a valid email')
    .max(254, 'Email is too long'),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  budget: z
    .enum(['<10k', '10k-25k', '25k-50k', '50k-100k', '100k+', 'unsure'])
    .optional(),
  message: z
    .string({ required_error: 'Message is required' })
    .trim()
    .min(20, 'Tell us a bit more (at least 20 characters)')
    .max(4000, 'Message is too long'),
  // Honeypot — must be empty.
  website: z.string().max(0).optional().or(z.literal('')),
  // Anti-replay: client renders the current page at submit time.
  context: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

/**
 * Defense-in-depth sanitization. Strips ASCII control characters (except
 * tab/newline/carriage-return) and trims. Use BEFORE persisting/forwarding —
 * never as a substitute for proper escaping at the rendering boundary
 * (React already escapes by default; emails should use a templating lib that
 * escapes HTML).
 */
export function sanitize(input: string): string {
  return input
    // eslint-disable-next-line no-control-regex
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim();
}
