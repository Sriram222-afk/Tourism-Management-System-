import { MapPin, CalendarDays } from "lucide-react";
import type { Destination } from "@/lib/data";
import { formatINR } from "@/lib/data";
import { Rating } from "./Stars";
import { BookingDialog } from "./BookingDialog";

export function DestinationCard({ d, index = 0 }: { d: Destination; index?: number }) {
  return (
    <article className="card-lift group animate-fade-up overflow-hidden rounded-3xl border border-border bg-card shadow-soft" style={{ animationDelay: `${index * 70}ms` }}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={d.image} alt={d.name} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">{d.category}</span>
        <span className="absolute right-3 top-3"><Rating value={d.rating} /></span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-bold text-card-foreground">{d.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-primary" />{d.location}</p>
        <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">{d.description}</p>
        <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground"><CalendarDays className="h-3.5 w-3.5" />Best time: {d.bestTime}</p>
        <div className="mt-4 flex items-end justify-between gap-2">
          <div><p className="text-xs text-muted-foreground">Starting from</p><p className="font-display text-2xl font-bold text-primary">{formatINR(d.price)}</p></div>
          <BookingDialog item={{ name: d.name, type: "destination", location: d.location, price: d.price }} />
        </div>
      </div>
    </article>
  );
}
