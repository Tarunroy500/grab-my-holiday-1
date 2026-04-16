import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Check, X, MapPin, Calendar, Users, IndianRupee } from "lucide-react";

const days = [
  {
    title: "Day 01: Chandigarh – Manali",
    meta: "Approx. 300 km · 8–9 hrs drive",
    points: [
      "Pickup from Chandigarh Airport / Railway Station.",
      "Drive via Bilaspur – Sundernagar – Mandi – Kullu.",
      "Enjoy scenic views of the Beas River.",
      "Check-in at hotel in Manali.",
      "Evening free for Mall Road visit.",
    ],
    stay: "Manali",
  },
  {
    title: "Day 02: Manali Local Sightseeing",
    points: [
      "Hadimba Devi Temple",
      "Vashisht Temple & Hot Water Springs",
      "Manu Temple",
      "Tibetan Monastery",
      "Van Vihar",
      "Evening shopping at Mall Road",
    ],
    stay: "Manali",
  },
  {
    title: "Day 03: Solang Valley – Atal Tunnel Excursion",
    points: [
      "Visit Solang Valley.",
      "Adventure activities: Paragliding, ATV Ride, Ropeway (direct payment basis).",
      "Visit Atal Tunnel.",
      "Snow point visit (subject to weather conditions).",
    ],
    stay: "Manali",
  },
  {
    title: "Day 04: Kullu – Kasol – Manikaran Excursion",
    points: [
      "Drive to Kullu (river rafting point).",
      "Visit Kasol.",
      "Visit Manikaran Sahib.",
      "Return to Manali by evening.",
    ],
    stay: "Manali",
  },
  {
    title: "Day 05: Manali – Chandigarh Drop",
    points: [
      "Breakfast at hotel.",
      "Check-out from hotel.",
      "Drive back to Chandigarh.",
      "Drop at Airport / Railway Station.",
    ],
  },
];

const inclusions = [
  "04 Nights accommodation on double occupancy basis.",
  "04 Breakfast and 04 Dinner at the hotel.",
  "Private vehicle for complete tour and sightseeing.",
  "All toll tax, parking and driver allowance.",
  "All sightseeing as per itinerary.",
  "Atal Tunnel visit included.",
];

const exclusions = [
  "Rohtang Pass permit & sightseeing (extra cost).",
  "Sissu visit (extra cost).",
  "Adventure activities in Solang Valley.",
  "Entry tickets / personal expenses.",
];

