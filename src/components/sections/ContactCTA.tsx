import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeIn } from '@/components/animations/FadeIn';
import { SITE } from '@/lib/constants';

export function ContactCTA() {
  return (
    <section className="section">
      <div className="container max-w-6xl">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-background via-background to-brand/5 px-8 py-14 sm:px-12 sm:py-20 lg:px-16">
            <div
              aria-hidden="true"
              className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-anthracite-900/10 dark:bg-brand-700/20 blur-3xl"
            />

            <div className="relative max-w-3xl">
              <Badge variant="brand" className="mb-5">
                Let's build
              </Badge>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
                Have a product in mind?{' '}
                <span className="gradient-text">We'd love to hear it.</span>
              </h2>
              <p className="mt-5 text-muted-foreground max-w-xl leading-relaxed">
                Tell us about the problem, your timeline, and the constraints
                that matter. We'll come back within one business day with a
                no-fluff scope and a path forward.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <Button asChild variant="brand" size="lg">
                  <Link href="/contact">
                    Start the conversation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-brand transition-colors px-2"
                >
                  <Mail className="h-4 w-4" />
                  {SITE.email}
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
