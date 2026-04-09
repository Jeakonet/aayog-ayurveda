import { Button } from "@/components/Button";
import { CheckCircle2, Leaf, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";

const benefits = [
  "Reduces Stress & Anxiety",
  "Boosts Energy & Stamina",
  "Enhances Focus & Clarity",
  "Supports Immune Health",
];

// Decorative ring SVG drawn around the circular image
function DecorativeRing() {
  return (
    <svg
      viewBox="0 0 360 360"
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer dashed ring */}
      <circle
        cx="180"
        cy="180"
        r="170"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="8 12"
        className="text-primary/25"
      />
      {/* Mid soft ring */}
      <circle
        cx="180"
        cy="180"
        r="152"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="text-primary/15"
      />
      {/* Leaf ornaments */}
      {[0, 90, 180, 270].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x = 180 + 170 * Math.cos(rad);
        const y = 180 + 170 * Math.sin(rad);
        return (
          <g
            key={angle}
            transform={`translate(${x},${y}) rotate(${angle + 90})`}
          >
            <ellipse
              cx="0"
              cy="0"
              rx="6"
              ry="11"
              fill="currentColor"
              className="text-primary/40"
            />
            <line
              x1="0"
              y1="-11"
              x2="0"
              y2="11"
              stroke="currentColor"
              strokeWidth="0.8"
              className="text-primary/20"
            />
          </g>
        );
      })}
    </svg>
  );
}

interface FeaturedProductProps {
  onAddToCart?: () => void;
}

export function FeaturedProduct({ onAddToCart }: FeaturedProductProps) {
  return (
    <section
      id="featured"
      className="py-24 md:py-32 bg-muted/25 relative overflow-hidden"
    >
      {/* Subtle background leaf watermark */}
      <div className="absolute top-0 right-0 w-72 h-72 opacity-5 text-primary pointer-events-none select-none">
        <Leaf className="w-full h-full" />
      </div>
      <div className="absolute bottom-0 left-0 w-48 h-48 opacity-5 text-primary pointer-events-none select-none rotate-180">
        <Leaf className="w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-14"
        >
          <span className="w-8 h-px bg-primary/40" />
          <span className="text-label text-primary">
            Star of the Collection
          </span>
          <span className="w-8 h-px bg-primary/40" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">
          {/* LEFT — circular image with decorative ring */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-[380px] md:h-[380px]">
              {/* Glowing background aura */}
              <div className="absolute inset-[-16px] rounded-full bg-primary/8 blur-3xl" />

              {/* Decorative ring overlay */}
              <DecorativeRing />

              {/* Inner glow ring */}
              <div className="absolute inset-[20px] rounded-full border border-primary/20 pointer-events-none" />

              {/* Product image circle */}
              <div className="absolute inset-[24px] rounded-full overflow-hidden shadow-elevated border-[3px] border-card">
                <img
                  src="https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=600&q=80"
                  alt="Ashwagandha KSM-66 Premium Capsules"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating price badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                className="absolute -bottom-2 -right-2 md:bottom-4 md:right-[-16px] bg-card shadow-elevated rounded-2xl px-4 py-3 border border-border/50 text-center"
              >
                <div className="text-xs text-muted-foreground font-body">
                  Limited Offer
                </div>
                <div className="text-lg font-display font-bold text-primary">
                  25% OFF
                </div>
              </motion.div>

              {/* Floating rating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65, type: "spring", stiffness: 200 }}
                className="absolute -top-2 -left-2 md:top-4 md:left-[-16px] bg-card shadow-elevated rounded-2xl px-4 py-3 border border-border/50"
              >
                <div className="text-xs text-muted-foreground font-body">
                  Avg Rating
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-lg font-display font-bold text-foreground">
                    4.9
                  </span>
                  <span className="text-primary text-sm">★</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT — content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-7"
          >
            {/* Badge */}
            <span className="inline-flex items-center gap-2 bg-primary/12 text-primary text-sm font-body font-semibold px-4 py-2 rounded-full border border-primary/25">
              <Leaf className="w-4 h-4" />
              Featured Product
            </span>

            {/* Title */}
            <h2 className="text-display-2 text-foreground leading-tight">
              Ashwagandha <span className="text-primary italic">KSM-66</span>{" "}
              Premium Capsules
            </h2>

            {/* Description */}
            <p className="text-body-lg text-muted-foreground leading-relaxed">
              Our flagship Ashwagandha KSM-66 extract, clinically studied for
              stress relief, energy, and cognitive performance. Made with{" "}
              <strong className="text-foreground font-semibold">
                100% root extract
              </strong>{" "}
              for maximum potency — the gold standard in Ashwagandha
              supplementation.
            </p>

            {/* Benefits */}
            <ul className="space-y-3">
              {benefits.map((benefit, i) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-body-base text-foreground font-body">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>

            {/* Price block */}
            <div className="flex items-center gap-4 pt-2">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-display font-bold text-foreground">
                    ₹899
                  </span>
                  <span className="text-lg text-muted-foreground line-through font-body">
                    ₹1,199
                  </span>
                </div>
                <p className="text-xs text-muted-foreground font-body mt-1">
                  60 capsules · 2 month supply
                </p>
              </div>
              {/* Savings pill */}
              <span className="bg-primary/10 text-primary text-sm font-body font-semibold px-3 py-1.5 rounded-full border border-primary/20 whitespace-nowrap">
                Save ₹300
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-1">
              <Button
                variant="hero"
                size="lg"
                data-ocid="featured-buy-now"
                onClick={onAddToCart}
              >
                <ShoppingCart className="w-5 h-5" />
                Buy Now
              </Button>
              <Button
                variant="hero-outline"
                size="lg"
                data-ocid="featured-learn-more"
              >
                Learn More
              </Button>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 border-t border-border/40">
              {[
                "Free Shipping above ₹999",
                "30-Day Returns",
                "AYUSH Certified",
              ].map((item) => (
                <span
                  key={item}
                  className="text-xs text-muted-foreground font-body flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/60 inline-block flex-shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
