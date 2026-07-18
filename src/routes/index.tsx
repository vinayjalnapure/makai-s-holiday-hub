import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PopularDestinations } from "@/components/site/PopularDestinations";
import { PackagesGrid } from "@/components/site/PackagesGrid";
import { OwnerPackages } from "@/components/site/OwnerPackages";
import { Offers } from "@/components/site/Offers";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { VehicleRental } from "@/components/site/VehicleRental";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";
import { CtaBand } from "@/components/site/CtaBand";
import { FAQ } from "@/components/site/FAQ";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Makai's Holidays — Best Travel Agency in Solapur | Tour Packages" },
      { name: "description", content: "Plan domestic & international holidays from Solapur with Makai's Holidays. Honeymoon, family, religious, group & customized tour packages with trusted service." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <PopularDestinations limit={6} />
      <PackagesGrid limit={6} />
      <OwnerPackages />
      <Offers />
      <WhyChooseUs />
      <VehicleRental />
      <Testimonials />
      <Gallery />
      <InquiryForm />
      <CtaBand />
      <FAQ />
    </>
  );
}
