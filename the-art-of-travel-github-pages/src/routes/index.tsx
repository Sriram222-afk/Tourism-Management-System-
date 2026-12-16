import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search, MapPin, Hotel, Package, Bus, Compass, ShieldCheck, Headphones, BadgePercent, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { destinations, packages, reviews, formatINR } from "@/lib/data";
import { DestinationCard } from "@/components/site/DestinationCard";
import { Rating, SectionHeading } from "@/components/site/Stars";
import { BookingDialog } from "@/components/site/BookingDialog";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Art of Travel — Explore & Book Trips Across India" },
      { name: "description", content: "Discover the top 10 tourist destinations in India and book hotels, tour packages and transport in minutes." },
      { property: "og:title", content: "The Art of Travel — Explore & Book Trips Across India" },
      { property: "og:description", content: "Discover the top 10 tourist destinations in India and book hotels, tour packages and transport in minutes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { to: "/hotels", icon: Hotel, title: "Hotel Booking", text: "Handpicked stays from palaces to houseboats." },
  { to: "/packages", icon: Package, title: "Tour Packages", text: "All-inclusive curated holidays." },
  { to: "/transport", icon: Bus, title: "Transportation", text: "Flights, trains, buses & cabs." },
  { to: "/plan", icon: Compass, title: "Travel Planning", text: "Build your own day-by-day itinerary." },
] as const;

function Index() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");

  return (
    <>
      <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden">
        <img src={hero} alt="Kerala backwaters with palm trees and a houseboat" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-block rounded-full bg-background/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-md">✨ Incredible India awaits</span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-primary-foreground sm:text-6xl">
              Travel is an art.<br />Let us paint your journey.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-primary-foreground/90">Explore palaces, beaches, mountains and sacred rivers — book hotels, packages and rides all in one place.</p>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); navigate({ to: "/destinations", search: { q: q || undefined, cat: cat || undefined } }); }}
            className="mt-10 grid max-w-4xl animate-fade-up gap-3 rounded-3xl bg-background p-3 shadow-lift [animation-delay:200ms] sm:grid-cols-[minmax(0,1fr)_200px_auto]"
          >
            <label className="flex items-center gap-3 rounded-2xl bg-muted px-4">
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Where do you want to go?" aria-label="Destination" className="h-12 w-full min-w-0 bg-transparent text-foreground outline-hidden placeholder:text-muted-foreground" />
            </label>
            <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Trip type" className="h-12 rounded-2xl bg-muted px-4 text-foreground outline-hidden">
              <option value="">All trip types</option>
              {["Heritage", "Beach", "Mountains", "Spiritual", "Nature"].map((c) => <option key={c}>{c}</option>)}
            </select>
            <Button type="submit" size="lg" className="h-12 rounded-2xl bg-gradient-primary px-8 text-base"><Search className="h-5 w-5" />Search</Button>
          </form>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Goa", "Kashmir", "Kerala", "Jaipur"].map((t) => (
              <Link key={t} to="/destinations" search={{ q: t }} className="rounded-full bg-background/20 px-4 py-1.5 text-sm text-primary-foreground backdrop-blur-md transition hover:bg-background/40">{t}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-14 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {services.map((s, i) => (
          <Link key={s.to} to={s.to} className="card-lift animate-fade-up rounded-3xl border border-border bg-card p-6 shadow-soft" style={{ animationDelay: `${300 + i * 80}ms` }}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary"><s.icon className="h-6 w-6" /></span>
            <h3 className="mt-4 font-semibold text-card-foreground">{s.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <SectionHeading eyebrow="Top 10 in India" title="Famous Tourist Destinations" sub="From marble wonders to Himalayan valleys — the places every traveller dreams of." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {destinations.map((d, i) => <DestinationCard key={d.id} d={d} index={i} />)}
        </div>
        <div className="mt-10 text-center"><Button asChild variant="outline" size="lg" className="rounded-full"><Link to="/destinations">Search & filter destinations</Link></Button></div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <SectionHeading eyebrow="Curated holidays" title="Popular Tour Packages" />
        <div className="grid gap-6 md:grid-cols-3">
          {packages.slice(0, 3).map((p) => (
            <article key={p.id} className="card-lift overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <div className="relative aspect-video overflow-hidden"><img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover" /><span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{p.days}D / {p.days - 1}N</span></div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2"><h3 className="font-display text-xl font-bold">{p.name}</h3><Rating value={p.rating} /></div>
                <p className="mt-1 text-sm text-muted-foreground">{p.route}</p>
                <div className="mt-4 flex items-end justify-between"><p className="font-display text-2xl font-bold text-primary">{formatINR(p.price)}</p><BookingDialog item={{ name: p.name, type: "package", location: p.route, price: p.price }} /></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 rounded-[2rem] bg-secondary p-8 sm:p-12 md:grid-cols-3">
          {[{ i: BadgePercent, t: "Best Price Guarantee", d: "Found it cheaper? We'll match it." }, { i: ShieldCheck, t: "Safe & Secure", d: "Verified partners and secure bookings." }, { i: Headphones, t: "24/7 Support", d: "Real humans, any time you need us." }].map((f) => (
            <div key={f.t} className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-background text-primary"><f.i className="h-6 w-6" /></span><div><h3 className="font-semibold text-secondary-foreground">{f.t}</h3><p className="text-sm text-muted-foreground">{f.d}</p></div></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <SectionHeading eyebrow="Happy travellers" title="What Our Customers Say" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure key={r.name} className="card-lift rounded-3xl border border-border bg-card p-6 shadow-soft">
              <Quote className="h-8 w-8 text-primary-glow" />
              <blockquote className="mt-3 text-sm text-card-foreground">{r.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary font-semibold text-primary-foreground">{r.name[0]}</span>
                <div><p className="font-semibold">{r.name}</p><p className="text-xs text-muted-foreground">{r.city} · {"★".repeat(r.rating)}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
