import { createFileRoute } from "@tanstack/react-router";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Gallery } from "@/components/site/Gallery";
import { CtaBand } from "@/components/site/CtaBand";
import office from "@/assets/office.jpg";
import { Award, Heart, MapPin } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Makai's Holidays — Travel Agency Near Solapur" },
      { name: "description", content: "Learn the story of Makai's Holidays — a passionate Solapur-based travel agency dedicated to crafting memorable journeys across India and the world." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-20">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary/70 font-semibold mb-3">Our Story</div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6">
              Travel With <span className="text-gradient-gold">Trust</span>, From Solapur To The World.
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Born in the heart of Solapur, Maharashtra, Makai's Holidays was built on one simple promise —
              every traveler deserves a journey that feels effortless, personal and unforgettable.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              From honeymoon villas in Bali to a family Yatra at Kedarnath, from a college reunion at Goa
              to a corporate offsite in Dubai — we plan it all with the warmth of a homegrown agency and
              the precision of a global tour operator.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Award, label: "Established 2025" },
                { icon: MapPin, label: "Based in Solapur" },
                { icon: Heart, label: "Customer First" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="p-4 rounded-xl bg-accent text-center">
                  <Icon className="w-5 h-5 text-primary mx-auto mb-1" />
                  <div className="text-xs font-semibold text-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src={office} alt="Makai's Holidays office in Solapur" className="rounded-3xl shadow-elegant w-full" />
            <div className="absolute -bottom-6 -left-6 bg-gold-gradient text-gold-foreground rounded-2xl p-5 shadow-gold max-w-[220px]">
              <div className="font-display text-3xl font-bold">2500+</div>
              <div className="text-xs font-semibold uppercase tracking-wider">Happy travelers since launch</div>
            </div>
          </div>
        </div>
      </section>
      <WhyChooseUs />
      <Gallery />
      <CtaBand />
    </>
  );
}
