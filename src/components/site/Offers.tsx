import { useEffect, useState } from "react";
import { Sparkles, Tag, Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SITE } from "@/lib/site";

type Offer = {
  id: string;
  title: string;
  description: string;
  image_url: string;
  discount: string;
  valid_until: string | null;
};

export function Offers() {
  const [offers, setOffers] = useState<Offer[]>([]);

  useEffect(() => {
    supabase
      .from("offers")
      .select("id,title,description,image_url,discount,valid_until")
      .eq("active", true)
      .order("sort_order", { ascending: true })
      .then(({ data }) => setOffers((data as Offer[]) ?? []));
  }, []);

  if (offers.length === 0) return null;

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-2">
            <Sparkles className="w-4 h-4" /> Limited Time
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-3">Special Offers</h2>
          <p className="text-muted-foreground">Exclusive deals hand-picked for our travelers.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((o) => (
            <article key={o.id} className="group bg-card rounded-3xl overflow-hidden shadow-soft hover-lift border border-border/50">
              {o.image_url && (
                <div className="relative h-52 overflow-hidden">
                  <img src={o.image_url} alt={o.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]" />
                  {o.discount && (
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gold-gradient text-gold-foreground text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1">
                      <Tag className="w-3 h-3" /> {o.discount}
                    </div>
                  )}
                </div>
              )}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-foreground">{o.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{o.description}</p>
                {o.valid_until && (
                  <div className="mt-4 text-xs text-muted-foreground inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Valid until {new Date(o.valid_until).toLocaleDateString()}
                  </div>
                )}
                <a
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi! I'd like to know more about the offer: ${o.title}`)}`}
                  target="_blank"
                  rel="noopener"
                  className="mt-5 inline-flex h-10 px-5 rounded-xl bg-primary-gradient text-primary-foreground text-sm font-semibold items-center justify-center hover:shadow-elegant transition"
                >
                  Claim Offer
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
