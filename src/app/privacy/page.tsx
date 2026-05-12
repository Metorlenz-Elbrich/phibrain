import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/constants';

export const metadata = buildMetadata({
  title: 'Privacy policy',
  description: 'How PhiBrain collects, uses, and protects your data.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <section className="pt-36 pb-24 lg:pt-44">
      <div className="container max-w-3xl space-y-8">
        <header className="space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
            Privacy policy
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: {new Date().getFullYear()}
          </p>
        </header>

        <Section title="What we collect">
          When you contact us via the form on this site we collect the
          information you submit (name, email, company, message). When you
          browse, our hosting provider may log standard request metadata for
          security and performance (IP, user-agent, timestamps).
        </Section>

        <Section title="How we use it">
          To respond to your inquiry, deliver our services, and operate the
          site safely. We do not sell or rent personal data. We do not run
          advertising trackers on this site.
        </Section>

        <Section title="Retention">
          Inquiry emails are retained for as long as we have an active
          relationship, then deleted. Server logs are retained for up to 30
          days for security investigation.
        </Section>

        <Section title="Your rights">
          You may request access, correction, or deletion of your data by
          emailing{' '}
          <a className="text-brand hover:underline" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          .
        </Section>

        <Section title="Contact">
          {SITE.name} · {SITE.address} · {SITE.email}
        </Section>
      </div>
    </section>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-semibold tracking-tight">
        {title}
      </h2>
      <p className="text-muted-foreground leading-relaxed">{children}</p>
    </section>
  );
}
