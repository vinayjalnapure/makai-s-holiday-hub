import goa from "@/assets/dest-goa.jpg";
import kashmir from "@/assets/dest-kashmir.jpg";
import bali from "@/assets/dest-bali.jpg";
import dubai from "@/assets/dest-dubai.jpg";
import maldives from "@/assets/dest-maldives.jpg";
import kedarnath from "@/assets/dest-kedarnath.jpg";
import himachal from "@/assets/dest-himachal.jpg";
import europe from "@/assets/dest-europe.jpg";
import thailand from "@/assets/thailand-beach.jpg";

export type Destination = {
  slug: string;
  name: string;
  country: string;
  image: string;
  blurb: string;
  duration: string;
  fromPrice: number;
  type: "Domestic" | "International" | "Religious";
  highlights: string[];
};

export const destinations: Destination[] = [
  { slug: "goa", name: "Goa", country: "India", image: goa, blurb: "Sunny beaches, Portuguese charm and unforgettable nightlife.", duration: "3N / 4D", fromPrice: 11999, type: "Domestic", highlights: ["Beach hopping","Cruise dinner","Water sports","Old Goa heritage"] },
  { slug: "kashmir", name: "Kashmir", country: "India", image: kashmir, blurb: "Heaven on earth – Dal Lake, Gulmarg gondolas and snow valleys.", duration: "5N / 6D", fromPrice: 24999, type: "Domestic", highlights: ["Shikara ride","Gulmarg gondola","Pahalgam valley","Sonmarg snow"] },
  { slug: "bali", name: "Bali", country: "Indonesia", image: bali, blurb: "Rice terraces, sacred temples and turquoise island vibes.", duration: "5N / 6D", fromPrice: 49999, type: "International", highlights: ["Ubud rice fields","Tanah Lot temple","Nusa Penida","Kuta beach"] },
  { slug: "dubai", name: "Dubai", country: "UAE", image: dubai, blurb: "Skyscrapers, golden deserts and luxury beyond imagination.", duration: "4N / 5D", fromPrice: 54999, type: "International", highlights: ["Burj Khalifa","Desert safari","Marina cruise","Global Village"] },
  { slug: "thailand", name: "Thailand", country: "Thailand", image: thailand, blurb: "Phi Phi islands, Bangkok temples and electric street food.", duration: "5N / 6D", fromPrice: 42999, type: "International", highlights: ["Phi Phi islands","Pattaya beach","Coral island","Safari World"] },
  { slug: "maldives", name: "Maldives", country: "Maldives", image: maldives, blurb: "Overwater villas in a postcard-perfect blue lagoon.", duration: "4N / 5D", fromPrice: 89999, type: "International", highlights: ["Water villa stay","Snorkeling","Sunset cruise","Spa rituals"] },
  { slug: "kedarnath", name: "Kedarnath", country: "India", image: kedarnath, blurb: "A divine Himalayan pilgrimage to the abode of Lord Shiva.", duration: "6N / 7D", fromPrice: 18999, type: "Religious", highlights: ["Kedarnath darshan","Badrinath","Haridwar Aarti","Rishikesh"] },
  { slug: "himachal", name: "Himachal Pradesh", country: "India", image: himachal, blurb: "Pine forests, snow peaks and cosy mountain towns.", duration: "5N / 6D", fromPrice: 16999, type: "Domestic", highlights: ["Manali","Solang valley","Shimla mall road","Kufri"] },
  { slug: "europe", name: "Europe", country: "Multi-country", image: europe, blurb: "Paris, Swiss Alps and the Mediterranean magic of Greece.", duration: "9N / 10D", fromPrice: 159999, type: "International", highlights: ["Eiffel Tower","Swiss Alps","Santorini","Rome Colosseum"] },
];
