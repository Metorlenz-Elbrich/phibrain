import { Marquee } from '@/components/animations/Marquee';
import { FadeIn } from '@/components/animations/FadeIn';

const stack = [
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'Tailwind',
  'PostgreSQL',
  'Prisma',
  'tRPC',
  'GraphQL',
  'AWS',
  'Vercel',
  'GCP',
  'Docker',
  'Kubernetes',
  'Terraform',
  'Stripe',
  'Auth0',
  'Sentry',
  'Datadog',
  'Figma',
];

export function TechStack() {
  return (
    <section className="section pt-0">
      <div className="container max-w-6xl">
        <FadeIn className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Pragmatic, modern, boring-in-the-good-way
          </p>
        </FadeIn>

        <Marquee speed={40} className="py-6">
          {stack.map((tech) => (
            <div
              key={tech}
              className="flex items-center gap-3 text-xl md:text-2xl font-display font-medium text-muted-foreground/70 hover:text-foreground transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {tech}
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
