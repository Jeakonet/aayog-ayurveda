import { Leaf, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

// Simple LinkedIn SVG icon (react-icons/si version varies by package version)
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const quickLinks = ["Home", "Products", "About Us", "Blog", "Contact"];

const contactInfo = [
  {
    icon: Mail,
    text: "contact@aayogayurveda.com",
    href: "mailto:contact@aayogayurveda.com",
  },
  { icon: Phone, text: "+91-9876543210", href: "tel:+919876543210" },
  {
    icon: MapPin,
    text: "123 Herb Garden Lane, Mumbai 400001",
    href: undefined,
  },
];

const socialLinks: Array<{
  Icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
}> = [
  { Icon: SiFacebook, label: "Facebook", href: "#" },
  { Icon: SiInstagram, label: "Instagram", href: "#" },
  { Icon: SiX, label: "X / Twitter", href: "#" },
  { Icon: LinkedInIcon, label: "LinkedIn", href: "#" },
  { Icon: SiYoutube, label: "YouTube", href: "#" },
];

// Subtle leaf motif background SVG
function LeafPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-[0.06]"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="leaf-tile"
          patternUnits="userSpaceOnUse"
          width="120"
          height="120"
        >
          <path
            d="M60 110C60 110 20 85 20 52C20 33 39 18 60 18C81 18 100 33 100 52C100 85 60 110 60 110Z"
            fill="currentColor"
          />
          <path d="M60 110V18" stroke="white" strokeWidth="1" opacity="0.3" />
        </pattern>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="url(#leaf-tile)"
        className="text-primary-foreground"
      />
    </svg>
  );
}

interface FooterProps {
  cartCount?: number;
}

export function Footer({ cartCount = 0 }: FooterProps) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="relative bg-primary overflow-hidden"
      aria-label="Site footer"
    >
      <LeafPattern />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1 — About */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-primary-foreground/15 flex items-center justify-center flex-shrink-0">
                <Leaf
                  className="w-4 h-4 text-primary-foreground"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="font-display font-bold text-primary-foreground text-lg leading-tight">
                  Aayog
                </div>
                <div className="font-display text-primary-foreground/60 text-[10px] tracking-[0.2em] uppercase -mt-0.5">
                  Ayurveda
                </div>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 font-body leading-relaxed mb-6">
              Aayog Ayurveda is dedicated to bringing the ancient wisdom of
              Ayurveda to modern life through pure, potent, and certified herbal
              formulations.
            </p>
            {/* Social icons */}
            <div className="flex gap-2.5" data-ocid="footer-social">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/25 flex items-center justify-center text-primary-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground/50"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-primary-foreground mb-5 text-sm tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3 list-none">
              {quickLinks.map((link) => {
                const id = link.toLowerCase().replace(/\s+/g, "-");
                return (
                  <li key={link}>
                    <a
                      href={`#${id}`}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground font-body transition-smooth hover:translate-x-1 inline-flex items-center gap-1.5 group"
                      onClick={(e) => {
                        const el = document.querySelector(`#${id}`);
                        if (el) {
                          e.preventDefault();
                          el.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      data-ocid={`footer-link-${id}`}
                    >
                      <span className="opacity-0 group-hover:opacity-100 text-primary-foreground/50 transition-smooth">
                        →
                      </span>
                      {link}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div>
            <h3 className="font-display font-semibold text-primary-foreground mb-5 text-sm tracking-wider uppercase">
              Contact Info
            </h3>
            <ul className="space-y-4 list-none">
              {contactInfo.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon
                    className="w-4 h-4 text-primary-foreground/50 mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  {href ? (
                    <a
                      href={href}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground font-body transition-smooth break-words"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm text-primary-foreground/70 font-body break-words">
                      {text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Follow Us / Newsletter teaser */}
          <div>
            <h3 className="font-display font-semibold text-primary-foreground mb-5 text-sm tracking-wider uppercase">
              Follow Us
            </h3>
            <p className="text-sm text-primary-foreground/70 font-body leading-relaxed mb-5">
              Stay inspired with daily Ayurvedic wisdom, product updates, and
              exclusive wellness content.
            </p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${label}`}
                  className="inline-flex items-center gap-1.5 bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground text-xs font-body px-3 py-1.5 rounded-full transition-smooth"
                >
                  <Icon className="w-3 h-3" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="border-t border-primary-foreground/15 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/50 font-body text-center sm:text-left">
            © {year} Aayog Ayurveda. All rights reserved. Made with 🌿
          </p>
          <p className="text-xs text-primary-foreground/50 font-body">
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground transition-smooth underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>

      {/* Floating cart indicator */}
      {cartCount > 0 && (
        <output
          className="fixed bottom-6 right-6 bg-primary text-primary-foreground rounded-full px-5 py-3 shadow-elevated flex items-center gap-2 font-body font-medium text-sm z-50"
          aria-live="polite"
          data-ocid="cart-indicator"
        >
          🛒 {cartCount} item{cartCount !== 1 ? "s" : ""} in cart
        </output>
      )}
    </footer>
  );
}
