'use client';

import Link from 'next/link';
import {
  Code2,
  Smartphone,
  Palette,
  Cloud,
  Plug,
  LifeBuoy,
  ArrowUpRight,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Stagger, StaggerItem } from '@/components/animations/FadeIn';

const services = [
  {
    icon: Code2,
    title: 'Web development',
    description:
      'Next.js, React, and TypeScript foundations. From marketing sites to multi-tenant SaaS platforms.',
    href: '/services#web',
  },
  {
    icon: Smartphone,
    title: 'Mobile development',
    description:
      'React Native and native Swift / Kotlin. One team, two stores, shared design system.',
    href: '/services#mobile',
  },
  {
    icon: Palette,
    title: 'UI/UX design',
    description:
      'Research-led product design. Wireframes, prototypes, and shippable design systems.',
    href: '/services#design',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description:
      'AWS, Vercel, GCP. IaC, CI/CD, observability — production from day one.',
    href: '/services#cloud',
  },
  {
    icon: Plug,
    title: 'API integration',
    description:
      'Stripe, Twilio, Auth0, OpenAI. Custom REST/GraphQL services with strict typing.',
    href: '/services#api',
  },
  {
    icon: LifeBuoy,
    title: 'Maintenance & support',
    description:
      'SLAs, monitoring, on-call rotations. Your product keeps growing after launch.',
    href: '/services#maintenance',
  },
];

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container max-w-6xl">
        <div className="flex flex-col items-start gap-4 mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Badge variant="brand" className="mb-4">
              What we do
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
              Six capabilities. One{' '}
              <span className="gradient-text">cohesive team</span>.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground leading-relaxed">
            We bring product strategy, design, engineering, and ops under a
            single roof — so handoffs don't slow you down.
          </p>
        </div>

        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description, href }) => (
            <StaggerItem key={title}>
              <Link href={href} className="group block h-full">
                <Card className="h-full p-2 hover:border-brand/40 hover:shadow-glow-sm hover:-translate-y-1">
                  <CardHeader className="space-y-5">
                    <div className="flex items-start justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-xl">{title}</CardTitle>
                      <CardDescription>{description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
