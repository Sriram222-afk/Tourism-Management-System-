import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { CalendarDays, Users, MapPin, XCircle, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { formatINR } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { Button } from "@/components/ui/button";

const bookingsQuery = queryOptions({
  queryKey: ["bookings"],
  queryFn: async () => {
    const { data, error } = await supabase.from("bookings").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
});

export const Route = createFileRoute("/_authenticated/bookings")({
  head: () => ({ meta: pageMeta("My Bookings", "View and manage your trips, hotels and packages.") }),
  loader: ({ context }) => context.queryClient.ensureQueryData(bookingsQuery),
  errorComponent: () => <p className="p-10 text-center text-muted-foreground">Couldn't load your bookings. Please refresh.</p>,
  notFoundComponent: () => <p className="p-10 text-center">Not found</p>,
  component: BookingsPage,
});

function BookingsPage() {
  const { data } = useSuspenseQuery(bookingsQuery);
  const qc = useQueryClient();
  const cancel = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("bookings").update({ status: "cancelled" }).eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Booking cancelled"); void qc.invalidateQueries({ queryKey: ["bookings"] }); },
  });
  const remove = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("bookings").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Booking removed"); void qc.invalidateQueries({ queryKey: ["bookings"] }); },
  });
  const active = data.filter((b) => b.status !== "cancelled");
  const spent = active.reduce((a, b) => a + b.total_price, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-4xl font-bold">My Bookings</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[{ t: "Total bookings", v: String(data.length) }, { t: "Active trips", v: String(active.length) }, { t: "Total value", v: formatINR(spent) }].map((s) => (
          <div key={s.t} className="rounded-3xl bg-secondary p-5"><p className="text-sm text-muted-foreground">{s.t}</p><p className="font-display text-2xl font-bold text-primary">{s.v}</p></div>
        ))}
      </div>
      {data.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-border p-12 text-center">
          <p className="text-muted-foreground">You have no bookings yet.</p>
          <Button asChild className="mt-4 rounded-full bg-gradient-primary"><Link to="/destinations">Explore destinations</Link></Button>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {data.map((b) => (
            <li key={b.id} className="grid animate-fade-up gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate font-display text-xl font-bold">{b.item_name}</h3>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs capitalize text-secondary-foreground">{b.item_type}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${b.status === "cancelled" ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>{b.status}</span>
                </div>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  {b.location && <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{b.location}</span>}
                  <span className="flex items-center gap-1"><CalendarDays className="h-4 w-4" />{new Date(b.travel_date).toLocaleDateString("en-IN", { dateStyle: "medium" })}</span>
                  <span className="flex items-center gap-1"><Users className="h-4 w-4" />{b.guests} guest{b.guests > 1 ? "s" : ""}</span>
                </p>
              </div>
              <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                <p className="font-display text-2xl font-bold text-primary">{formatINR(b.total_price)}</p>
                {b.status !== "cancelled" ? (
                  <Button variant="outline" size="sm" className="rounded-full" onClick={() => cancel.mutate(b.id)}><XCircle className="h-4 w-4" />Cancel</Button>
                ) : (
                  <Button variant="ghost" size="sm" className="rounded-full text-destructive" onClick={() => remove.mutate(b.id)}><Trash2 className="h-4 w-4" />Remove</Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
