'use client';

import { Quote, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Stagger, StaggerItem } from '@/components/animations/FadeIn';

const testimonials = [
  {
    quote:
      'PhiBrain delivered an entire fintech dashboard in seven weeks — and made it feel like Linear. Our churn dropped 18% in the first quarter post-launch.',
    name: 'Amélie Tran',
    role: 'Co-founder & CEO',
    company: 'Ledgerly',
  },
  {
    quote:
      'They went deep on our domain instead of just shipping screens. The architecture decisions they argued for are still paying dividends two years in.',
    name: 'Daniel Okafor',
    role: 'VP Engineering',
    company: 'Northwind Health',
  },
  {
    quote:
      'Premium design, ruthless execution, and a security posture we could actually defend in a SOC 2 audit. Rare combination.',
    name: 'Priya Anand',
    role: 'Head of Product',
    company: 'Cargosmith',
  },
];

export function Testimonials() {
  return (
    <section className="section">
      <div className="container max-w-6xl">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <Badge variant="brand" className="mb-4">
            Word of mouth
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
            The teams we partner with{' '}
            <span className="gradient-text">come back</span>.
          </h2>
        </div>

        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="h-full rounded-2xl border border-border bg-background p-7 shadow-card flex flex-col gap-6 hover:border-brand/40 hover:shadow-glow-sm transition-all">
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-brand" />
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-brand text-brand"
                      />
                    ))}
                  </div>
                </div>
                <blockquote className="text-foreground/90 leading-relaxed text-[15px]">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-auto pt-4 border-t border-border">
                  <div className="font-display font-semibold text-sm">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {t.role} · {t.company}
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
