import { Button } from "@/components/Button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

function CornerLeaf({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 60 75"
      className={`absolute pointer-events-none ${className}`}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M30 72C30 72 3 52 3 27C3 13.74 15.4 3 30 3C44.6 3 57 13.74 57 27C57 52 30 72 30 72Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path
        d="M30 72V3"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.1"
      />
      {/* Side veins */}
      <path
        d="M30 20 Q45 28 50 42"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.08"
        fill="none"
      />
      <path
        d="M30 20 Q15 28 10 42"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.08"
        fill="none"
      />
    </svg>
  );
}

export function PromoBanner() {
  return (
    <section className="py-14 px-4 md:px-8" aria-label="Promotional offer">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl shadow-elevated px-6 sm:px-12 md:px-16 py-14 md:py-18 text-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(27 0.14 142) 0%, oklch(35 0.17 142) 40%, oklch(28 0.12 120) 100%)",
          }}
          data-ocid="promo-banner"
        >
          {/* Radial glow overlays */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-15 blur-3xl"
              style={{ background: "oklch(65 0.14 100)" }}
            />
            <div
              className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
              style={{ background: "oklch(60 0.1 160)" }}
            />
          </div>

          {/* Organic mesh texture */}
          <div
            className="absolute inset-0 pointer-events-none opacity-5"
            aria-hidden="true"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 35%, oklch(75 0.1 120) 1px, transparent 1px), radial-gradient(circle at 75% 65%, oklch(75 0.1 120) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Corner leaf decorations */}
          <CornerLeaf
            className="w-24 h-28 text-primary-foreground"
            style={{ top: "-10px", right: "20px" }}
          />
          <CornerLeaf
            className="w-16 h-20 text-primary-foreground rotate-180"
            style={{ bottom: "-8px", left: "30px" }}
          />
          <CornerLeaf
            className="w-12 h-14 text-primary-foreground rotate-[120deg]"
            style={{ top: "20px", left: "10px" }}
          />
          <CornerLeaf
            className="w-10 h-12 text-primary-foreground -rotate-[60deg]"
            style={{ bottom: "15px", right: "40px" }}
          />

          {/* Content */}
          <div className="relative z-10 space-y-5">
            {/* Pill label */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <span
                className="inline-flex items-center gap-2 text-xs font-body font-semibold px-5 py-2 rounded-full tracking-widest uppercase border"
                style={{
                  background: "oklch(65 0.14 100 / 0.18)",
                  borderColor: "oklch(75 0.1 120 / 0.35)",
                  color: "oklch(92 0.04 80)",
                }}
              >
                <svg
                  viewBox="0 0 16 16"
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="8" cy="8" r="3" />
                  <path
                    d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.41 1.41M11.54 11.54l1.41 1.41M11.54 4.46l-1.41 1.41M4.95 11.54l-1.41 1.41"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                Limited Time Offer
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="font-display font-bold tracking-tight leading-tight"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 3rem)",
                color: "oklch(96 0.02 80)",
              }}
            >
              Start Your Healing Journey
            </motion.h2>

            {/* Sub text */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="font-body text-base md:text-lg max-w-xl mx-auto leading-relaxed"
              style={{ color: "oklch(88 0.03 90)" }}
            >
              Get{" "}
              <strong style={{ color: "oklch(92 0.06 90)" }}>20% off</strong>{" "}
              your first order with code{" "}
              <span
                className="font-mono font-bold px-2.5 py-0.5 rounded-lg text-sm"
                style={{
                  background: "oklch(65 0.14 100 / 0.22)",
                  color: "oklch(92 0.06 90)",
                  border: "1px solid oklch(75 0.1 120 / 0.3)",
                }}
              >
                AYURVEDA20
              </span>
              . Free shipping on orders above ₹999.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              className="pt-2"
            >
              <Button
                variant="secondary"
                size="xl"
                data-ocid="promo-claim-offer"
                onClick={() => {
                  document
                    .querySelector("#products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-semibold shadow-elevated hover:shadow-soft transition-smooth"
                style={{
                  background: "oklch(96 0.03 80)",
                  color: "oklch(27 0.14 142)",
                  borderColor: "oklch(96 0.03 80)",
                }}
              >
                Claim Your Offer
                <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap items-center justify-center gap-5 pt-3"
            >
              {["Free Returns", "Lab Tested", "AYUSH Certified"].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 text-xs font-body"
                  style={{ color: "oklch(80 0.04 100)" }}
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="w-3.5 h-3.5"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="8"
                      cy="8"
                      r="7"
                      stroke="currentColor"
                      strokeOpacity="0.5"
                    />
                    <path
                      d="M5 8l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
