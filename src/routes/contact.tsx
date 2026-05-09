import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { InquiryForm } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Makai's Holidays — Travel Agency in Solapur" },
      { name: "description", content: "Visit, call or WhatsApp Makai's Holidays in Bhavani Peth, Solapur. Open daily 10 AM – 8 PM." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="pt-40 pb-12 bg-primary-gradient text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">We'd Love To Hear From You</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold">Get In Touch</h1>
        </div>
      </section>

      <InquiryForm />

      <section className="py-20 container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-10">
        <div className="space-y-5">
          <h2 className="font-display text-3xl text-foreground">Visit Our Office</h2>
          <p className="text-muted-foreground">Drop by for a chat and a coffee — our travel experts are always happy to help.</p>
          {[
            { icon: MapPin, title: "Address", value: SITE.address },
            { icon: Phone, title: "Phone", value: SITE.phone, href: SITE.phoneHref },
            { icon: Mail, title: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
            { icon: Clock, title: "Hours", value: SITE.hours },
          ].map(({ icon: Icon, title, value, href }) => (
            <div key={title} className="flex gap-4 p-5 rounded-2xl bg-card border border-border/60 shadow-soft">
              <div className="w-11 h-11 rounded-xl bg-primary-gradient text-primary-foreground grid place-items-center flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{title}</div>
                {href ? <a href={href} className="text-foreground font-medium hover:text-primary">{value}</a>
                  : <div className="text-foreground font-medium">{value}</div>}
              </div>
            </div>
          ))}
          <a href={SITE.whatsappHref} target="_blank" rel="noopener"
            className="w-full h-12 rounded-xl bg-[oklch(0.66_0.18_152)] text-white font-semibold inline-flex items-center justify-center gap-2 hover:scale-[1.01] transition">
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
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
      </section>
    </>
  );
}
