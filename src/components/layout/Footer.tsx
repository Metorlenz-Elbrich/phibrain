import Link from 'next/link';
import { Github, Linkedin, Twitter, Dribbble, Mail, ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { SITE, NAV_LINKS } from '@/lib/constants';

const services = [
  { label: 'Web development', href: '/services#web' },
  { label: 'Mobile development', href: '/services#mobile' },
  { label: 'UI/UX design', href: '/services#design' },
  { label: 'Cloud & DevOps', href: '/services#cloud' },
  { label: 'API integration', href: '/services#api' },
  { label: 'Maintenance', href: '/services#maintenance' },
];

const socials = [
  { Icon: Twitter, href: SITE.social.twitter, label: 'Twitter' },
  { Icon: Linkedin, href: SITE.social.linkedin, label: 'LinkedIn' },
  { Icon: Github, href: SITE.social.github, label: 'GitHub' },
  { Icon: Dribbble, href: SITE.social.dribbble, label: 'Dribbble' },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border bg-gradient-to-b from-background to-muted/40">
      <div className="container max-w-6xl py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <Logo className="text-xl" />
            <p className="text-muted-foreground max-w-md leading-relaxed">
              {SITE.description}
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-brand transition-colors group"
            >
              <Mail className="h-4 w-4" />
              {SITE.email}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-display font-semibold text-sm mb-4">Navigate</h4>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm mb-4">Services</h4>
              <ul className="space-y-2.5">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm mb-4">Studio</h4>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>{SITE.address}</li>
                <li>
                  <a
                    href={`tel:${SITE.phone.replace(/[^+\d]/g, '')}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {SITE.phone}
                  </a>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-foreground transition-colors"
                  >
                    Get a quote
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {SITE.name}. Crafted with intent.
          </p>
          <ul className="flex items-center gap-2">
            {socials.map(({ Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-anthracite-400 dark:hover:border-white/30 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex items-center gap-4 text-xs text-muted-foreground">
            <li>
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
