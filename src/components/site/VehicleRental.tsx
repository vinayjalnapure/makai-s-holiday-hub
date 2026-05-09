import { Users, MessageCircle } from "lucide-react";
import car from "@/assets/vehicle-car.jpg";
import suv from "@/assets/vehicle-suv.jpg";
import tempo from "@/assets/vehicle-tempo.jpg";
import bus from "@/assets/vehicle-bus.jpg";
import { SITE } from "@/lib/site";

const vehicles = [
  { img: car, name: "Sedan / Cars", seats: "4 Seater", purpose: "City rides, airport transfers, couple trips" },
  { img: suv, name: "SUVs", seats: "6–7 Seater", purpose: "Family outings, hill stations, comfortable long drives" },
  { img: tempo, name: "Tempo Traveller", seats: "12–17 Seater", purpose: "Friend groups, religious tours, multi-city trips" },
  { img: bus, name: "Luxury Buses", seats: "27–45 Seater", purpose: "Large groups, corporate tours, weddings" },
];

export function VehicleRental() {
  return (
    <section className="py-24 bg-secondary/40">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-primary/70 font-semibold mb-2">Travel In Comfort</div>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">Vehicle Rental Services</h2>
          <p className="text-muted-foreground mt-3">Sanitized fleet, experienced drivers and transparent pricing — door-to-door.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vehicles.map((v) => (
            <div key={v.name} className="bg-card rounded-2xl overflow-hidden shadow-soft hover-lift border border-border/50">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img src={v.img} alt={v.name} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-foreground">{v.name}</h3>
                <div className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold mt-1">
                  <Users className="w-3.5 h-3.5" /> {v.seats}
                </div>
                <p className="text-sm text-muted-foreground mt-2 mb-4">{v.purpose}</p>
                <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi, I want to book a ${v.name}.`)}`} target="_blank" rel="noopener"
                  className="w-full h-10 rounded-lg bg-primary-gradient text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-2 hover:scale-[1.02] transition">
                  <MessageCircle className="w-4 h-4" /> Inquire
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
