import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Lock } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-8 mt-24">
      <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-xl overflow-hidden ring-2 ring-gold/50">
              <img src={logo} alt="Makai's Holidays" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-display text-xl font-bold">Makai's Holidays</div>
              <div className="text-xs uppercase tracking-widest text-gold">Travel With Trust</div>
            </div>
          </div>
          <p className="text-primary-foreground/75 text-sm leading-relaxed mb-6">
            A trusted Solapur-based travel company crafting personalized domestic & international journeys, honeymoon getaways, religious tours and group adventures.
          </p>
          <div className="flex gap-3">
            {[
              { Icon: Facebook, href: "https://www.facebook.com/makais.holidays", label: "Facebook" },
              { Icon: Instagram, href: "https://www.instagram.com/makais.holidays", label: "Instagram" },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-gold-foreground grid place-items-center transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-display text-lg mb-4 text-gold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/packages" className="hover:text-gold">Packages</Link></li>
            <li><Link to="/destinations" className="hover:text-gold">Destinations</Link></li>
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-display text-lg mb-4 text-gold">Tour Categories</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li>Domestic Tour Packages</li>
            <li>International Tours</li>
            <li>Honeymoon Getaways</li>
            <li>Religious & Jyotirling Tours</li>
            <li>Group & Family Tours</li>
            <li>Customized Itineraries</li>
            <li>Vehicle Rentals</li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-display text-lg mb-4 text-gold">Reach Us</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-3"><MapPin className="w-4 h-4 mt-0.5 text-gold flex-shrink-0" /><span>{SITE.address}</span></li>
            <li className="flex gap-3"><Phone className="w-4 h-4 mt-0.5 text-gold" /><a href={SITE.phoneHref} className="hover:text-gold">{SITE.phone}</a></li>
            <li className="flex gap-3"><Mail className="w-4 h-4 mt-0.5 text-gold" /><a href={`mailto:${SITE.email}`} className="hover:text-gold">{SITE.email}</a></li>
            <li className="flex gap-3"><Clock className="w-4 h-4 mt-0.5 text-gold" /><span>{SITE.hours}</span></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 mt-12 pt-6 border-t border-white/10 text-xs text-primary-foreground/60 flex flex-col md:flex-row justify-between gap-2 items-center">
        <div>© {new Date().getFullYear()} Makai's Holidays. All rights reserved.</div>
        <div className="flex items-center gap-4">
          <span>Best Travel Agency in Solapur • Domestic & International Tour Packages</span>
          <Link to="/admin" aria-label="Owner login" className="w-7 h-7 rounded-full bg-white/10 hover:bg-gold hover:text-gold-foreground grid place-items-center transition-colors">
            <Lock className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
