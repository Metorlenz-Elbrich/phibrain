import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { TechStack } from '@/components/sections/TechStack';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { WhyChoose } from '@/components/sections/WhyChoose';
import { Testimonials } from '@/components/sections/Testimonials';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'PhiBrain — Premium software studio',
  description:
    'PhiBrain is a software development studio crafting modern web, mobile, and cloud-native products. Ship faster, scale further, look exceptional doing it.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <TechStack />
      <FeaturedProjects />
      <WhyChoose />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
