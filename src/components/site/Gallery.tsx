import groupBeach from "@/assets/group-beach.jpg";
import groupThailand from "@/assets/group-thailand.jpg";
import office from "@/assets/office.jpg";
import goa from "@/assets/dest-goa.jpg";
import kashmir from "@/assets/dest-kashmir.jpg";
import bali from "@/assets/dest-bali.jpg";
import maldives from "@/assets/dest-maldives.jpg";
import garden from "@/assets/garden.jpg";
import zoo from "@/assets/zoo.jpg";

const items = [
  { src: groupThailand, span: "row-span-2", alt: "Group at Thailand temple" },
  { src: bali, span: "", alt: "Bali rice terraces" },
  { src: maldives, span: "", alt: "Maldives bungalows" },
  { src: groupBeach, span: "col-span-2", alt: "Beach group photo" },
  { src: kashmir, span: "row-span-2", alt: "Kashmir Dal Lake" },
  { src: goa, span: "", alt: "Goa beach sunset" },
  { src: garden, span: "", alt: "Garden tour" },
  { src: zoo, span: "col-span-2", alt: "Zoo park visit" },
  { src: office, span: "", alt: "Makai's office Solapur" },
];

export function Gallery() {
  return (
    <section className="py-24 bg-secondary/40">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-primary/70 font-semibold mb-2">Memories We've Made</div>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">Travel Gallery</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[200px] gap-3">
          {items.map((it, i) => (
            <div key={i} className={`relative overflow-hidden rounded-2xl group shadow-soft ${it.span}`}>
              <img src={it.src} alt={it.alt} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
