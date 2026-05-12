'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GradientOrbs } from '@/components/animations/GradientOrbs';
import { GridBackdrop } from '@/components/animations/GridBackdrop';

const stats = [
  { value: '40+', label: 'Products shipped' },
  { value: '98%', label: 'Retention rate' },
  { value: '12', label: 'Countries served' },
  { value: '< 6 wk', label: 'Avg. time-to-MVP' },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32">
      <GridBackdrop />
      <GradientOrbs />

      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <Badge variant="brand" className="mb-6">
            <Sparkles className="h-3 w-3" />
            Studio · est. 2021
          </Badge>

          <h1 className="font-display text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] max-w-4xl">
            Software, designed like a{' '}
            <span className="gradient-text">product team</span> would —{' '}
            <span className="text-anthracite-900 dark:text-white">
              built like an engineering one.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            PhiBrain partners with founders and operators to ship premium web,
            mobile, and cloud products. We move from blank page to production
            with the speed of a startup and the rigor of a Big Tech team.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center gap-3">
            <Button asChild variant="brand" size="lg">
              <Link href="/contact">
                Start a project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/portfolio">See our work</Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand" />
              OWASP-aligned security
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-brand" />
              Core Web Vitals · 95+
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-brand" />
              Production-ready in 6 weeks
            </span>
          </div>
        </motion.div>

        {/* Floating preview card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-20 mx-auto max-w-5xl"
        >
          <div className="relative rounded-2xl border border-border glass-strong p-1.5 shadow-glow">
            <div className="rounded-xl overflow-hidden bg-gradient-to-br from-anthracite-900 via-anthracite-800 to-anthracite-900 aspect-[16/9] relative">
              {/* Pseudo browser chrome */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
                <span className="h-3 w-3 rounded-full bg-red-400/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                <span className="h-3 w-3 rounded-full bg-green-400/70" />
                <span className="ml-4 text-xs text-white/40 font-mono">
                  phibrain.studio / live
                </span>
              </div>
              <div className="grid grid-cols-12 gap-4 p-6 h-full">
                <div className="col-span-3 space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.08 }}
                      className="h-8 rounded-md bg-white/5"
                    />
                  ))}
                </div>
                <div className="col-span-9 space-y-3">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="h-32 rounded-lg bg-gradient-to-br from-brand/30 to-brand/5 border border-white/10 flex items-end p-4"
                  >
                    <div className="text-white/80 text-xs font-mono">
                      ◐ revenue · last 30 days
                    </div>
                  </motion.div>
                  <div className="grid grid-cols-3 gap-3">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 + i * 0.1 }}
                        className="h-24 rounded-lg bg-white/5 border border-white/10"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stat strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl border border-border bg-border overflow-hidden">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="bg-background px-6 py-6 text-center"
            >
              <div className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
                {s.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
