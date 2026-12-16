import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";
import { packages, formatINR } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { Rating, SectionHeading } from "@/components/site/Stars";
import { BookingDialog } from "@/components/site/BookingDialog";

export const Route = createFileRoute("/packages")({
  head: () => ({ meta: pageMeta("Tour Packages", "All-inclusive tour packages across India — Golden Triangle, Kerala, Kashmir, Himalayas and more.") }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <SectionHeading eyebrow="Curated holidays" title="Tour Packages" sub="Stays, transfers, guides and experiences — bundled for one easy price." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((p, i) => (
          <article key={p.id} className="card-lift animate-fade-up overflow-hidden rounded-3xl border border-border bg-card shadow-soft" style={{ animationDelay: `${i * 70}ms` }}>
            <div className="relative aspect-video overflow-hidden"><img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground"><Clock className="h-3 w-3" />{p.days}D / {p.days - 1}N</span></div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2"><h3 className="font-display text-xl font-bold">{p.name}</h3><Rating value={p.rating} /></div>
              <p className="mt-1 text-sm text-muted-foreground">{p.route}</p>
              <ul className="mt-3 grid grid-cols-2 gap-1.5">{p.includes.map((x) => <li key={x} className="flex items-center gap-1.5 text-sm"><Check className="h-4 w-4 text-primary" />{x}</li>)}</ul>
              <div className="mt-4 flex items-end justify-between"><div><p className="text-xs text-muted-foreground">per person</p><p className="font-display text-2xl font-bold text-primary">{formatINR(p.price)}</p></div>
                <BookingDialog item={{ name: p.name, type: "package", location: p.route, price: p.price }} /></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
