import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GridBackdrop } from '@/components/animations/GridBackdrop';
import { GradientOrbs } from '@/components/animations/GradientOrbs';

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden min-h-[80vh] flex items-center justify-center pt-32 pb-20">
      <GridBackdrop />
      <GradientOrbs />
      <div className="container max-w-2xl text-center">
        <p className="font-display text-[10rem] sm:text-[14rem] leading-none font-semibold gradient-text">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
          We couldn't find that page.
        </h1>
        <p className="mt-4 text-muted-foreground">
          The link may be old, or the page may have moved. Let's get you
          somewhere useful.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button asChild variant="brand" size="lg">
            <Link href="/">
              <Home className="h-4 w-4" />
              Back home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">
              <ArrowLeft className="h-4 w-4" />
              Talk to us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
