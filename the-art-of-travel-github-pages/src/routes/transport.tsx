import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plane, Train, Bus, Car, ArrowRightLeft } from "lucide-react";
import { transport, formatINR } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/site/Stars";
import { BookingDialog } from "@/components/site/BookingDialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/transport")({
  head: () => ({ meta: pageMeta("Transportation", "Book flights, trains, buses and cabs across India.") }),
  component: TransportPage,
});

const icons = { Flights: Plane, Trains: Train, Buses: Bus, Cabs: Car } as const;

function TransportPage() {
  const [mode, setMode] = useState("Flights");
  const [from, setFrom] = useState("Delhi");
  const [to, setTo] = useState("Goa");
  const sel = transport.find((t) => t.mode === mode) ?? transport[0]!;
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <SectionHeading eyebrow="Get there" title="Transportation" sub="Flights, trains, buses and cabs — compare and book in one place." />
      <div className="rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-8">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {transport.map((t) => { const I = icons[t.mode as keyof typeof icons]; return (
            <button key={t.id} onClick={() => setMode(t.mode)} className={`flex flex-col items-center gap-2 rounded-2xl p-4 font-medium transition ${mode === t.mode ? "bg-gradient-primary text-primary-foreground shadow-soft" : "bg-muted hover:bg-secondary"}`}><I className="h-6 w-6" />{t.mode}</button>
          ); })}
        </div>
        <div className="mt-6 grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="space-y-1.5"><Label htmlFor="from">From</Label><Input id="from" value={from} onChange={(e) => setFrom(e.target.value)} className="h-11 rounded-xl" /></div>
          <button aria-label="Swap" onClick={() => { setFrom(to); setTo(from); }} className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-secondary text-primary transition hover:rotate-180"><ArrowRightLeft className="h-4 w-4" /></button>
          <div className="space-y-1.5"><Label htmlFor="to">To</Label><Input id="to" value={to} onChange={(e) => setTo(e.target.value)} className="h-11 rounded-xl" /></div>
        </div>
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-secondary p-5 sm:flex-row sm:items-center">
          <div><p className="font-semibold text-secondary-foreground">{sel.mode}: {from || "—"} → {to || "—"}</p><p className="text-sm text-muted-foreground">{sel.desc}</p>
            <p className="mt-1 font-display text-xl font-bold text-primary">from {formatINR(sel.from)}{sel.mode === "Cabs" ? " / km" : ""}</p></div>
          <BookingDialog item={{ name: `${sel.mode.replace(/s$/, "")} ${from} → ${to}`, type: "transport", location: `${from} to ${to}`, price: sel.mode === "Cabs" ? sel.from * 300 : sel.from, unit: sel.mode === "Cabs" ? "per trip (≈300 km)" : "per seat" }} />
        </div>
      </div>
    </div>
  );
}
