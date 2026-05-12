import Link from 'next/link';
import { ArrowRight, Compass, Target, Heart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeIn, Stagger, StaggerItem } from '@/components/animations/FadeIn';
import { GridBackdrop } from '@/components/animations/GridBackdrop';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About PhiBrain',
  description:
    'A studio of senior engineers, designers, and product thinkers — building software with intent.',
  path: '/about',
});

const values = [
  {
    icon: Compass,
    title: 'Clarity over cleverness',
    description:
      'We pick the boring solution if it ships. Cleverness is a tax on the next person who reads the code.',
  },
  {
    icon: Target,
    title: 'Outcomes over output',
    description:
      'We measure ourselves on retention and revenue, not story points. The dashboard exists to be useful.',
  },
  {
    icon: Heart,
    title: 'Craft is non-negotiable',
    description:
      'Animations have easings. Errors have empty states. The first scroll has been touched by a designer.',
  },
  {
    icon: Users,
    title: 'Partners, not vendors',
    description:
      "We say no to scope we can't defend. We say yes when we believe in the product.",
  },
];

const team = [
  {
    name: 'Maya Idris',
    role: 'Founder · Engineering',
    bio: 'Ex-Stripe. Builds platforms that scale before they have to.',
  },
  {
    name: 'Léo Marchetti',
    role: 'Design partner',
    bio: 'Ex-Airbnb. Lives in Figma, ships in Tailwind.',
  },
  {
    name: 'Adaeze Okeke',
    role: 'Mobile lead',
    bio: 'Two App Store features. Knows React Native and Swift equally well.',
  },
  {
    name: 'Tomás Riveros',
    role: 'Infra & security',
    bio: 'OSCP. SOC 2 Type II shepherded × 4.',
  },
  {
    name: 'Hina Park',
    role: 'Product strategy',
    bio: "PM turned operator. Says 'no' so we can say 'yes' to what matters.",
  },
  {
    name: 'Rune Solberg',
    role: 'Full-stack engineer',
    bio: 'Postgres whisperer. Will write the SQL by hand.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-20 lg:pt-44">
        <GridBackdrop />
        <div className="container max-w-6xl">
          <FadeIn className="max-w-4xl">
            <Badge variant="brand" className="mb-5">
              About
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-balance">
              A small studio for ambitious{' '}
              <span className="gradient-text">software products</span>.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              PhiBrain was founded in 2021 around a simple bet: the best
              software comes from small teams who care about the whole thing —
              from the first wireframe to the on-call rotation.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="section pt-0">
        <div className="container max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 items-start">
            <FadeIn className="space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                Our story
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We met building developer tools at a hyper-growth fintech in
                2018. Three painful re-platforms later, we'd seen enough to
                form a belief: the costliest mistakes weren't technical — they
                were the ones where engineering, design, and product were
                handed off across companies.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                PhiBrain exists to close that gap. We sit alongside founders
                and operators, take ownership of outcomes, and bring rigor to
                the parts that usually get cut — security, observability,
                accessibility, performance budgets.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Four years and forty-plus shipped products later, we're still
                fewer than fifteen people. That's by design.
              </p>
            </FadeIn>

            <Stagger className="grid grid-cols-2 gap-4">
              {[
                { value: '2021', label: 'Founded' },
                { value: '14', label: 'Engineers & designers' },
                { value: '40+', label: 'Products shipped' },
                { value: '$2.1B', label: 'Client ARR powered' },
              ].map((s) => (
                <StaggerItem key={s.label}>
                  <div className="rounded-2xl border border-border bg-card p-6">
                    <div className="font-display text-3xl font-semibold tracking-tight">
                      {s.value}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="section pt-0">
        <div className="container max-w-6xl">
          <Stagger className="grid gap-6 md:grid-cols-2">
            <StaggerItem>
              <div className="h-full rounded-2xl border border-border bg-gradient-to-br from-brand/5 to-transparent p-8 lg:p-10">
                <h3 className="font-display text-sm uppercase tracking-[0.2em] text-brand mb-4">
                  Vision
                </h3>
                <p className="font-display text-2xl lg:text-3xl font-semibold tracking-tight leading-snug">
                  A world where shipping premium software doesn't require a
                  hundred-person org.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border border-border bg-gradient-to-br from-anthracite-900/5 to-transparent p-8 lg:p-10">
                <h3 className="font-display text-sm uppercase tracking-[0.2em] text-anthracite-700 dark:text-white/70 mb-4">
                  Mission
                </h3>
                <p className="font-display text-2xl lg:text-3xl font-semibold tracking-tight leading-snug">
                  Be the team that ambitious operators want next to them when
                  it actually matters.
                </p>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Values */}
      <section className="section pt-0">
        <div className="container max-w-6xl">
          <FadeIn className="max-w-2xl mb-12">
            <Badge variant="brand" className="mb-4">
              Values
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
              The principles we hire and{' '}
              <span className="gradient-text">argue by</span>.
            </h2>
          </FadeIn>

          <Stagger className="grid gap-6 md:grid-cols-2">
            {values.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title}>
                <div className="flex gap-5 p-6 rounded-2xl border border-border hover:border-brand/40 hover:shadow-glow-sm transition-all">
                  <div className="shrink-0 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Team */}
      <section className="section pt-0">
        <div className="container max-w-6xl">
          <FadeIn className="max-w-2xl mb-12">
            <Badge variant="brand" className="mb-4">
              Team
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
              People who've{' '}
              <span className="gradient-text">shipped this before</span>.
            </h2>
          </FadeIn>

          <Stagger className="grid gap-px md:grid-cols-2 lg:grid-cols-3 bg-border rounded-2xl overflow-hidden border border-border">
            {team.map((p) => (
              <StaggerItem key={p.name}>
                <div className="bg-background p-7 h-full hover:bg-muted/40 transition-colors">
                  <div
                    aria-hidden="true"
                    className="h-14 w-14 rounded-full bg-gradient-to-br from-brand to-brand-700 mb-5 flex items-center justify-center text-white font-display font-semibold text-lg"
                  >
                    {p.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    {p.name}
                  </h3>
                  <p className="text-xs text-brand mt-1 font-medium uppercase tracking-wider">
                    {p.role}
                  </p>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                    {p.bio}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container max-w-6xl text-center">
          <FadeIn className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              Want to know more?
            </h2>
            <p className="text-muted-foreground">
              The fastest way to get a feel for how we work is a 30-minute call.
            </p>
            <Button asChild variant="brand" size="lg">
              <Link href="/contact">
                Book an intro
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
