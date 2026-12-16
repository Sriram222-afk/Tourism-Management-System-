import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Search, X } from "lucide-react";
import { destinations } from "@/lib/data";
import { DestinationCard } from "@/components/site/DestinationCard";
import { SectionHeading } from "@/components/site/Stars";
import { Button } from "@/components/ui/button";

const schema = z.object({
  q: z.string().optional(),
  cat: z.string().optional(),
  region: z.string().optional(),
  sort: z.string().optional(),
  max: z.number().optional(),
});

export const Route = createFileRoute("/destinations")({
  validateSearch: schema,
  head: () => ({
    meta: [
      { title: "Destinations in India — The Art of Travel" },
      { name: "description", content: "Search and filter India's most famous destinations by type, region and budget." },
      { property: "og:title", content: "Destinations in India — The Art of Travel" },
      { property: "og:description", content: "Search and filter India's most famous destinations by type, region and budget." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DestinationsPage,
});

const cats = ["Heritage", "Beach", "Mountains", "Spiritual", "Nature"];
const regions = ["North", "South", "West"];

function DestinationsPage() {
  const s = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (patch: Partial<z.infer<typeof schema>>) => navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true });
  const q = (s.q ?? "").toLowerCase();
  let list = destinations.filter((d) =>
    (!q || `${d.name} ${d.location} ${d.state}`.toLowerCase().includes(q)) &&
    (!s.cat || d.category === s.cat) && (!s.region || d.region === s.region) && (!s.max || d.price <= s.max));
  if (s.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (s.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (s.sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

  const chip = (active: boolean) => `rounded-full border px-4 py-1.5 text-sm font-medium transition ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary"}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <SectionHeading eyebrow="Explore" title="Find Your Next Destination" />
      <div className="mb-10 space-y-4 rounded-3xl border border-border bg-card p-5 shadow-soft">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_180px_180px]">
          <label className="flex items-center gap-2 rounded-2xl bg-muted px-4">
            <Search className="h-5 w-5 shrink-0 text-primary" />
            <input value={s.q ?? ""} onChange={(e) => set({ q: e.target.value || undefined })} placeholder="Search by name, city or state" aria-label="Search destinations" className="h-11 w-full min-w-0 bg-transparent outline-hidden" />
          </label>
          <select aria-label="Max budget" value={s.max ?? ""} onChange={(e) => set({ max: e.target.value ? Number(e.target.value) : undefined })} className="h-11 rounded-2xl bg-muted px-3">
            <option value="">Any budget</option><option value="8000">Under ₹8,000</option><option value="12000">Under ₹12,000</option><option value="16000">Under ₹16,000</option>
          </select>
          <select aria-label="Sort" value={s.sort ?? ""} onChange={(e) => set({ sort: e.target.value || undefined })} className="h-11 rounded-2xl bg-muted px-3">
            <option value="">Recommended</option><option value="rating">Top rated</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={chip(!s.cat)} onClick={() => set({ cat: undefined })}>All</button>
          {cats.map((c) => <button key={c} className={chip(s.cat === c)} onClick={() => set({ cat: s.cat === c ? undefined : c })}>{c}</button>)}
          <span className="mx-1 hidden w-px bg-border sm:block" />
          {regions.map((r) => <button key={r} className={chip(s.region === r)} onClick={() => set({ region: s.region === r ? undefined : r })}>{r} India</button>)}
        </div>
      </div>
      <p className="mb-5 text-sm text-muted-foreground">{list.length} destination{list.length === 1 ? "" : "s"} found</p>
      {list.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((d, i) => <DestinationCard key={d.id} d={d} index={i} />)}</div>
      ) : (
        <div className="rounded-3xl bg-secondary p-12 text-center">
          <p className="text-secondary-foreground">No destinations match your filters.</p>
          <Button asChild variant="outline" className="mt-4 rounded-full"><Link to="/destinations"><X className="h-4 w-4" />Clear filters</Link></Button>
        </div>
      )}
    </div>
  );
}
