import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  {
    label: "Madhya Pradesh",
    to: "#",
    children: ["Jungle Safaris", "Heritage Tours", "Religious Tour", "Adventure Trips", "Educational Tour"],
  },
  {
    label: "Incredible India",
    to: "#",
    children: ["Manali", "Kashmir", "Kerala", "Rajasthan", "Goa"],
  },
  { label: "Car Services", to: "/#services", children: ["Outstation", "Local", "Airport Transfer"] },
  { label: "Gallery", to: "/#gallery" },
  { label: "Contact Us", to: "/contact" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-background shadow-sm">
      {/* Top contact bar */}
      <div className="border-b border-border">
        <div className="container flex flex-col items-center gap-4 py-3 lg:flex-row lg:justify-between lg:py-4">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="Grab My Cab & Holidays logo" className="h-10 sm:h-12 lg:h-14 w-auto object-contain" />
          </Link>
          <div className="hidden md:grid w-full md:w-auto grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:gap-8">
            <ContactItem icon={<Phone className="h-5 w-5" />} title="Call Us" value="+91 9669990992" />
            <ContactItem icon={<Mail className="h-5 w-5" />} title="Email Us" value="info@grabmycab.example" />
            <ContactItem icon={<MapPin className="h-5 w-5" />} title="Location" value="Awadhpuri, Bhopal, M.P. 462022" />
          </div>
        </div>
      </div>

      {/* Nav bar */}
      <div className="bg-highlight">
        <div className="container flex items-center justify-between py-3">
          <button
            className="lg:hidden text-highlight-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className="hidden lg:flex items-center gap-8 font-semibold text-highlight-foreground">
            {navItems.map((item) => (
              <div key={item.label} className="group relative">
                <Link to={item.to} className="flex items-center gap-1 hover:text-accent transition-colors">
                  {item.label}
                  {item.children && <ChevronDown className="h-4 w-4" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                    <div className="min-w-[220px] overflow-hidden rounded-lg bg-background shadow-lg">
                      {item.children.map((c) => (
                        <a
                          key={c}
                          href="#"
                          className="block px-5 py-3 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          {c}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <a href="#contact" className="btn-cta !py-2 !px-4 sm:!px-6 text-xs sm:text-sm whitespace-nowrap">BOOK NOW</a>
        </div>
        {open && (
          <div className="lg:hidden bg-highlight border-t border-highlight-foreground/20">
            <div className="container py-3 flex flex-col gap-1 font-semibold text-highlight-foreground">
              {/* Mobile contact info */}
              <div className="md:hidden grid grid-cols-1 gap-3 pb-3 mb-2 border-b border-highlight-foreground/20 text-sm">
                <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 90000 00000</div>
                <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@grabmycab.example</div>
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Bhopal, M.P. 462022</div>
              </div>
              {navItems.map((i) => (
                <Link key={i.label} to={i.to} onClick={() => setOpen(false)} className="py-2">
                  {i.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

const ContactItem = ({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) => (
  <div className="flex items-center gap-3">
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-highlight text-highlight-foreground">
      {icon}
    </div>
    <div className="text-sm">
      <div className="font-semibold text-foreground">{title}</div>
      <div className="text-muted-foreground">{value}</div>
    </div>
  </div>
);
