const cards = [
  {
    tag: "CUSTOMIZED",
    title: "SPIRITUAL TOUR",
    img: "https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "STUDENTS SPECIAL",
    title: "EDUCATIONAL TOURS",
    img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "A CULTURAL EXCHANGE",
    title: "ADVENTURE HOLIDAYS",
    img: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=80",
  },
];

export const PopularDestinations = () => {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">POPULAR DESTINATION</p>
          <h2 className="mt-3 text-2xl sm:text-4xl md:text-5xl font-extrabold text-foreground">
            INDIA — A LAND OF<br />INCREDIBLE JOURNEYS !!!
          </h2>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Grab My Cab & Holidays brings you carefully curated journeys across India — from the spiritual heart of
            Madhya Pradesh to the snowy peaks of the Himalayas. We make sure your time with us is memorable, with
            comfortable cabs, trusted guides and handpicked stays.
          </p>
        </div>

        <div className="mt-10 sm:mt-16 grid gap-6 sm:gap-8 sm:grid-cols-2 md:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className="group relative overflow-hidden rounded-3xl shadow-[var(--shadow-card)] aspect-[4/5]"
            >
              <img
                src={c.img}
                alt={c.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute left-4 right-4 bottom-4 rounded-2xl bg-background/85 backdrop-blur p-5">
                <div className="mb-1 inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                  ★★★★★
                </div>
                <p className="text-xs font-bold text-accent">{c.tag}</p>
                <h3 className="mt-1 text-xl font-extrabold text-foreground">{c.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a href="#places" className="btn-cta">MORE DESTINATIONS</a>
        </div>
      </div>
    </section>
  );
};
