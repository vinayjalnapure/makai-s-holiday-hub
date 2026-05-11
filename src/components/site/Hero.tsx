import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Star, ShieldCheck, Heart, Phone } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      <img src={hero} alt="Tropical paradise" className="absolute inset-0 w-full h-full object-cover scale-105" />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-primary/30" />

      <div className="relative container mx-auto px-4 lg:px-8 pt-28 pb-20 text-center text-white">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 mb-6 animate-fade-in-up">
          <Star className="w-3.5 h-3.5 text-gold fill-gold" />
          <span className="text-xs font-medium tracking-wide">Trusted Travel Agency • Solapur, Maharashtra</span>
        </div>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6 animate-fade-in-up [animation-delay:80ms]">
          Explore The World With <br />
          <span className="text-gradient-gold">Makai's Holidays</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/85 mb-10 animate-fade-in-up [animation-delay:160ms]">
          Customized domestic & international tour packages, honeymoon getaways and group journeys —
          crafted with care, delivered with trust.
        </p>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4 animate-fade-in-up [animation-delay:240ms]">
          <Link to="/packages" className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-gradient text-gold-foreground font-semibold shadow-gold hover:scale-[1.04] transition-transform">
            Explore Packages <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#inquiry" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/15 backdrop-blur border border-white/30 text-white font-semibold hover:bg-white/25 transition">
            Plan My Trip
          </a>
          <a href={SITE.whatsappHref} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[oklch(0.66_0.18_152)] text-white font-semibold hover:scale-[1.04] transition-transform">
            WhatsApp Inquiry
          </a>
          <a href={SITE.phoneHref} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-primary font-semibold hover:scale-[1.04] transition-transform shadow-elegant">
            <Phone className="w-4 h-4" /> Call Now
          </a>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-2 md:gap-6 max-w-2xl mx-auto animate-fade-in-up [animation-delay:340ms]">
          {[
            { icon: ShieldCheck, label: "100% Trusted" },
            { icon: Heart, label: "Personalized Care" },
            { icon: Star, label: "5★ Rated Service" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 backdrop-blur border border-white/15 text-xs md:text-sm">
              <Icon className="w-4 h-4 text-gold" />
              <span className="font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <a href="#inquiry" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 animate-float" aria-label="Scroll">
        <ChevronDown className="w-7 h-7" />
      </a>
    </section>
  );
}
