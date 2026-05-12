export interface Project {
  slug: string;
  title: string;
  shortName: string;
  category: 'Web' | 'Mobile' | 'SaaS' | 'Fintech' | 'Healthcare';
  summary: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  gradient: [string, string];
  year: string;
}

export const projects: Project[] = [
  {
    slug: 'helix-realty',
    title: 'Helix Realty — modern real-estate platform',
    shortName: 'Helix',
    category: 'Web',
    summary:
      'A property search and management platform with map-based discovery, instant tours, and a broker CRM.',
    description:
      'A two-sided real-estate platform serving 14 metros. Buyers get map-based discovery, saved searches, and instant video tours. Brokers get a CRM, lead routing, and a listing CMS. Built on Next.js + Postgres with Mapbox and a custom ranking model.',
    tags: ['Next.js', 'Mapbox', 'PostGIS', 'Stripe'],
    metrics: [
      { label: 'Listings indexed', value: '180k' },
      { label: 'Avg. search latency', value: '78ms' },
      { label: 'Tour bookings/mo', value: '4.2k' },
    ],
    gradient: ['#1d8cba', '#29abe2'],
    year: '2025',
  },
  {
    slug: 'shopstream',
    title: 'ShopStream — headless commerce',
    shortName: 'ShopStream',
    category: 'SaaS',
    summary:
      'A headless e-commerce engine with edge-rendered storefronts, multi-currency checkout, and a unified ops console.',
    description:
      'A headless commerce stack powering 60+ DTC brands. Edge-rendered storefronts, multi-currency checkout, inventory sync across Shopify/WooCommerce, and a single ops console. 99.99% uptime on Black Friday.',
    tags: ['Edge', 'Stripe', 'tRPC', 'Redis'],
    metrics: [
      { label: 'Brands live', value: '60+' },
      { label: 'BFCM uptime', value: '99.99%' },
      { label: 'P95 TTFB', value: '92ms' },
    ],
    gradient: ['#3c3c3c', '#1d8cba'],
    year: '2024',
  },
  {
    slug: 'ledgerly',
    title: 'Ledgerly — fintech operator dashboard',
    shortName: 'Ledgerly',
    category: 'Fintech',
    summary:
      'A finance ops console for treasury teams. Cash positioning, FX exposure, and approval workflows.',
    description:
      'A treasury management console used by finance teams at 30+ scale-ups. Real-time cash positioning, FX exposure modeling, and multi-step approvals with SOC 2 audit trails. WebSocket-driven, fully keyboard-navigable.',
    tags: ['React', 'WebSockets', 'Postgres', 'SOC 2'],
    metrics: [
      { label: 'Daily transactions', value: '$48M' },
      { label: 'Audit findings', value: '0' },
      { label: 'Time saved/wk', value: '11h' },
    ],
    gradient: ['#1a7197', '#36b3e6'],
    year: '2024',
  },
  {
    slug: 'wayfare',
    title: 'Wayfare — last-mile delivery app',
    shortName: 'Wayfare',
    category: 'Mobile',
    summary:
      'A delivery app for couriers and dispatchers. Optimized routing, proof-of-delivery, and offline-first sync.',
    description:
      'A delivery app for couriers operating in low-connectivity zones. Offline-first sync, optimized multi-stop routing (OSRM), live ETA broadcasting, and signature/photo proof-of-delivery. React Native with a shared design system across iOS and Android.',
    tags: ['React Native', 'Offline-first', 'OSRM', 'Maps'],
    metrics: [
      { label: 'Deliveries/day', value: '22k' },
      { label: 'Route efficiency', value: '+31%' },
      { label: 'Crash-free sessions', value: '99.6%' },
    ],
    gradient: ['#29abe2', '#6dcbf0'],
    year: '2025',
  },
  {
    slug: 'northwind-health',
    title: 'Northwind Health — patient platform',
    shortName: 'Northwind',
    category: 'Healthcare',
    summary:
      'A HIPAA-compliant patient portal with secure messaging, e-prescriptions, and telehealth.',
    description:
      'A patient-facing platform for a 9-clinic provider network. Secure messaging, telehealth video, e-prescriptions, and lab results — all HIPAA-compliant with end-to-end encryption for PHI. Twilio Video, integrated with Epic via FHIR.',
    tags: ['HIPAA', 'FHIR', 'Twilio', 'End-to-end encryption'],
    metrics: [
      { label: 'Active patients', value: '120k' },
      { label: 'Telehealth visits/mo', value: '8.4k' },
      { label: 'No-show rate', value: '−42%' },
    ],
    gradient: ['#1c5d7c', '#29abe2'],
    year: '2024',
  },
];
