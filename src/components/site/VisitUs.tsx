import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { SITE } from "@/lib/site";

export function VisitUs() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Come Say Hello</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Visit Us</h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Drop by our office in Bhavani Peth, Solapur — our travel experts are ready to plan your next journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="space-y-4">
            <div className="flex gap-4 p-5 rounded-2xl bg-card border border-border/60 shadow-soft">
              <div className="w-11 h-11 rounded-xl bg-primary-gradient text-primary-foreground grid place-items-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Address</div>
                <div className="text-foreground font-medium">{SITE.address}</div>
              </div>
            </div>
            <div className="flex gap-4 p-5 rounded-2xl bg-card border border-border/60 shadow-soft">
              <div className="w-11 h-11 rounded-xl bg-primary-gradient text-primary-foreground grid place-items-center flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Phone</div>
                <a href={SITE.phoneHref} className="text-foreground font-medium hover:text-primary">{SITE.phone}</a>
              </div>
            </div>
            <div className="flex gap-4 p-5 rounded-2xl bg-card border border-border/60 shadow-soft">
              <div className="w-11 h-11 rounded-xl bg-primary-gradient text-primary-foreground grid place-items-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Hours</div>
                <div className="text-foreground font-medium">{SITE.hours}</div>
              </div>
            </div>
            <a
              href={SITE.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 rounded-xl bg-primary-gradient text-primary-foreground font-semibold inline-flex items-center justify-center gap-2 hover:scale-[1.01] transition shadow-elegant"
            >
              <Navigation className="w-4 h-4" /> Get Directions
            </a>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-elegant border border-border/60 min-h-[420px]">
            <iframe
              title="Makai's Holidays location"
              src={SITE.mapsEmbed}
              className="w-full h-full min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
