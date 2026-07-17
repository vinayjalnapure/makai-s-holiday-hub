import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/packages", label: "Tours" },
  { to: "/destinations", label: "Destinations" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function LogoMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-gold p-1.5 rounded-sm">
        <div className="border border-primary px-2 py-0.5">
          <span className="font-display font-extrabold text-lg md:text-xl tracking-tighter text-primary">MAKAI'S</span>
        </div>
      </div>
      {!compact && (
        <span className="text-gold text-[10px] tracking-[0.3em] font-semibold uppercase hidden sm:inline">Holidays</span>
      )}
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 inset-x-0 z-50 bg-primary text-primary-foreground transition-shadow ${scrolled ? "shadow-elegant" : ""}`}>
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center">
          <LogoMark />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/85">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="hover:text-gold transition-colors"
              activeProps={{ className: "text-gold font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur px-4 py-2.5 rounded-full text-sm font-semibold transition"
          >
            <Phone className="w-4 h-4" /> Call Now
          </a>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener"
            className="bg-gold hover:bg-[oklch(0.82_0.13_88)] text-gold-foreground px-5 py-2.5 rounded-full text-sm font-bold shadow-gold transition"
          >
            Book Online
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-lg text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-primary-glow/95 border-t border-white/10">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg text-white hover:bg-white/10 font-medium"
              >
                {l.label}
              </Link>
            ))}
            <a href={SITE.phoneHref} className="mt-2 px-5 py-3 rounded-lg bg-white/10 text-white font-semibold text-center">
              Call {SITE.phone}
            </a>
            <a href={SITE.whatsappHref} target="_blank" rel="noopener" className="px-5 py-3 rounded-lg bg-gold text-gold-foreground font-semibold text-center">
              Book Online
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
