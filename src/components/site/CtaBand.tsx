import { Phone, MessageCircle, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";
import hero from "@/assets/hero.jpg";

export function CtaBand() {
  return (
    <section className="relative py-24 overflow-hidden">
      <img src={hero} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-primary/85" />
      <div className="relative container mx-auto px-4 lg:px-8 text-center text-primary-foreground">
        <Sparkles className="w-8 h-8 text-gold mx-auto mb-4" />
        <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">
          Start Planning Your <span className="text-gradient-gold">Next Journey</span> Today
        </h2>
        <p className="max-w-2xl mx-auto text-primary-foreground/85 mb-8">
          Speak directly with our travel experts. Free consultation, transparent pricing,
          unforgettable memories — guaranteed.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={SITE.phoneHref} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-gradient text-gold-foreground font-semibold shadow-gold hover:scale-[1.04] transition-transform">
            <Phone className="w-4 h-4" /> Call Now
          </a>
          <a href={SITE.whatsappHref} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[oklch(0.66_0.18_152)] text-white font-semibold hover:scale-[1.04] transition-transform">
            <MessageCircle className="w-4 h-4" /> WhatsApp Inquiry
          </a>
          <a href="#inquiry" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/15 backdrop-blur border border-white/30 text-white font-semibold hover:bg-white/25 transition">
            Get Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
