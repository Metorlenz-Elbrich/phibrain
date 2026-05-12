import { Badge } from '@/components/ui/badge';
import { FadeIn, Stagger, StaggerItem } from '@/components/animations/FadeIn';
import { GridBackdrop } from '@/components/animations/GridBackdrop';
import { projects } from '@/data/projects';
import { buildMetadata } from '@/lib/seo';
import { ArrowUpRight } from 'lucide-react';

export const metadata = buildMetadata({
  title: 'Work',
  description:
    'A selection of products PhiBrain has helped design, build, and operate.',
  path: '/portfolio',
});

export default function PortfolioPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-20 lg:pt-44">
        <GridBackdrop />
        <div className="container max-w-6xl">
          <FadeIn className="max-w-3xl">
            <Badge variant="brand" className="mb-5">
              Work
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-balance">
              Products we've{' '}
              <span className="gradient-text">designed, built</span>, and{' '}
              operated.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              A small selection of the public ones. Most of what we ship lives
              behind a login — happy to walk you through case studies on a call.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container max-w-6xl">
          <Stagger className="space-y-10 lg:space-y-16">
            {projects.map((p, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <StaggerItem key={p.slug}>
                  <article
                    id={p.slug}
                    className="grid gap-8 lg:grid-cols-12 lg:gap-10 items-center scroll-mt-32"
                  >
                    <div
                      className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}
                    >
                      <div
                        className="relative rounded-3xl aspect-[16/10] overflow-hidden border border-border shadow-card group"
                        style={{
                          background: `linear-gradient(135deg, ${p.gradient[0]} 0%, ${p.gradient[1]} 100%)`,
                        }}
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_60%)]" />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px]"
                        />
                        <div className="absolute inset-0 flex flex-col justify-between p-8 lg:p-12">
                          <div className="flex items-center justify-between">
                            <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-md">
                              {p.category}
                            </Badge>
                            <span className="text-white/60 text-xs font-mono">
                              {p.year}
                            </span>
                          </div>
                          <span className="font-display text-white text-5xl lg:text-6xl font-semibold tracking-tight">
                            {p.shortName}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-5 space-y-5 ${
                        reverse ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
                        <span>{p.category}</span>
                        <span>·</span>
                        <span>{p.year}</span>
                      </div>
                      <h2 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight leading-tight">
                        {p.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        {p.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="inline-block rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <dl className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                        {p.metrics.map((m) => (
                          <div key={m.label}>
                            <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                              {m.label}
                            </dt>
                            <dd className="font-display text-lg font-semibold tracking-tight mt-1">
                              {m.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container max-w-6xl">
          <div className="rounded-3xl border border-border p-10 lg:p-14 text-center bg-gradient-to-br from-background to-brand/5">
            <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight">
              Want the deeper case studies?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              We share architecture diagrams, retros, and metrics under NDA.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 font-medium text-brand hover:text-brand-600 transition-colors"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
