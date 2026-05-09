import { useEffect, useRef, useState } from "react";
import { Sparkles, Compass, HeartHandshake, BadgeCheck, Globe2, Wallet } from "lucide-react";

const reasons = [
  { icon: Sparkles, title: "Personalized Itineraries", desc: "Every trip designed around your taste, pace and budget." },
  { icon: Compass, title: "Experienced Planners", desc: "Years of know-how across India and 30+ international destinations." },
  { icon: HeartHandshake, title: "Reliable Support", desc: "On-call assistance before, during and after your journey." },
  { icon: BadgeCheck, title: "Trusted in Solapur", desc: "A homegrown agency built on word-of-mouth and repeat travelers." },
  { icon: Globe2, title: "Domestic & Global Reach", desc: "Bali, Dubai, Thailand, Maldives, Europe and every corner of India." },
  { icon: Wallet, title: "Flexible & Affordable", desc: "Smart pricing with EMI options and group discounts." },
];

const stats = [
  { n: 2500, label: "Happy Travelers", suffix: "+" },
  { n: 320, label: "Tours Organized", suffix: "+" },
  { n: 45, label: "Destinations Covered", suffix: "+" },
  { n: 100, label: "Personalized Service", suffix: "%" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setVal(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{val.toLocaleString("en-IN")}{suffix}</span>;
}

export function WhyChooseUs() {
  return (
    <section className="py-24 container mx-auto px-4 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="text-xs uppercase tracking-[0.25em] text-primary/70 font-semibold mb-2">Why Travelers Choose Us</div>
        <h2 className="font-display text-4xl md:text-5xl text-foreground">Trust. Comfort. Memories.</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {reasons.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="p-7 rounded-2xl bg-card border border-border/60 shadow-soft hover-lift">
            <div className="w-12 h-12 rounded-xl bg-primary-gradient text-primary-foreground grid place-items-center mb-4 shadow-soft">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-foreground mb-1">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-primary-gradient text-primary-foreground p-10 grid grid-cols-2 lg:grid-cols-4 gap-6 shadow-elegant">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-4xl md:text-5xl font-bold text-gradient-gold">
              <Counter to={s.n} suffix={s.suffix} />
            </div>
            <div className="text-xs md:text-sm uppercase tracking-wider text-primary-foreground/80 mt-2">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
