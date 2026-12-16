import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { formatINR } from "@/lib/data";

export type Bookable = { name: string; type: "destination" | "hotel" | "package" | "transport"; location?: string; price: number; unit?: string };

export function BookingDialog({ item, children }: { item: Bookable; children?: ReactNode }) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [saving, setSaving] = useState(false);
  const total = item.price * Math.max(1, guests);
  const today = new Date().toISOString().slice(0, 10);

  async function book() {
    if (!user) return;
    if (!date) { toast.error("Please choose a travel date"); return; }
    setSaving(true);
    const { error } = await supabase.from("bookings").insert({
      user_id: user.id, item_name: item.name, item_type: item.type, location: item.location ?? null,
      travel_date: date, guests: Math.max(1, guests), total_price: total,
    });
    setSaving(false);
    if (error) { toast.error("Booking failed. Please try again."); return; }
    await qc.invalidateQueries({ queryKey: ["bookings"] });
    toast.success(`${item.name} booked! 🎉`, { description: "See it in My Bookings." });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children ?? <Button className="rounded-full bg-gradient-primary shadow-soft transition hover:scale-105">Book Now</Button>}</DialogTrigger>
      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Book {item.name}</DialogTitle>
          <DialogDescription>{item.location ?? "India"} · {formatINR(item.price)} {item.unit ?? "per person"}</DialogDescription>
        </DialogHeader>
        {!user ? (
          <div className="space-y-4 py-2 text-center">
            <p className="text-muted-foreground">Please sign in to complete your booking.</p>
            <Button asChild className="w-full rounded-full bg-gradient-primary"><Link to="/auth">Login / Sign up</Link></Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="bdate">Travel date</Label><Input id="bdate" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} /></div>
            <div className="space-y-2"><Label htmlFor="bguests">Guests</Label><Input id="bguests" type="number" min={1} max={20} value={guests} onChange={(e) => setGuests(Number(e.target.value))} /></div>
            <div className="flex items-center justify-between rounded-xl bg-secondary p-4">
              <span className="text-sm text-secondary-foreground">Total</span>
              <span className="font-display text-2xl font-bold text-primary">{formatINR(total)}</span>
            </div>
            <Button onClick={book} disabled={saving} className="w-full rounded-full bg-gradient-primary">{saving ? "Booking…" : "Confirm Booking"}</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
