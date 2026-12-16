import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Menu, X, Plane, User as UserIcon, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

const links = [
  { to: "/destinations", label: "Destinations" },
  { to: "/hotels", label: "Hotels" },
  { to: "/packages", label: "Packages" },
  { to: "/transport", label: "Transport" },
  { to: "/plan", label: "Plan a Trip" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/90 shadow-soft backdrop-blur-md" : "bg-background/70 backdrop-blur-sm"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
            <Plane className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold text-foreground">The Art of <span className="text-primary">Travel</span></span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground" activeProps={{ className: "bg-secondary text-secondary-foreground" }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <Button asChild variant="ghost" className="rounded-full"><Link to="/bookings"><UserIcon className="h-4 w-4" />My Bookings</Link></Button>
              <Button variant="outline" size="icon" className="rounded-full" onClick={signOut} aria-label="Sign out"><LogOut className="h-4 w-4" /></Button>
            </>
          ) : (
            <Button asChild className="rounded-full bg-gradient-primary shadow-soft"><Link to="/auth">Login / Sign up</Link></Button>
          )}
        </div>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <div className="animate-fade-up border-t border-border bg-background px-4 pb-4 lg:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-medium text-foreground hover:bg-secondary">{l.label}</Link>
          ))}
          {user ? (
            <div className="mt-2 flex gap-2">
              <Button asChild className="flex-1 rounded-full"><Link to="/bookings" onClick={() => setOpen(false)}>My Bookings</Link></Button>
              <Button variant="outline" className="rounded-full" onClick={() => { setOpen(false); void signOut(); }}>Sign out</Button>
            </div>
          ) : (
            <Button asChild className="mt-2 w-full rounded-full bg-gradient-primary"><Link to="/auth" onClick={() => setOpen(false)}>Login / Sign up</Link></Button>
          )}
        </div>
      )}
    </header>
  );
}
