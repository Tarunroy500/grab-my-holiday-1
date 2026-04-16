import { Link } from "react-router-dom";

export const CTABanner = () => (
  <section className="relative overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1920&q=80"
      alt="Travel destination"
      className="absolute inset-0 h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-foreground/70" />
    <div className="container relative z-10 py-16 sm:py-24 text-center text-primary-foreground">
      <h2 className="text-2xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
        ARE YOU READY TO TRAVEL?<br />REMEMBER US !!
      </h2>
      <p className="mt-4 sm:mt-6 text-base sm:text-lg text-white/90">
        Traveling — it leaves you speechless, then turns you into a storyteller.
      </p>
      <div className="mt-6 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <Link to="/packages/manali" className="btn-cta !px-6 sm:!px-8 text-sm sm:text-base">VIEW PACKAGES</Link>
        <a href="#contact" className="btn-highlight !px-6 sm:!px-8 text-sm sm:text-base">LEARN MORE</a>
      </div>
    </div>
  </section>
);
