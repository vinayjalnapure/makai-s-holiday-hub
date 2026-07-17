import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="px-4 md:px-6 py-16 bg-primary text-white mt-24">
      <div className="container mx-auto max-w-7xl grid md:grid-cols-3 gap-12 items-start">
        {/* Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-gold p-1.5 rounded-sm">
              <div className="border border-primary px-2 py-0.5">
                <span className="font-display font-extrabold text-xl tracking-tighter text-primary">MAKAI'S</span>
              </div>
            </div>
            <span className="text-gold text-xs tracking-[0.3em] font-semibold uppercase">Holidays</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Expert travel consultants based in Solapur, dedicated to making your vacation dreams a reality with luxury and ease.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/makais.holidays"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-gold-foreground transition-all"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/makais.holidays"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-gold-foreground transition-all"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* HQ */}
        <div className="space-y-6 md:border-l md:border-white/10 md:pl-12">
          <h4 className="font-display text-xl font-bold text-gold">Our Headquarters</h4>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/5 rounded-lg">
                <MapPin className="w-5 h-5 text-gold" />
              </div>
              <p className="text-sm">
                <span className="block font-bold text-white">Bhavani Peth</span>
                Solapur, Maharashtra 413002
              </p>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/5 rounded-lg">
                <Phone className="w-5 h-5 text-gold" />
              </div>
              <p className="text-sm">
                <a href={SITE.phoneHref} className="block font-bold text-white hover:text-gold">{SITE.phone}</a>
                24/7 WhatsApp Support
              </p>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/5 rounded-lg">
                <Mail className="w-5 h-5 text-gold" />
              </div>
              <p className="text-sm">
                <a href={`mailto:${SITE.email}`} className="block font-bold text-white hover:text-gold">{SITE.email}</a>
                Reach out anytime
              </p>
            </div>
          </div>
        </div>

        {/* Vehicle Rentals CTA */}
        <div className="bg-primary-glow p-8 rounded-3xl space-y-4 border border-gold/20 shadow-elegant">
          <h4 className="font-display text-xl font-bold">Vehicle Rentals</h4>
          <p className="text-white/70 text-sm italic leading-relaxed">
            Need a ride for your local journey? We offer premium vehicle rentals and airport transfers across Solapur and nearby cities.
          </p>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener"
            className="block w-full text-center bg-gold text-gold-foreground py-3 rounded-xl font-bold hover:bg-[oklch(0.82_0.13_88)] transition-all"
          >
            Enquire Now
          </a>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl pt-12 mt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-[10px] tracking-widest uppercase font-bold">
        <span>© {new Date().getFullYear()} Makai's Holidays</span>
        <div className="flex gap-6">
          <span>Best Travel Agency in Solapur</span>
          <span>Domestic & International Tours</span>
        </div>
      </div>
    </footer>
  );
}
