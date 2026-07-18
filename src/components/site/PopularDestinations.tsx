import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock } from "lucide-react";
import { destinations } from "@/data/destinations";

export function PopularDestinations({ limit }: { limit?: number }) {
  const list = limit ? destinations.slice(0, limit) : destinations;
  return (
    <section className="py-24 container mx-auto px-4 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-primary/70 font-semibold mb-2">Wanderlust Awaits</div>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">Popular Destinations</h2>
        </div>
        <Link to="/destinations" className="text-sm font-semibold text-primary hover:text-primary-glow inline-flex items-center gap-1">
          View all <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((d, i) => (
          <article key={d.slug} className="group relative rounded-3xl overflow-hidden hover-lift bg-card shadow-soft cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden">
              <img src={d.image} alt={d.name} loading={i < 3 ? "eager" : "lazy"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]" />
            </div>
            <div className="absolute inset-0 bg-card-overlay" />
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-primary text-[11px] font-bold uppercase tracking-wider">{d.type}</div>
            <div className="absolute bottom-0 inset-x-0 p-6 text-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-2xl font-bold">{d.name}</h3>
                <span className="text-gold text-sm font-semibold">From ₹{d.fromPrice.toLocaleString("en-IN")}</span>
              </div>
              <p className="text-sm text-white/85 mb-3 line-clamp-2">{d.blurb}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-white/80"><Clock className="w-3.5 h-3.5" /> {d.duration}</span>
                <Link to="/packages" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gold-gradient text-gold-foreground font-semibold">
                  Explore <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
