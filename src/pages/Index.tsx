import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { PopularDestinations } from "@/components/site/PopularDestinations";
import { CTABanner } from "@/components/site/CTABanner";
import { Stats } from "@/components/site/Stats";
import { Places } from "@/components/site/Places";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { Footer } from "@/components/site/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main>
      <Hero />
      <PopularDestinations />
      <CTABanner />
      <Stats />
      <Places />
      <Gallery />
      <Testimonials />
    </main>
    <Footer />
  </div>
);

export default Index;
