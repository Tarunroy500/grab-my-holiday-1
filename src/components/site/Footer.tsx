import { Facebook, Youtube, Instagram } from "lucide-react";

export const Footer = () => (
  <footer id="contact">
    <section className="bg-accent text-accent-foreground">
      <div className="container py-14 sm:py-20 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            READY FOR UNFORGETTABLE<br />TRAVEL. REMEMBER US!
          </h2>
          <p className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base text-white/90">
            Our success is built on a friendly, experienced team and a wide range of quality services. We offer budget to luxury packages to destinations across India.
          </p>
        </div>
        <a href="mailto:info@grabmycab.example" className="btn-highlight justify-self-start lg:justify-self-end">
          CONTACT US !
        </a>
      </div>
    </section>

    <div className="bg-footer text-footer-foreground">
      <div className="container py-16">
        <h3 className="text-xl font-bold border-b-2 border-accent inline-block pb-2">INSTRUCTIONS BEFORE BOOK</h3>
        <ul className="mt-8 space-y-4 text-sm">
          {[
            "Passenger name should match exactly as per government ID (AADHAR/PAN/VOTER ID).",
            "Age and DOB provided should match correctly as per the Govt ID card.",
            "Any name changes should be brought to our notice within 24 hours of booking.",
            "Once train/flight tickets are booked, no further changes are entertained.",
            "On UPI/Net Banking payment, your booking is confirmed within 24 hours via email and call.",
            "For queries, contact info@grabmycab.example or visit our Bhopal office.",
          ].map((t) => (
            <li key={t} className="flex gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 bg-accent" />
              <span>{t}</span>
            </li>
          ))}
        </ul>

        <div className="mt-12 border-t border-footer-foreground/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-center md:text-left">
          <p>Copyright © {new Date().getFullYear()} Grab My Cab & Holidays. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <SocialLink href="#" label="Facebook"><Facebook className="h-4 w-4" /></SocialLink>
            <SocialLink href="#" label="YouTube"><Youtube className="h-4 w-4" /></SocialLink>
            <SocialLink href="#" label="Instagram"><Instagram className="h-4 w-4" /></SocialLink>
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-accent">Sitemap</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

const SocialLink = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
  <a href={href} aria-label={label} className="flex h-8 w-8 items-center justify-center rounded-full bg-footer-foreground/10 hover:bg-accent hover:text-accent-foreground transition-colors">
    {children}
  </a>
);
