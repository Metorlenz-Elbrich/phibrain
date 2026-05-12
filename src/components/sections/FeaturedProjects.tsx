'use client';

import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Stagger, StaggerItem } from '@/components/animations/FadeIn';
import { projects } from '@/data/projects';

export function FeaturedProjects() {
  const featured = projects.slice(0, 3);

  return (
    <section id="work" className="section bg-muted/40 border-y border-border">
      <div className="container max-w-6xl">
        <div className="flex flex-col items-start gap-4 mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              Selected work
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
              Recent products we've{' '}
              <span className="gradient-text">helped ship</span>.
            </h2>
          </div>
          <Button asChild variant="outline" size="md">
            <Link href="/portfolio">
              View all work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <StaggerItem key={p.slug}>
              <Link
                href={`/portfolio#${p.slug}`}
                className="group block h-full"
              >
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="h-full rounded-2xl border border-border bg-background overflow-hidden shadow-card"
                >
                  <div
                    className="relative aspect-[5/4] overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${p.gradient[0]} 0%, ${p.gradient[1]} 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_60%)]" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-md">
                        {p.category}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white transition-transform group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                    <div className="absolute inset-x-6 bottom-6">
                      <span className="font-display text-white/90 text-3xl font-semibold tracking-tight drop-shadow-sm">
                        {p.shortName}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {p.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.tags.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="inline-block rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
