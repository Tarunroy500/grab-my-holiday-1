const places = [
  { name: "BHOPAL", img: "https://images.unsplash.com/photo-1609920658906-8223bd289001?auto=format&fit=crop&w=800&q=80" },
  { name: "INDORE", img: "https://images.unsplash.com/photo-1585484173186-5da7a3b76747?auto=format&fit=crop&w=800&q=80" },
  { name: "PACHMARHI", img: "https://images.unsplash.com/photo-1506260408121-e353d10b87c7?auto=format&fit=crop&w=800&q=80" },
  { name: "JABALPUR", img: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80" },
];

export const Places = () => (
  <section id="places" className="py-16 sm:py-24 bg-secondary/40">
    <div className="container">
      <div className="text-center">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-foreground">
          Places to visit in<br />MADHYA PRADESH
        </h2>
      </div>
      <div className="mt-10 sm:mt-14 grid gap-5 sm:gap-6 grid-cols-2 lg:grid-cols-4">
        {places.map((p) => (
          <article key={p.name} className="group overflow-hidden rounded-3xl bg-background shadow-[var(--shadow-card)]">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={p.img} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="p-5 text-center">
              <h3 className="text-xl font-extrabold text-foreground">{p.name}</h3>
              <a href="#contact" className="mt-4 inline-block btn-cta !py-2 !px-6 text-sm">EXPLORE</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
