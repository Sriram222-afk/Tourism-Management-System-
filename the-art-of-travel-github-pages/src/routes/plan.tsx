import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Trash2, Wallet } from "lucide-react";
import { destinations, formatINR } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/site/Stars";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/plan")({
  head: () => ({ meta: pageMeta("Plan a Trip", "Build your own multi-city India itinerary and estimate your budget instantly.") }),
  component: PlanPage,
});

type Stop = { id: string; days: number };

function PlanPage() {
  const [stops, setStops] = useState<Stop[]>([{ id: "jaipur", days: 2 }, { id: "taj-mahal", days: 1 }]);
  const [travellers, setTravellers] = useState(2);
  const [style, setStyle] = useState(1);
  const rows = stops.map((s) => ({ ...s, d: destinations.find((d) => d.id === s.id) })).filter((r) => r.d);
  const total = rows.reduce((sum, r) => sum + (r.d?.price ?? 0) * 0.35 * r.days * travellers * style, 0);
  const days = stops.reduce((a, s) => a + s.days, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <SectionHeading eyebrow="Travel planning" title="Plan Your Perfect Trip" sub="Add destinations, choose days, and get an instant budget estimate." />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-3">
          {stops.map((s, i) => (
            <div key={i} className="grid animate-fade-up grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-soft">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
              <select aria-label={`Stop ${i + 1}`} value={s.id} onChange={(e) => setStops(stops.map((x, j) => j === i ? { ...x, id: e.target.value } : x))} className="h-10 min-w-0 rounded-xl bg-muted px-3">
                {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              <input aria-label="Days" type="number" min={1} max={14} value={s.days} onChange={(e) => setStops(stops.map((x, j) => j === i ? { ...x, days: Math.max(1, Number(e.target.value)) } : x))} className="h-10 w-16 rounded-xl bg-muted px-2 text-center" />
              <button aria-label="Remove stop" onClick={() => setStops(stops.filter((_, j) => j !== i))} className="grid h-10 w-10 place-items-center rounded-xl text-muted-foreground hover:bg-secondary hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
          <Button variant="outline" className="w-full rounded-2xl border-dashed" onClick={() => setStops([...stops, { id: "goa", days: 2 }])}><Plus className="h-4 w-4" />Add destination</Button>
        </div>
        <aside className="h-fit rounded-3xl bg-secondary p-6 lg:sticky lg:top-24">
          <h3 className="flex items-center gap-2 font-display text-xl font-bold text-secondary-foreground"><Wallet className="h-5 w-5 text-primary" />Trip summary</h3>
          <label className="mt-4 block text-sm">Travellers<input type="number" min={1} value={travellers} onChange={(e) => setTravellers(Math.max(1, Number(e.target.value)))} className="mt-1 h-10 w-full rounded-xl bg-background px-3" /></label>
          <label className="mt-3 block text-sm">Travel style<select value={style} onChange={(e) => setStyle(Number(e.target.value))} className="mt-1 h-10 w-full rounded-xl bg-background px-3"><option value={0.7}>Budget</option><option value={1}>Comfort</option><option value={1.8}>Luxury</option></select></label>
          <div className="mt-5 space-y-1 text-sm text-muted-foreground"><p>{rows.length} stops · {days} days</p><p>{rows.map((r) => r.d?.name).join(" → ") || "No stops yet"}</p></div>
          <p className="mt-4 text-xs text-muted-foreground">Estimated budget</p>
          <p className="font-display text-3xl font-bold text-primary">{formatINR(Math.round(total))}</p>
          <Button asChild className="mt-5 w-full rounded-full bg-gradient-primary"><Link to="/packages">See matching packages</Link></Button>
        </aside>
      </div>
    </div>
  );
}
