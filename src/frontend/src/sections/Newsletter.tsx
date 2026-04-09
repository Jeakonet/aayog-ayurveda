import { Leaf, Mail } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// Decorative leaf SVG
function LeafDecor({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 60 80"
      className={`absolute pointer-events-none select-none ${className}`}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M30 78C30 78 4 58 4 30C4 15.16 16.27 4 30 4C43.73 4 56 15.16 56 30C56 58 30 78 30 78Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path
        d="M30 78V4"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.12"
      />
    </svg>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section id="newsletter" className="py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-gradient-to-br from-primary/12 via-secondary/8 to-primary/10 rounded-3xl border border-primary/20 shadow-elevated px-8 md:px-12 py-12 text-center"
        >
          {/* Decorative leaves */}
          <LeafDecor className="w-20 h-28 text-primary top-0 left-0 -translate-x-4 -translate-y-4" />
          <LeafDecor className="w-16 h-22 text-primary bottom-0 right-0 translate-x-4 translate-y-4 rotate-180" />
          <LeafDecor className="w-12 h-16 text-secondary top-1/2 right-4 -translate-y-1/2 rotate-45 opacity-70" />

          {/* Content */}
          <div className="relative z-10">
            {/* Icon */}
            <div className="w-14 h-14 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center mx-auto mb-5 text-primary shadow-soft">
              <Mail className="w-7 h-7" aria-hidden="true" />
            </div>

            {/* Label */}
            <div className="flex items-center justify-center gap-2 mb-3">
              <Leaf className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="text-label text-primary">Stay Connected</span>
              <Leaf
                className="w-4 h-4 text-primary scale-x-[-1]"
                aria-hidden="true"
              />
            </div>

            <h2 className="text-headline text-foreground mb-3">
              Join Our Wellness Community
            </h2>
            <p className="text-body-base text-muted-foreground mb-8 max-w-sm mx-auto">
              Subscribe for exclusive offers, Ayurvedic tips, and wellness
              insights delivered straight to your inbox.
            </p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <output
                    className="bg-primary/10 border border-primary/25 text-foreground px-6 py-4 rounded-2xl font-body font-medium text-base shadow-soft block"
                    data-ocid="newsletter-success"
                    aria-live="polite"
                  >
                    🌿 Thank you! You've joined our wellness family.
                  </output>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                  data-ocid="newsletter-form"
                  noValidate
                >
                  <div className="flex-1">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Enter your email address"
                      className="w-full bg-card border border-input rounded-[12px] px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring shadow-soft"
                      required
                      aria-required="true"
                      aria-describedby={error ? "newsletter-error" : undefined}
                      data-ocid="newsletter-input"
                    />
                    {error && (
                      <p
                        id="newsletter-error"
                        className="text-xs text-destructive mt-1.5 text-left"
                        role="alert"
                      >
                        {error}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-body font-semibold px-6 py-3 rounded-[12px] shadow-elevated hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-smooth text-sm whitespace-nowrap flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    data-ocid="newsletter-submit"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Subscribe
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Social proof */}
            {!subscribed && (
              <p className="text-xs text-muted-foreground font-body mt-4">
                🔒 No spam, ever. Unsubscribe anytime. Join 12,000+ subscribers.
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
