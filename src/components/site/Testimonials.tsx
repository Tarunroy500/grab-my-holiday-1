import { Star } from "lucide-react";

const reviews = [
  {
    text: "Excellent service from start to finish. I will keep recommending Grab My Cab to my friends and family for all our trips.",
    name: "NALIN DUBEY",
    role: "TRAVELLERS",
  },
  {
    text: "Thanks for all your help with the booking. We had a fabulous stay — accommodation was top class and the resort was excellent.",
    name: "SEAN LYNCH",
    role: "TRAVELLERS",
  },
  {
    text: "The driver was very helpful and knowledgeable. Great job overall — Grab My Cab made my holiday memorable.",
    name: "MUTHALAGU SELVI",
    role: "BANGALORE",
  },
];

export const Testimonials = () => (
  <>
    <section className="relative">
      <img src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=80" alt="Heritage" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-foreground/65" />
      <div className="container relative z-10 py-16 sm:py-24 text-center text-primary-foreground">
        <h2 className="mx-auto max-w-4xl text-xl sm:text-3xl md:text-5xl font-extrabold leading-snug">
          We make sure your time with us is memorable. We believe in giving infinite memories as souvenirs to our customers.
        </h2>
      </div>
    </section>

    <section className="py-16 sm:py-24 bg-secondary/40">
      <div className="container">
        <div className="text-center">
          <p className="section-eyebrow">CLIENT'S REVIEWS</p>
          <h2 className="mt-3 text-2xl sm:text-4xl md:text-5xl font-extrabold text-foreground">TRAVELLER'S TESTIMONIAL</h2>
        </div>
        <div className="mt-10 sm:mt-14 grid gap-6 sm:gap-8 md:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-2xl bg-background p-8 shadow-[var(--shadow-card)]">
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
                <Star className="h-5 w-5 text-muted" />
              </div>
              <p className="mt-5 text-muted-foreground leading-relaxed">{r.text}</p>
              <div className="mt-6 border-t border-border pt-4">
                <div className="font-extrabold text-foreground">{r.name}</div>
                <div className="text-xs font-bold tracking-wide text-accent">{r.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);
