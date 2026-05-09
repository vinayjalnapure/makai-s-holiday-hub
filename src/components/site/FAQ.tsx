import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "How do I book a tour with Makai's Holidays?", a: "Simply share your travel details via our inquiry form, WhatsApp or call us at +91 7947113729. Our experts will craft a personalized itinerary and confirm your booking with a small advance." },
  { q: "Do you offer customized tour packages?", a: "Absolutely. Every itinerary is tailored to your dates, budget, group size and travel style — be it honeymoon, family, religious or corporate." },
  { q: "Which destinations do you cover?", a: "All major Indian destinations including Goa, Kashmir, Himachal, Kedarnath, plus international favorites like Bali, Dubai, Thailand, Maldives, Singapore and Europe." },
  { q: "Do you arrange transportation from Solapur?", a: "Yes. We arrange cars, SUVs, tempo travellers and luxury buses for pickups, drops and complete tours starting right from Solapur." },
  { q: "Are flights and visas included in the package?", a: "Most international packages include flights and visa assistance. We'll clearly mention what's included and what's optional in your itinerary." },
  { q: "What about payment and cancellation?", a: "We accept UPI, bank transfer and cards. Cancellation terms are transparent and shared upfront based on the destination and supplier policies." },
];

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-24 container mx-auto px-4 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="text-xs uppercase tracking-[0.25em] text-primary/70 font-semibold mb-2">Got Questions?</div>
        <h2 className="font-display text-4xl md:text-5xl text-foreground">Frequently Asked</h2>
      </div>
      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((f, i) => {
          const isOpen = i === open;
          return (
            <div key={i} className="rounded-2xl bg-card border border-border/60 shadow-soft overflow-hidden">
              <button onClick={() => setOpen(isOpen ? -1 : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="font-semibold text-foreground">{f.q}</span>
                <span className="w-8 h-8 rounded-full bg-accent grid place-items-center text-primary flex-shrink-0">
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
