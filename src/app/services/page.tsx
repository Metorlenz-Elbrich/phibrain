import Link from 'next/link';
import {
  Code2,
  Smartphone,
  Palette,
  Cloud,
  Plug,
  LifeBuoy,
  Check,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeIn, Stagger, StaggerItem } from '@/components/animations/FadeIn';
import { GridBackdrop } from '@/components/animations/GridBackdrop';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Services',
  description:
    'Web, mobile, design, cloud, integrations, and ongoing support — six capabilities, one team.',
  path: '/services',
});

const services = [
  {
    id: 'web',
    icon: Code2,
    title: 'Web development',
    summary:
      'Next.js, React, and TypeScript foundations for marketing sites, dashboards, and multi-tenant SaaS.',
    bullets: [
      'App Router + Server Components',
      'Edge-rendered, CDN-cached',
      'Type-safe APIs (tRPC / GraphQL)',
      'Postgres + Prisma + zod schemas',
    ],
    deliverable: 'A production app deployed to Vercel within 6–10 weeks.',
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Mobile development',
    summary:
      'React Native and native Swift / Kotlin. Shared design system, two stores, one codebase where it makes sense.',
    bullets: [
      'iOS & Android from day one',
      'Offline-first sync where it matters',
      'Push, deep links, store deployment',
      'Crash-free target ≥ 99.5%',
    ],
    deliverable: 'TestFlight + Play Store internal track in 4 weeks.',
  },
  {
    id: 'design',
    icon: Palette,
    title: 'UI/UX design',
    summary:
      'Research-led product design — wireframes, prototypes, and shippable design systems.',
    bullets: [
      'Discovery interviews & flows',
      'High-fidelity prototypes in Figma',
      'Accessible-by-default components',
      'Tokens that survive your next pivot',
    ],
    deliverable: 'A design system ready for engineers to consume.',
  },
  {
    id: 'cloud',
    icon: Cloud,
    title: 'Cloud & DevOps',
    summary:
      'AWS, Vercel, GCP. Infrastructure as code, CI/CD pipelines, observability, and on-call playbooks.',
    bullets: [
      'Terraform / Pulumi from day one',
      'GitHub Actions / GitLab pipelines',
      'OpenTelemetry + Datadog / Grafana',
      'Cost guardrails & budgets',
    ],
    deliverable: 'A boring infrastructure you can sleep through.',
  },
  {
    id: 'api',
    icon: Plug,
    title: 'API integration',
    summary:
      'Stripe, Twilio, Auth0, OpenAI, internal partners. Custom REST/GraphQL services with strict typing.',
    bullets: [
      'Webhooks with replay & dead-letter',
      'Idempotency keys & retries',
      'OpenAPI / Zod-typed clients',
      'Rate-limit + circuit breakers',
    ],
    deliverable: 'Integrations that survive vendor outages.',
  },
  {
    id: 'maintenance',
    icon: LifeBuoy,
    title: 'Maintenance & support',
    summary:
      'SLAs, monitoring, on-call rotations. Your product keeps growing after launch — we help it do so calmly.',
    bullets: [
      'Defined SLAs (P0 → P3)',
      'Monthly dependency & security audits',
      'Quarterly performance reviews',
      'Roadmap pairing with your team',
    ],
    deliverable: 'A team you can lean on for years, not weeks.',
  },
];

const process = [
  {
    step: '01',
    title: 'Discover',
    description:
      'A focused two-week sprint. We interview users, audit existing systems, and align on what success looks like.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'High-fidelity prototypes you can hand to investors. Accessibility, edge cases, and empty states from the start.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Weekly demos. Working software in production within the first month. We deploy from day one.',
  },
  {
    step: '04',
    title: 'Operate',
    description:
      'Monitoring, on-call, and a roadmap of improvements. We stay as long as you need us.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-20 lg:pt-44">
        <GridBackdrop />
        <div className="container max-w-6xl">
          <FadeIn className="max-w-3xl">
            <Badge variant="brand" className="mb-5">
              Services
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-balance">
              Six capabilities,{' '}
              <span className="gradient-text">one team</span>, zero handoffs.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Every engagement starts with the same question: what does
              "shipped" actually look like? Then we build backward from there.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container max-w-6xl">
          <Stagger className="grid gap-px md:grid-cols-2 bg-border rounded-3xl overflow-hidden border border-border">
            {services.map(
              ({ id, icon: Icon, title, summary, bullets, deliverable }) => (
                <StaggerItem key={id}>
                  <article
                    id={id}
                    className="bg-background p-8 lg:p-10 h-full flex flex-col gap-6 scroll-mt-32 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">
                        / {id}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h2 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight">
                        {title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        {summary}
                      </p>
                    </div>

                    <ul className="space-y-2.5 mt-2">
                      {bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-sm">
                          <Check className="h-4 w-4 text-brand mt-0.5 shrink-0" />
                          <span className="text-foreground/90">{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-4 border-t border-border">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                        Typical outcome
                      </p>
                      <p className="text-sm text-foreground/90">{deliverable}</p>
                    </div>
                  </article>
                </StaggerItem>
              ),
            )}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-6xl">
          <FadeIn className="max-w-2xl mb-12">
            <Badge variant="brand" className="mb-4">
              How we work
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
              Four phases.{' '}
              <span className="gradient-text">No surprises</span>.
            </h2>
          </FadeIn>

          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map(({ step, title, description }) => (
              <StaggerItem key={step}>
                <div className="relative h-full rounded-2xl border border-border bg-card p-7 hover:border-brand/40 transition-colors">
                  <span className="font-display text-4xl font-semibold text-brand/30">
                    {step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container max-w-6xl">
          <FadeIn className="rounded-3xl bg-anthracite-950 text-white p-10 lg:p-14 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight leading-tight">
                  Not sure which service fits? <br />
                  Let's figure it out together.
                </h2>
              </div>
              <Button asChild variant="brand" size="lg">
                <Link href="/contact">
                  Book an intro call
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
