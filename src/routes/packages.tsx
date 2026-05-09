import { createFileRoute } from "@tanstack/react-router";
import { PackagesGrid } from "@/components/site/PackagesGrid";
import { CtaBand } from "@/components/site/CtaBand";
import { InquiryForm } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Tour Packages from Solapur — Makai's Holidays" },
      { name: "description", content: "Browse hand-crafted domestic and international tour packages from Solapur. Goa, Kashmir, Bali, Dubai, Thailand, Maldives and more." },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <>
      <section className="pt-40 pb-10 bg-primary-gradient text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Curated Itineraries</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold">Our Tour Packages</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mt-4">
            Every package is fully customizable. Tell us your dates and budget — we'll do the rest.
          </p>
        </div>
      </section>
      <PackagesGrid />
      <InquiryForm id="inquiry" />
      <div className="h-16" />
      <CtaBand />
    </>
  );
}
