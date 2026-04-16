const imgs = [
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1502780402662-acc01917ef65?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80",
];

export const Gallery = () => (
  <section id="gallery" className="py-16 sm:py-24">
    <div className="container">
      <div className="text-center">
        <p className="section-eyebrow">PHOTO GALLERY</p>
        <h2 className="mt-3 text-2xl sm:text-4xl md:text-5xl font-extrabold text-foreground">PHOTOS FROM TRAVELLERS</h2>
      </div>
      <div className="mt-10 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[120px] sm:auto-rows-[180px]">
        <img src={imgs[0]} alt="Traveller" className="col-span-2 row-span-2 h-full w-full object-cover rounded-2xl shadow-[var(--shadow-card)]" />
        <img src={imgs[1]} alt="Traveller" className="h-full w-full object-cover rounded-2xl shadow-[var(--shadow-card)]" />
        <img src={imgs[2]} alt="Traveller" className="h-full w-full object-cover rounded-2xl shadow-[var(--shadow-card)]" />
        <img src={imgs[3]} alt="Traveller" className="col-span-2 h-full w-full object-cover rounded-2xl shadow-[var(--shadow-card)]" />
        <img src={imgs[4]} alt="Traveller" className="col-span-2 h-full w-full object-cover rounded-2xl shadow-[var(--shadow-card)]" />
      </div>
    </div>
  </section>
);
