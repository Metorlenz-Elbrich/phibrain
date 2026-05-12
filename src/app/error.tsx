'use client';

import { useEffect } from 'react';
import { RefreshCcw, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // In production, forward to an error tracker (Sentry / Datadog). Never
    // log raw error details to the page — `digest` is the safe correlation
    // id Next.js exposes.
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error(error);
    }
  }, [error]);

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 pt-32">
      <div className="max-w-md text-center">
        <p className="font-display text-sm uppercase tracking-[0.2em] text-brand mb-3">
          Something broke
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">
          That's on us.
        </h1>
        <p className="mt-3 text-muted-foreground">
          The page crashed mid-render. Our team has been notified. You can
          retry, or send us a quick note if it keeps happening.
        </p>
        {error.digest && (
          <p className="mt-3 text-xs font-mono text-muted-foreground">
            ref: {error.digest}
          </p>
        )}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button variant="brand" size="lg" onClick={reset}>
            <RefreshCcw className="h-4 w-4" />
            Try again
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="mailto:hello@phibrain.com">
              <Mail className="h-4 w-4" />
              Email us
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
