import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Priya & Rohan", trip: "Bali Honeymoon", text: "Magical experience! Makai's planned every detail — from villas to sunset cruises. Felt like royalty throughout.", initial: "PR" },
  { name: "Sandeep Patil", trip: "Kashmir Family Tour", text: "From Solapur to Srinagar without a single hiccup. Hotels, cabs, sightseeing — all flawless. Highly recommended.", initial: "SP" },
  { name: "Anjali Kulkarni", trip: "Kedarnath Yatra", text: "A truly divine trip. The arrangements for our group of 18 were thoughtful and very well organized.", initial: "AK" },
  { name: "Vikram & Friends", trip: "Thailand Group Tour", text: "Best 6 days ever! Great hotels, smooth transfers and Makai's team was always one call away.", initial: "VF" },
  { name: "Manjusha Joshi", trip: "Dubai Family Vacation", text: "Burj Khalifa, desert safari, dhow cruise — everything was top-notch. Will travel again only with Makai's.", initial: "MJ" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-24 container mx-auto px-4 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="text-xs uppercase tracking-[0.25em] text-primary/70 font-semibold mb-2">Voices Of Happy Travelers</div>
        <h2 className="font-display text-4xl md:text-5xl text-foreground">Loved By Hundreds Of Families</h2>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <div className="bg-card rounded-3xl shadow-elegant border border-border/60 p-8 md:p-12 text-center relative">
          <Quote className="w-10 h-10 text-gold/40 absolute top-6 left-6" />
          <div className="flex justify-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="w-5 h-5 fill-gold text-gold" />
            ))}
          </div>
          <p key={i} className="text-lg md:text-xl text-foreground/90 leading-relaxed font-display italic mb-6 animate-fade-in-up">
            "{reviews[i].text}"
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary-gradient text-primary-foreground grid place-items-center font-bold">
              {reviews[i].initial}
            </div>
            <div className="text-left">
              <div className="font-semibold text-foreground">{reviews[i].name}</div>
              <div className="text-xs text-muted-foreground">{reviews[i].trip}</div>
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`review ${k+1}`}
              className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-2 bg-border"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
