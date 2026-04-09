import { Button } from "@/components/Button";
import { cn } from "@/lib/utils";
import { Leaf, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "About", href: "#benefits" },
  { label: "Contact", href: "#newsletter" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      data-ocid="navbar"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-elevated border-b border-border/60"
          : "bg-card/80 backdrop-blur-sm",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("#home")}
            className="flex items-center gap-2.5 group"
            data-ocid="nav-logo"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center shadow-soft group-hover:shadow-elevated transition-smooth">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-foreground text-lg tracking-tight">
                Aayog
              </div>
              <div className="font-display text-primary text-xs tracking-widest uppercase -mt-0.5">
                Ayurveda
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="text-muted-foreground hover:text-foreground font-body text-sm transition-smooth relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              data-ocid="nav-cta"
              onClick={() => scrollTo("#products")}
            >
              Shop Now
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-smooth"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            data-ocid="nav-hamburger"
          >
            {isOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300",
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
        data-ocid="nav-mobile-menu"
      >
        <div className="bg-card/98 backdrop-blur-md border-t border-border/60 px-4 pb-4 pt-2 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              className="block px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted font-body text-base transition-smooth"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <Button
              variant="primary"
              size="md"
              className="w-full"
              data-ocid="nav-cta-mobile"
              onClick={() => scrollTo("#products")}
            >
              Shop Now
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
