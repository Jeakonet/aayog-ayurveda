import { Leaf, Package, ShoppingCart, Sparkles, Truck } from "lucide-react";
import { motion } from "motion/react";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-4">
      <Leaf className="w-4 h-4 text-primary" aria-hidden="true" />
      <span className="text-label text-primary">{children}</span>
      <Leaf className="w-4 h-4 text-primary scale-x-[-1]" aria-hidden="true" />
    </div>
  );
}

const steps = [
  {
    icon: ShoppingCart,
    emoji: "🛒",
    number: "01",
    title: "Choose Product",
    description:
      "Browse our curated collection of authentic Ayurvedic formulations crafted by expert physicians.",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Package,
    emoji: "📦",
    number: "02",
    title: "Order Online",
    description:
      "Secure checkout with multiple payment options and fast, reliable delivery across all of India.",
    color: "from-secondary/20 to-secondary/5",
  },
  {
    icon: Truck,
    emoji: "🚚",
    number: "03",
    title: "Get Delivered",
    description:
      "Receive your order in premium eco-friendly packaging, safely delivered to your doorstep.",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Sparkles,
    emoji: "✨",
    number: "04",
    title: "Feel Better",
    description:
      "Experience the transformative benefits of ancient Ayurvedic wisdom as nature intended.",
    color: "from-primary/20 to-primary/5",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <SectionLabel>Simple Process</SectionLabel>
          <h2 className="text-display-2 text-foreground mb-4">
            Your Wellness Journey
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Starting your Ayurvedic healing journey is as simple as four mindful
            steps.
          </p>
        </motion.div>

        {/* Steps grid with connecting line */}
        <div className="relative">
          {/* Desktop connecting dashed line */}
          <div
            className="hidden md:block absolute top-10 left-[calc(12.5%+2rem)] right-[calc(12.5%+2rem)] h-px"
            aria-hidden="true"
          >
            <svg
              width="100%"
              height="2"
              className="overflow-visible"
              role="presentation"
            >
              <title>Step connector line</title>
              <line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke="currentColor"
                strokeDasharray="8 6"
                strokeWidth="1.5"
                className="text-primary/30"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.13, duration: 0.55 }}
                  data-ocid={`how-step-${step.number}`}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Step number badge + icon */}
                  <div className="relative mb-6">
                    {/* Outer soft ring */}
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} border-2 border-primary/15 flex items-center justify-center shadow-subtle group-hover:shadow-elevated group-hover:scale-110 transition-smooth relative z-10`}
                    >
                      <Icon
                        className="w-8 h-8 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    {/* Step number pill */}
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-display font-bold shadow-soft z-20">
                      {i + 1}
                    </div>
                  </div>

                  {/* Large emoji accent */}
                  <div
                    className="text-3xl mb-3 group-hover:scale-110 transition-smooth"
                    role="presentation"
                  >
                    {step.emoji}
                  </div>

                  <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed max-w-[200px]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.55 }}
          className="mt-16 bg-gradient-to-r from-primary/8 via-primary/5 to-primary/8 rounded-2xl border border-primary/15 px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="text-center sm:text-left">
            <p className="font-display font-semibold text-foreground text-lg">
              Ready to begin your healing journey?
            </p>
            <p className="text-sm text-muted-foreground font-body mt-1">
              Join 50,000+ customers who have discovered the power of Ayurveda.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body font-semibold px-7 py-3 rounded-[14px] shadow-elevated hover:opacity-90 hover:-translate-y-0.5 transition-smooth text-base whitespace-nowrap flex-shrink-0"
            onClick={() => {
              document
                .querySelector("#products")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            data-ocid="how-it-works-cta"
          >
            <ShoppingCart className="w-5 h-5" aria-hidden="true" />
            Shop Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
