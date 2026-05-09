import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={SITE.whatsappHref}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-[oklch(0.66_0.18_152)] opacity-50 animate-ping" />
      <span className="relative flex items-center gap-2 bg-[oklch(0.66_0.18_152)] text-white pl-4 pr-5 py-3.5 rounded-full shadow-elegant hover:scale-105 transition-transform">
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm font-semibold">Chat on WhatsApp</span>
      </span>
    </a>
  );
}
