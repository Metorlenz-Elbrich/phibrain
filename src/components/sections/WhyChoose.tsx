import {
  Sparkles,
  ShieldCheck,
  Gauge,
  Users,
  Layers,
  GitBranch,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FadeIn, Stagger, StaggerItem } from '@/components/animations/FadeIn';

const reasons = [
  {
    icon: Sparkles,
    title: 'Senior-only team',
    description:
      'No juniors learning on your budget. Every contributor has shipped products end-to-end.',
  },
  {
    icon: ShieldCheck,
    title: 'Security by default',
    description:
      'OWASP-aligned reviews, SCA in CI, threat modeling for anything touching auth or payments.',
  },
  {
    icon: Gauge,
    title: 'Performance-first',
    description:
      'Real-user metrics over lab scores. Targets: LCP < 1.5s, INP < 200ms, CLS < 0.05.',
  },
  {
    icon: Users,
    title: 'Embedded, not handed off',
    description:
      'We sit in your Slack, your Linear, your standups. Your team grows with ours.',
  },
  {
    icon: Layers,
    title: 'Design systems that last',
    description:
      'Token-based, accessible, and versioned. They survive your next pivot.',
  },
  {
    icon: GitBranch,
    title: 'You own everything',
    description:
      'Source, infra, design files, decisions. No lock-in, no surprise dependencies.',
  },
];

export function WhyChoose() {
  return (
    <section className="section bg-anthracite-950 text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_top,rgba(41,171,226,0.25),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="container max-w-6xl relative">
        <FadeIn className="max-w-3xl">
          <Badge variant="outline" className="border-white/20 text-white/80 mb-4">
            Why PhiBrain
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
            Premium isn't a finish.{' '}
            <span className="text-brand-300">It's a process.</span>
          </h2>
          <p className="mt-6 text-white/70 max-w-2xl leading-relaxed">
            We treat your product like a product — with discovery, principles,
            and trade-offs documented. Here's what that buys you.
          </p>
        </FadeIn>

        <Stagger className="mt-16 grid gap-px md:grid-cols-2 lg:grid-cols-3 bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {reasons.map(({ icon: Icon, title, description }) => (
            <StaggerItem key={title}>
              <div className="bg-anthracite-950 p-8 h-full hover:bg-anthracite-900 transition-colors group">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand-300 mb-5 group-hover:bg-brand group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold tracking-tight mb-2">
                  {title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
