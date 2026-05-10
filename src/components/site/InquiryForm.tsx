import { useState } from "react";
import { Send, MessageCircle, MapPin, Calendar, Users, Wallet, Compass } from "lucide-react";
import { SITE } from "@/lib/site";

const inputCls = "w-full pl-11 pr-4 h-12 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none text-sm transition";

function Field({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="relative">
      <Icon className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-primary/60 pointer-events-none z-10" />
      {children}
    </div>
  );
}

export function InquiryForm({ id = "inquiry" }: { id?: string }) {
  const [form, setForm] = useState({
    destination: "",
    date: "",
    budget: "",
    travelers: "2",
    type: "Family",
    name: "",
    phone: "",
  });

  const upd = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((s) => ({ ...s, [k]: e.target.value }));

  const buildMsg = () =>
    `Hi Makai's Holidays!%0A%0AI'd like to plan a trip:%0A• Destination: ${form.destination || "—"}%0A• Travel Date: ${form.date || "—"}%0A• Budget: ${form.budget || "—"}%0A• Travelers: ${form.travelers}%0A• Tour Type: ${form.type}%0A• Name: ${form.name}%0A• Phone: ${form.phone}`;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/${SITE.whatsapp}?text=${buildMsg()}`, "_blank");
  };

  return (
    <section id={id} className="relative z-20 container mx-auto px-4 lg:px-8 py-16">
      <form
        onSubmit={onSubmit}
        className="bg-card rounded-3xl shadow-elegant border border-border/60 p-6 md:p-8 grid lg:grid-cols-12 gap-4"
      >
        <div className="lg:col-span-12 mb-1">
          <h2 className="font-display text-2xl md:text-3xl text-foreground">Plan Your Dream Trip</h2>
          <p className="text-sm text-muted-foreground mt-1">Tell us a few details — we'll craft a personalized itinerary within hours.</p>
        </div>

        <Field icon={MapPin}><input className={inputCls} placeholder="Destination (e.g. Bali)" value={form.destination} onChange={upd("destination")} /></Field>
        <Field icon={Calendar}><input type="date" className={inputCls} value={form.date} onChange={upd("date")} /></Field>
        <Field icon={Wallet}>
          <select className={inputCls} value={form.budget} onChange={upd("budget")}>
            <option value="">Budget per person</option>
            <option>₹10,000 – ₹25,000</option>
            <option>₹25,000 – ₹50,000</option>
            <option>₹50,000 – ₹1,00,000</option>
            <option>₹1,00,000+</option>
          </select>
        </Field>
        <Field icon={Users}><input type="number" min={1} className={inputCls} placeholder="Travelers" value={form.travelers} onChange={upd("travelers")} /></Field>
        <Field icon={Compass}>
          <select className={inputCls} value={form.type} onChange={upd("type")}>
            <option>Family</option><option>Honeymoon</option><option>Group</option><option>Religious</option><option>Corporate</option><option>Customized</option>
          </select>
        </Field>
        <Field icon={Users}><input className={inputCls} placeholder="Your name" value={form.name} onChange={upd("name")} /></Field>
        <div className="lg:col-span-2"><input className={inputCls.replace("pl-11","pl-4")} placeholder="Phone number" value={form.phone} onChange={upd("phone")} /></div>

        <button type="submit" className="lg:col-span-3 h-12 rounded-xl bg-primary-gradient text-primary-foreground font-semibold inline-flex items-center justify-center gap-2 shadow-soft hover:shadow-elegant hover:scale-[1.01] transition">
          <Send className="w-4 h-4" /> Send Inquiry
        </button>
        <a href={`https://wa.me/${SITE.whatsapp}?text=${buildMsg()}`} target="_blank" rel="noopener"
          className="lg:col-span-3 h-12 rounded-xl bg-[oklch(0.66_0.18_152)] text-white font-semibold inline-flex items-center justify-center gap-2 hover:scale-[1.01] transition">
          <MessageCircle className="w-4 h-4" /> WhatsApp Inquiry
        </a>
      </form>
    </section>
  );
}
