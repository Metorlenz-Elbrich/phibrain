export const SITE = {
  name: 'PhiBrain',
  tagline: 'Premium software studio for ambitious products',
  description:
    'PhiBrain is a software development studio crafting modern web, mobile, and cloud-native products. We help startups and enterprises ship faster, scale further, and look exceptional doing it.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://phibrain.com',
  email: 'hello@phibrain.com',
  phone: '+1 (555) 010-4242',
  address: '142 Innovation Way, San Francisco, CA',
  social: {
    twitter: 'https://twitter.com/phibrain',
    linkedin: 'https://linkedin.com/company/phibrain',
    github: 'https://github.com/phibraininc',
    dribbble: 'https://dribbble.com/phibrain',
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Work' },
  { href: '/contact', label: 'Contact' },
] as const;
