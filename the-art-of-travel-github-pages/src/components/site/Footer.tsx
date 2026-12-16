import { Link } from "@tanstack/react-router";
import { Plane, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground"><Plane className="h-5 w-5" /></span>
            <span className="font-display text-xl font-bold">The Art of Travel</span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">Crafting unforgettable journeys across incredible India — from the Himalayas to the backwaters.</p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((I, i) => (
              <a key={i} href="#" aria-label="Social link" className="grid h-9 w-9 place-items-center rounded-full bg-background text-primary transition hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground"><I className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/destinations" className="hover:text-primary">Destinations</Link></li>
            <li><Link to="/hotels" className="hover:text-primary">Hotels</Link></li>
            <li><Link to="/packages" className="hover:text-primary">Tour Packages</Link></li>
            <li><Link to="/transport" className="hover:text-primary">Transportation</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
            <li><Link to="/plan" className="hover:text-primary">Plan a Trip</Link></li>
            <li><Link to="/bookings" className="hover:text-primary">My Bookings</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" />MG Road, Bengaluru, Karnataka 560001</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-primary" />+91 98765 43210</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-primary" />hello@theartoftravel.in</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} The Art of Travel. All rights reserved.</div>
    </footer>
  );
}
