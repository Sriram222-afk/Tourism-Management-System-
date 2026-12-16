import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Globe2, Users, Award } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/site/Stars";
import { Button } from "@/components/ui/button";
import kerala from "@/assets/kerala.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: pageMeta("About Us", "Meet The Art of Travel — passionate travel experts crafting journeys across India.") }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="animate-fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">About us</p>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">We believe travel is an art.</h1>
          <p className="mt-5 text-muted-foreground">The Art of Travel was born from a simple idea: exploring India should feel as beautiful as the destinations themselves. Our team of local experts handpicks every hotel, curates every package, and supports you at every step — so you can focus on making memories.</p>
          <p className="mt-4 text-muted-foreground">From the marble domes of Agra to the backwaters of Kerala, we've helped thousands of travellers discover the soul of India.</p>
          <Button asChild className="mt-6 rounded-full bg-gradient-primary"><Link to="/destinations">Start exploring</Link></Button>
        </div>
        <img src={kerala} alt="Tea hills of Kerala" loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
      </div>
      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[{ i: Users, n: "50,000+", t: "Happy travellers" }, { i: Globe2, n: "120+", t: "Destinations" }, { i: Award, n: "10 years", t: "Of expertise" }, { i: Heart, n: "4.8 / 5", t: "Average rating" }].map((s) => (
          <div key={s.t} className="card-lift rounded-3xl border border-border bg-card p-6 text-center shadow-soft"><s.i className="mx-auto h-8 w-8 text-primary" /><p className="mt-3 font-display text-3xl font-bold">{s.n}</p><p className="text-sm text-muted-foreground">{s.t}</p></div>
        ))}
      </div>
      <div className="mt-20"><SectionHeading eyebrow="Our promise" title="Thoughtful, honest, unforgettable" sub="Transparent pricing, verified partners and 24/7 human support on every trip." /></div>
    </div>
  );
}
