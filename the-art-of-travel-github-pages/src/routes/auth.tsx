import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Plane } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: pageMeta("Login or Sign up", "Sign in to The Art of Travel to book trips and manage your bookings.") }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Welcome back!");
    navigate({ to: "/bookings" });
  }
  async function signUp(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}${import.meta.env.BASE_URL}`, data: { full_name: name } } });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    if (data.session) { navigate({ to: "/bookings" }); return; }
    toast.success("Check your email to confirm your account.");
  }

  return (
    <div className="mx-auto grid min-h-[75vh] max-w-md place-items-center px-4 py-14">
      <div className="w-full animate-fade-up rounded-3xl border border-border bg-card p-8 shadow-lift">
        <div className="mb-6 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground"><Plane className="h-6 w-6" /></span>
          <h1 className="mt-3 font-display text-2xl font-bold">Welcome to The Art of Travel</h1>
        </div>
        <Tabs defaultValue="login">
          <TabsList className="grid w-full grid-cols-2 rounded-full"><TabsTrigger value="login" className="rounded-full">Login</TabsTrigger><TabsTrigger value="signup" className="rounded-full">Sign up</TabsTrigger></TabsList>
          <TabsContent value="login">
            <form onSubmit={signIn} className="mt-4 space-y-4">
              <div className="space-y-1.5"><Label htmlFor="le">Email</Label><Input id="le" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              <div className="space-y-1.5"><Label htmlFor="lp">Password</Label><Input id="lp" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
              <Button type="submit" disabled={busy} className="w-full rounded-full bg-gradient-primary">Login</Button>
            </form>
          </TabsContent>
          <TabsContent value="signup">
            <form onSubmit={signUp} className="mt-4 space-y-4">
              <div className="space-y-1.5"><Label htmlFor="sn">Full name</Label><Input id="sn" required value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div className="space-y-1.5"><Label htmlFor="se">Email</Label><Input id="se" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              <div className="space-y-1.5"><Label htmlFor="sp">Password</Label><Input id="sp" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
              <Button type="submit" disabled={busy} className="w-full rounded-full bg-gradient-primary">Create account</Button>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
