import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { SITE } from "@/lib/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/packages", label: "Packages" },
  { to: "/destinations", label: "Destinations" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl shadow-soft border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between h-20 py-3">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl overflow-hidden ring-2 ring-gold/40 shadow-soft">
            <img src={logo} alt="Makai's Holidays logo" className="w-full h-full object-cover" />
          </div>
          <div className="leading-tight">
            <div className={`font-display font-bold text-lg ${scrolled ? "text-foreground" : "text-white"}`}>
              Makai's Holidays
            </div>
            <div className={`text-[11px] uppercase tracking-widest ${scrolled ? "text-muted-foreground" : "text-white/80"}`}>
              Solapur • Since 2025
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                scrolled
                  ? "text-foreground/80 hover:text-primary hover:bg-accent"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
              activeProps={{
                className: scrolled
                  ? "px-4 py-2 rounded-full text-sm font-semibold text-primary bg-accent"
                  : "px-4 py-2 rounded-full text-sm font-semibold text-white bg-white/15",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-foreground/90 hover:text-primary transition-colors"
            style={{ color: scrolled ? undefined : "white" }}
          >
            <Phone className="w-4 h-4" /> {SITE.phone}
          </a>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener"
            className="px-5 py-2.5 rounded-full bg-gold-gradient text-gold-foreground text-sm font-semibold shadow-gold hover:scale-[1.03] transition-transform"
          >
            Plan My Trip
          </a>
        </div>

        <button
          className={`lg:hidden p-2 rounded-lg ${scrolled ? "text-foreground" : "text-white"}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-t border-border shadow-elegant animate-fade-in-up">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg text-foreground hover:bg-accent font-medium"
              >
                {l.label}
              </Link>
            ))}
            <a href={SITE.whatsappHref} target="_blank" rel="noopener" className="mt-2 px-5 py-3 rounded-lg bg-gold-gradient text-gold-foreground font-semibold text-center">
              WhatsApp Us
            </a>
            <a href={SITE.phoneHref} className="px-5 py-3 rounded-lg bg-primary-gradient text-primary-foreground font-semibold text-center">
              Call {SITE.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
