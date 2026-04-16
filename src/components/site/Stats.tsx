const stats = [
  { num: "80K+", label: "SATISFIED CUSTOMER" },
  { num: "50+", label: "ACTIVE MEMBERS" },
  { num: "50+", label: "TOUR DESTINATION" },
  { num: "75+", label: "TRAVEL GUIDES" },
];

export const Stats = () => (
  <section className="-mt-12 sm:-mt-16 relative z-20">
    <div className="container">
      <div className="rounded-2xl sm:rounded-3xl bg-background shadow-[var(--shadow-card)] p-6 sm:p-10">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
          {stats.map((s) => (
            <div key={s.label} className="px-3 sm:px-4 py-4 sm:py-6 text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground">{s.num}</div>
              <div className="mt-2 text-xs sm:text-sm font-bold tracking-wide text-accent">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
