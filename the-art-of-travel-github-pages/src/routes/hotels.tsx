import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Check } from "lucide-react";
import { hotels, formatINR } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { Rating, SectionHeading } from "@/components/site/Stars";
import { BookingDialog } from "@/components/site/BookingDialog";

export const Route = createFileRoute("/hotels")({
  head: () => ({ meta: pageMeta("Hotel Booking", "Book handpicked hotels, palaces and houseboats across India at the best prices.") }),
  component: HotelsPage,
});

function HotelsPage() {
  const [city, setCity] = useState("All");
  const cities = ["All", ...hotels.map((h) => h.city)];
  const list = hotels.filter((h) => city === "All" || h.city === city);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <SectionHeading eyebrow="Stay in style" title="Hotel Booking" sub="Luxury palaces, beach resorts and cosy mountain stays — all verified." />
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {cities.map((c) => <button key={c} onClick={() => setCity(c)} className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${city === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>{c}</button>)}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((h) => (
          <article key={h.id} className="card-lift animate-fade-up overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <div className="aspect-video overflow-hidden"><img src={h.image} alt={h.name} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-110" /></div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2"><h3 className="font-display text-xl font-bold">{h.name}</h3><Rating value={h.rating} /></div>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-primary" />{h.city}</p>
              <ul className="mt-3 flex flex-wrap gap-2">{h.amenities.map((a) => <li key={a} className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"><Check className="h-3 w-3" />{a}</li>)}</ul>
              <div className="mt-4 flex items-end justify-between"><div><p className="font-display text-2xl font-bold text-primary">{formatINR(h.price)}</p><p className="text-xs text-muted-foreground">per night</p></div>
                <BookingDialog item={{ name: h.name, type: "hotel", location: h.city, price: h.price, unit: "per room / night" }} /></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