const ManaliPackage = () => (
  <div className="min-h-screen bg-background">
    <Header />

    {/* Hero */}
    <section className="relative">
      <img
        src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1920&q=80"
        alt="Manali mountains"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="container relative z-10 py-20 sm:py-28 text-center text-primary-foreground">
        <p className="section-eyebrow text-highlight">HIMACHAL PRADESH</p>
        <h1 className="mt-4 text-3xl sm:text-5xl md:text-6xl font-extrabold">Manali Tour Package</h1>
        <p className="mt-4 text-base sm:text-xl text-white/90 px-2">04 Nights / 05 Days · Chandigarh → Manali → Chandigarh</p>
      </div>
    </section>

    {/* Quick info bar */}
    <section className="-mt-10 sm:-mt-12 relative z-20">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]">
          <InfoCell icon={<Calendar className="h-5 w-5" />} label="Duration" value="4N / 5D" />
          <InfoCell icon={<MapPin className="h-5 w-5" />} label="Route" value="Chandigarh → Manali" />
          <InfoCell icon={<Users className="h-5 w-5" />} label="Pax" value="02 Adults + 01 Child" />
          <InfoCell icon={<IndianRupee className="h-5 w-5" />} label="Package Cost" value="₹ 32,000 /-" highlight />
        </div>
      </div>
    </section>

    {/* Route */}
    <section className="py-16">
      <div className="container">
        <div className="rounded-2xl bg-secondary/40 p-6 sm:p-8">
          <p className="section-eyebrow">FULL ROUTE</p>
          <p className="mt-3 text-lg sm:text-xl font-semibold text-foreground">
            Chandigarh → Manali → Solang Valley → Kullu → Kasol → Manikaran
          </p>
          <p className="mt-2 text-muted-foreground">Pickup & Drop: Chandigarh Airport / Railway Station</p>
        </div>
      </div>
    </section>

    {/* Itinerary */}
    <section className="py-12">
      <div className="container">
        <div className="text-center mb-14">
          <p className="section-eyebrow">DAY BY DAY</p>
          <h2 className="mt-3 text-2xl sm:text-4xl md:text-5xl font-extrabold text-foreground">Detailed Itinerary</h2>
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden sm:block" />
          <div className="space-y-8">
            {days.map((d, i) => (
              <div key={d.title} className="relative sm:grid sm:grid-cols-2 sm:gap-8 sm:items-start">
                <div
                  className="absolute left-4 sm:left-1/2 top-6 h-4 w-4 -translate-x-1/2 rounded-full ring-4 ring-background hidden sm:block"
                  style={{ background: "var(--gradient-brand)" }}
                />
                <div className={i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:col-start-2 sm:pl-12"}>
                  <div className="rounded-2xl bg-background p-6 shadow-[var(--shadow-card)] border border-border">
                    <h3 className="text-xl font-extrabold text-foreground">{d.title}</h3>
                    {d.meta && <p className="mt-1 text-sm text-accent font-semibold">{d.meta}</p>}
                    <ul className={`mt-4 space-y-2 text-muted-foreground ${i % 2 === 0 ? "sm:text-right" : ""}`}>
                      {d.points.map((p) => (
                        <li key={p} className="flex gap-2 sm:gap-3 text-left">
                          <Check className="h-4 w-4 mt-1 shrink-0 text-accent" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    {d.stay && (
                      <p className="mt-4 text-sm font-semibold text-foreground">
                        Overnight Stay: <span className="text-primary">{d.stay}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Inclusions / Exclusions */}
    <section className="py-16 bg-secondary/40">
      <div className="container grid md:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-background p-8 shadow-[var(--shadow-card)]">
          <h3 className="text-2xl font-extrabold text-foreground flex items-center gap-2">
            <Check className="text-accent" /> Package Inclusions
          </h3>
          <ul className="mt-6 space-y-3">
            {inclusions.map((t) => (
              <li key={t} className="flex gap-3 text-muted-foreground">
                <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-background p-8 shadow-[var(--shadow-card)]">
          <h3 className="text-2xl font-extrabold text-foreground flex items-center gap-2">
            <X className="text-destructive" /> Package Exclusions
          </h3>
          <ul className="mt-6 space-y-3">
            {exclusions.map((t) => (
              <li key={t} className="flex gap-3 text-muted-foreground">
                <X className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="py-20" style={{ background: "var(--gradient-brand)" }}>
      <div className="container text-center text-primary-foreground">
        <h2 className="text-3xl sm:text-5xl font-extrabold">Ready to grab this Manali escape?</h2>
        <p className="mt-4 text-lg text-white/90">Talk to our travel desk and customise it for your group.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="#contact" className="btn-cta">BOOK NOW</a>
          <a href="tel:+919669990992" className="btn-highlight">CALL US</a>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

const InfoCell = ({
  icon,
  label,
  value,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) => (
  <div className={`p-6 flex items-center gap-4 ${highlight ? "bg-accent text-accent-foreground" : "bg-background"}`}>
    <div className={`h-11 w-11 rounded-full flex items-center justify-center ${highlight ? "bg-white/20" : "bg-secondary text-primary"}`}>
      {icon}
    </div>
    <div>
      <div className={`text-xs uppercase tracking-wider font-bold ${highlight ? "text-white/80" : "text-muted-foreground"}`}>{label}</div>
      <div className="font-extrabold">{value}</div>
    </div>
  </div>
);

export default ManaliPackage;
