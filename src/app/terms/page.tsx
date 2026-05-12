import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/constants';

export const metadata = buildMetadata({
  title: 'Terms of service',
  description: 'Terms governing use of the PhiBrain website.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <section className="pt-36 pb-24 lg:pt-44">
      <div className="container max-w-3xl space-y-8">
        <header className="space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
            Terms of service
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: {new Date().getFullYear()}
          </p>
        </header>

        <Section title="Use of this site">
          This site is provided "as is" for informational purposes. You agree
          not to attempt to disrupt the service, probe for vulnerabilities
          outside of a coordinated disclosure, or use the contact form for
          spam.
        </Section>

        <Section title="Engagement terms">
          The terms governing any paid engagement are set in a separate
          Master Services Agreement (MSA) and accompanying Statement of Work
          (SOW). Nothing on this site constitutes an offer or contract.
        </Section>

        <Section title="Intellectual property">
          The PhiBrain name, logo, and content on this site are the property
          of {SITE.name}. Case study content shown with permission of our
          clients.
        </Section>

        <Section title="Contact">
          {SITE.name} · {SITE.email}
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
