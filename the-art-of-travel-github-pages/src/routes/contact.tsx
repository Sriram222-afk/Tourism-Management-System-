import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/site/Stars";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: pageMeta("Contact Us", "Questions about a trip? Contact The Art of Travel team — we reply within hours.") }),
  component: Contact,
});

function Contact() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert(f);
    setSending(false);
    if (error) { toast.error("Couldn't send your message. Please try again."); return; }
    toast.success("Message sent! We'll get back to you soon.");
    setF({ name: "", email: "", subject: "", message: "" });
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionHeading eyebrow="Contact us" title="We'd love to hear from you" />
      <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="space-y-4">
          {[{ i: Phone, t: "Call us", d: "+91 98765 43210" }, { i: Mail, t: "Email", d: "hello@theartoftravel.in" }, { i: MapPin, t: "Visit", d: "MG Road, Bengaluru 560001" }].map((c) => (
            <div key={c.t} className="flex gap-4 rounded-3xl bg-secondary p-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-background text-primary"><c.i className="h-5 w-5" /></span><div className="min-w-0"><p className="font-semibold text-secondary-foreground">{c.t}</p><p className="break-words text-sm text-muted-foreground">{c.d}</p></div></div>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5"><Label htmlFor="cname">Name</Label><Input id="cname" required maxLength={100} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
            <div className="space-y-1.5"><Label htmlFor="cemail">Email</Label><Input id="cemail" type="email" required maxLength={255} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
          </div>
          <div className="space-y-1.5"><Label htmlFor="csub">Subject</Label><Input id="csub" maxLength={150} value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} /></div>
          <div className="space-y-1.5"><Label htmlFor="cmsg">Message</Label><Textarea id="cmsg" required maxLength={2000} rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></div>
          <Button type="submit" disabled={sending} className="rounded-full bg-gradient-primary px-8"><Send className="h-4 w-4" />{sending ? "Sending…" : "Send message"}</Button>
        </form>
      </div>
    </div>
  );
}
