'use client';

import * as React from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { contactSchema, type ContactInput } from '@/lib/validation';

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success' }
  | { kind: 'error'; message: string };

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>({ kind: 'idle' });
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const formRef = React.useRef<HTMLFormElement>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setStatus({ kind: 'submitting' });

    const data = Object.fromEntries(
      new FormData(event.currentTarget),
    ) as Record<string, string>;

    // Client-side validation mirrors the server schema so users get instant
    // feedback. The server re-validates — never trust client output.
    const parsed = contactSchema.safeParse({
      ...data,
      context: typeof window !== 'undefined' ? window.location.href : undefined,
    });

    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      setStatus({ kind: 'idle' });
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const message =
          typeof body?.error === 'string'
            ? body.error
            : "Something went wrong. Please try again or email us directly.";
        setStatus({ kind: 'error', message });
        return;
      }

      setStatus({ kind: 'success' });
      formRef.current?.reset();
    } catch {
      setStatus({
        kind: 'error',
        message:
          'Network error. Check your connection or email hello@phibrain.com.',
      });
    }
  }

  if (status.kind === 'success') {
    return (
      <div className="rounded-2xl border border-brand/30 bg-brand/5 p-8 text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand/20 text-brand mb-4">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl font-semibold tracking-tight">
          Message received.
        </h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
          We read every message and reply within one business day. Talk soon.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-6"
          onClick={() => setStatus({ kind: 'idle' })}
        >
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="space-y-6"
      aria-label="Contact PhiBrain"
    >
      {/* Honeypot — visually hidden, never focused by users. Bots fill it. */}
      <div
        aria-hidden="true"
        className="absolute -left-[10000px] top-auto h-0 w-0 overflow-hidden"
      >
        <label htmlFor="website">Website (leave blank)</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            placeholder="Maya Idris"
          />
          {errors.name && (
            <p id="name-error" className="text-xs text-red-500">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="you@company.com"
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-red-500">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">Company (optional)</Label>
          <Input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={120}
            placeholder="Acme Co."
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="budget">Budget range</Label>
          <Select id="budget" name="budget" defaultValue="unsure">
            <option value="unsure">Not sure yet</option>
            <option value="<10k">Under $10k</option>
            <option value="10k-25k">$10k – $25k</option>
            <option value="25k-50k">$25k – $50k</option>
            <option value="50k-100k">$50k – $100k</option>
            <option value="100k+">$100k+</option>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Tell us about your project</Label>
        <Textarea
          id="message"
          name="message"
          required
          minLength={20}
          maxLength={4000}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          placeholder="The problem we're solving, who it's for, timeline, anything we should know…"
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-red-500">
            {errors.message}
          </p>
        )}
      </div>

      {status.kind === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-600 dark:text-red-300"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <p>{status.message}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <p className="text-xs text-muted-foreground">
          By submitting you agree to our privacy policy. We never share your
          info.
        </p>
        <Button
          type="submit"
          variant="brand"
          size="lg"
          disabled={status.kind === 'submitting'}
          className="min-w-[180px]"
        >
          {status.kind === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" /> Send message
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
