import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import taj from "@/assets/dest-kashmir.jpg";
import goa from "@/assets/dest-goa.jpg";
import honeymoon from "@/assets/dest-bali.jpg";
import dubai from "@/assets/dest-dubai.jpg";

export function PopularDestinations() {
  return (
    <section id="destinations" className="px-4 md:px-6 py-20 md:py-24 bg-card">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-wrap justify-between items-end gap-4 mb-12">
          <div className="max-w-xl">
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-bold mb-3">Wanderlust Awaits</div>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-primary mb-4">
              Popular Destinations
            </h2>
            <p className="text-primary/60">
              Experience the pinnacle of luxury travel with our hand-picked domestic and international tours.
            </p>
          </div>
          <Link
            to="/destinations"
            className="text-primary font-bold border-b-2 border-gold pb-1 hover:text-gold transition-colors inline-flex items-center gap-1"
          >
            View all tours <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:h-[600px]">
          {/* Featured large tile */}
          <Link
            to="/destinations"
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl bg-primary min-h-[300px]"
          >
            <img
              src={taj}
              alt="Kashmir Valley"
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <span className="text-gold text-xs font-bold uppercase tracking-widest mb-2 block">Heritage & Nature</span>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold">Kashmir Valley</h3>
              <p className="text-white/75 text-sm mt-2 max-w-xs">Shikara rides, Gulmarg gondolas, snow-capped Pahalgam.</p>
            </div>
          </Link>

          <Link to="/destinations" className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-3xl min-h-[220px]">
            <img
              src={goa}
              alt="Goa Retreat"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/40 transition" />
            <div className="absolute bottom-6 left-6 text-white">
              <span className="text-gold text-[10px] font-bold uppercase tracking-widest">Beach</span>
              <h3 className="font-display text-xl font-bold">Goa Retreat</h3>
            </div>
          </Link>

          {/* Tall Honeymoon tile */}
          <Link
            to="/destinations"
            className="md:col-span-1 md:row-span-2 relative group overflow-hidden rounded-3xl bg-primary border border-gold/30 min-h-[300px]"
          >
            <img
              src={honeymoon}
              alt="Honeymoon Specials"
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 border-2 border-gold/20 m-4 rounded-2xl pointer-events-none" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="text-gold text-[10px] font-bold uppercase tracking-widest">For Two</span>
              <h3 className="font-display text-2xl font-bold mb-4 mt-1">Honeymoon Specials</h3>
              <div className="h-1 w-12 bg-gold mb-4" />
              <p className="text-sm text-white/80">Crafting intimate moments in the world's most romantic hideaways.</p>
            </div>
          </Link>

          <Link to="/destinations" className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-3xl min-h-[220px]">
            <img
              src={dubai}
              alt="Dubai Luxury"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-primary/25 group-hover:bg-primary/40 transition" />
            <div className="absolute bottom-6 left-6 text-white">
              <span className="text-gold text-[10px] font-bold uppercase tracking-widest">Luxury</span>
              <h3 className="font-display text-xl font-bold">Dubai Luxury</h3>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
