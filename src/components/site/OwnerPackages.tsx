import { useEffect, useState } from "react";
import { Check, ArrowRight, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SITE } from "@/lib/site";

type Pkg = {
  id: string;
  name: string;
  blurb: string;
  duration: string;
  from_price: number;
  type: string;
  image_url: string;
  highlights: string[];
};

export function OwnerPackages() {
  const [items, setItems] = useState<Pkg[]>([]);

  useEffect(() => {
    supabase
      .from("packages")
      .select("id,name,blurb,duration,from_price,type,image_url,highlights")
      .eq("active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data }) => setItems((data as Pkg[]) ?? []));
  }, []);

  if (items.length === 0) return null;

  const inquireUrl = (name: string) =>
    `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi! I'd like to inquire about the ${name} package.`)}`;

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-primary/70 font-semibold mb-2">Fresh Additions</div>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-3">New Tour Packages</h2>
          <p className="text-muted-foreground">Recently curated by our team — book before they're gone.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((p) => (
            <article key={p.id} className="bg-card rounded-3xl overflow-hidden shadow-soft hover-lift border border-border/50 flex flex-col">
              {p.image_url && (
                <div className="relative h-56 overflow-hidden">
                  <img src={p.image_url} alt={p.name} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-[1.2s]" />
                  {p.duration && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold-gradient text-gold-foreground text-[11px] font-bold uppercase tracking-wider">{p.duration}</div>
                  )}
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-2xl font-bold text-foreground">{p.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 mb-4">{p.blurb}</p>
                {p.highlights?.length > 0 && (
                  <ul className="space-y-1.5 mb-5 flex-1">
                    {p.highlights.map((h) => (
                      <li key={h} className="text-sm text-foreground/80 flex items-start gap-2">
                        <Check className="w-4 h-4 mt-0.5 text-gold flex-shrink-0" /> {h}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Starting from</div>
                    <div className="font-display text-2xl font-bold text-primary">₹{p.from_price.toLocaleString("en-IN")}<span className="text-xs font-normal text-muted-foreground">/person</span></div>
                  </div>
                  {p.type && <span className="text-[11px] px-2.5 py-1 rounded-full bg-accent text-accent-foreground font-semibold">{p.type}</span>}
                </div>
                <div className="flex gap-2">
                  <a href={inquireUrl(p.name)} target="_blank" rel="noopener"
                    className="flex-1 h-11 rounded-xl bg-primary-gradient text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-1 hover:shadow-elegant transition">
                    Book Now <ArrowRight className="w-4 h-4" />
                  </a>
                  <a href={inquireUrl(p.name)} target="_blank" rel="noopener"
                    className="h-11 px-4 rounded-xl border-2 border-primary/15 text-primary text-sm font-semibold inline-flex items-center justify-center gap-1 hover:bg-accent transition">
                    <MessageCircle className="w-4 h-4" /> Inquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
