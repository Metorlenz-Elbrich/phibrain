import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import { ContactForm } from '@/components/sections/ContactForm';
import { Badge } from '@/components/ui/badge';
import { FadeIn } from '@/components/animations/FadeIn';
import { GridBackdrop } from '@/components/animations/GridBackdrop';
import { SITE } from '@/lib/constants';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact',
  description:
    'Get in touch with PhiBrain. We reply within one business day.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-24 lg:pt-44">
      <GridBackdrop />
      <div className="container max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5 space-y-8">
            <div>
              <Badge variant="brand" className="mb-5">
                Let's talk
              </Badge>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-balance">
                Tell us about your{' '}
                <span className="gradient-text">project</span>.
              </h1>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                The more concrete, the better. We'll come back with honest
                feedback, a scope we believe in, and a path forward — usually
                within one business day.
              </p>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    Email
                  </div>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-sm font-medium hover:text-brand transition-colors"
                  >
                    {SITE.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    Phone
                  </div>
                  <a
                    href={`tel:${SITE.phone.replace(/[^+\d]/g, '')}`}
                    className="text-sm font-medium hover:text-brand transition-colors"
                  >
                    {SITE.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    Studio
                  </div>
                  <p className="text-sm font-medium">{SITE.address}</p>
                </div>
              </li>
            </ul>

            <div className="rounded-2xl overflow-hidden border border-border aspect-[4/3] relative bg-gradient-to-br from-anthracite-100 to-anthracite-200 dark:from-anthracite-900 dark:to-anthracite-950">
              {/* Map placeholder — swap for an embedded provider when ready.
                  We deliberately avoid loading a third-party iframe by
                  default (privacy + CSP frame-src). */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.6)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.6)_1px,transparent_1px)] [background-size:32px_32px]"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-glow mb-3 animate-pulse-slow">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <p className="font-display text-sm font-semibold">
                    {SITE.address}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    By appointment only
                  </p>
                </div>
              </div>
            </div>

            <ul className="flex items-center gap-2 pt-2">
              {[
                { Icon: Twitter, href: SITE.social.twitter, label: 'Twitter' },
                { Icon: Linkedin, href: SITE.social.linkedin, label: 'LinkedIn' },
                { Icon: Github, href: SITE.social.github, label: 'GitHub' },
              ].map(({ Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-anthracite-400 dark:hover:border-white/30 transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={0.1}>
            <div className="rounded-3xl border border-border bg-card shadow-card p-6 sm:p-8 lg:p-10 relative">
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
