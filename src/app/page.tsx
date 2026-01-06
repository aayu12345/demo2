import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { Stats } from "@/components/sections/stats";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-accent/30 selection:text-white">
      <Hero />
      <TrustedBy />
      <Stats />
      <Services />
      <Testimonials />
      <CTA />
    </main>
  );
}
