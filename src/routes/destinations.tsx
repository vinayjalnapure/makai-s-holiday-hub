import { createFileRoute } from "@tanstack/react-router";
import { PopularDestinations } from "@/components/site/PopularDestinations";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Top Destinations — Makai's Holidays Solapur" },
      { name: "description", content: "Explore handpicked Indian and international destinations curated by Makai's Holidays for travelers from Solapur." },
    ],
  }),
  component: () => (
    <>
      <section className="pt-40 pb-6 bg-primary-gradient text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Where Will You Go Next?</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold">Top Destinations</h1>
        </div>
      </section>
      <PopularDestinations />
      <CtaBand />
    </>
  ),
});
