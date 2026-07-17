import { ArrowRight, Phone } from "lucide-react";
import thailand from "@/assets/thailand-beach.jpg";
import maldives from "@/assets/dest-maldives.jpg";
import europe from "@/assets/dest-europe.jpg";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative px-4 md:px-6 py-16 md:py-24">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Copy */}
          <div className="lg:col-span-6 space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/10 rounded-full text-primary text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-gold" />
              Solapur's Premier Travel Agency
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.9] tracking-tight text-primary">
              Beyond the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">
                Ordinary.
              </span>
            </h1>

            <p className="text-lg text-primary/80 max-w-lg leading-relaxed">
              Makai's Holidays is your own passport to unforgettable journeys. From the vibrant streets of Bangkok to the serene beaches of Thailand, we curate luxury with precision.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#packages"
                className="bg-primary text-primary-foreground px-7 py-4 rounded-xl font-bold inline-flex items-center gap-2 hover:-translate-y-0.5 transition-transform shadow-elegant"
              >
                Explore Packages
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 border-2 border-primary/15 text-primary px-6 py-4 rounded-xl font-bold hover:bg-primary/5 transition"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-background bg-primary/15" />
                <div className="w-10 h-10 rounded-full border-2 border-background bg-gold/30" />
                <div className="w-10 h-10 rounded-full border-2 border-background bg-primary/25" />
              </div>
              <span className="text-sm font-semibold text-primary/80">500+ Happy Travelers</span>
            </div>
          </div>

          {/* Right: Image collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 relative">
            <div className="space-y-4 pt-12">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-elegant -rotate-2 hover:rotate-0 transition-transform duration-700">
                <img src={thailand} alt="Thailand longtail boat" className="w-full h-full object-cover" />
              </div>
              <div className="bg-gold p-6 rounded-3xl text-gold-foreground shadow-gold">
                <h4 className="font-display font-extrabold text-3xl tracking-tighter">150+</h4>
                <p className="text-sm font-medium mt-1">Global Destinations</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-elegant rotate-2 hover:rotate-0 transition-transform duration-700">
                <img src={maldives} alt="Maldives resort" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square rounded-3xl overflow-hidden shadow-elegant">
                <img src={europe} alt="European street" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
