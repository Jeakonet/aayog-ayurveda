import { Leaf } from "lucide-react";
import { motion } from "motion/react";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-4">
      <Leaf className="w-4 h-4 text-primary" />
      <span className="text-label text-primary">{children}</span>
      <Leaf className="w-4 h-4 text-primary scale-x-[-1]" />
    </div>
  );
}

const lifestyleItems = [
  {
    id: "yoga",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&q=80",
    caption: "Daily Yoga",
    description:
      "Ground your body and awaken prana through daily asana practice",
    ring: "ring-primary/30",
  },
  {
    id: "meditation",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&q=80",
    caption: "Mindful Meditation",
    description: "Cultivate inner stillness and dissolve stress through dhyana",
    ring: "ring-secondary/30",
  },
  {
    id: "herbal",
    image:
      "https://images.unsplash.com/photo-1556760544-74068565f05c?w=300&q=80",
    caption: "Herbal Rituals",
    description: "Nourish the body with time-honored herbal preparations",
    ring: "ring-accent/30",
  },
  {
    id: "wellness",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&q=80",
    caption: "Holistic Wellness",
    description: "Integrate mind, body, and spirit for true holistic balance",
    ring: "ring-primary/25",
  },
];

export function LifestyleSection() {
  return (
    <section
      id="lifestyle"
      className="py-20 md:py-28 bg-background relative overflow-hidden"
      aria-labelledby="lifestyle-heading"
    >
      {/* Decorative background rings */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-primary/3" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <SectionLabel>The Aayog Lifestyle</SectionLabel>
          <h2
            id="lifestyle-heading"
            className="text-display-2 text-foreground mb-4"
          >
            Embrace the Ayurvedic Way of Life
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Healing goes beyond supplements. It's a daily practice of mindful
            living — woven into every breath, every meal, every moment.
          </p>
        </motion.div>

        {/* Circular image cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 lg:gap-10">
          {lifestyleItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
              data-ocid={`lifestyle-${item.id}`}
              className="group flex flex-col items-center text-center"
            >
              {/* Outer glow + ring frame */}
              <div className="relative mb-5">
                {/* Ambient glow */}
                <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl scale-110 opacity-0 group-hover:opacity-100 transition-smooth" />

                {/* Outer decorative ring */}
                <div
                  className={`absolute inset-0 rounded-full ring-4 ${item.ring} ring-offset-4 ring-offset-background
                               scale-100 group-hover:scale-[1.04] transition-smooth`}
                />

                {/* Image circle */}
                <div
                  className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-40 md:h-40 lg:w-48 lg:h-48
                               rounded-full overflow-hidden shadow-elevated border-4 border-card
                               group-hover:scale-105 transition-smooth"
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Soft vignette overlay */}
                  <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.15)]" />
                </div>

                {/* Number badge */}
                <div
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground
                               flex items-center justify-center text-xs font-display font-bold shadow-elevated
                               border-2 border-card group-hover:scale-110 transition-smooth"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>

              {/* Caption */}
              <h3 className="font-display font-semibold text-foreground text-base mb-1.5 leading-tight">
                {item.caption}
              </h3>
              <p className="text-xs text-muted-foreground font-body leading-relaxed max-w-[140px]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA nudge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-14"
        >
          <p className="text-body-base text-muted-foreground max-w-md mx-auto mb-6">
            Small daily rituals create lasting transformation. Begin your
            Ayurvedic journey with one mindful step.
          </p>
          <button
            type="button"
            data-ocid="lifestyle-learn-more"
            onClick={() =>
              document
                .querySelector("#benefits")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 text-primary font-body font-medium text-sm
                       border-b border-primary/40 hover:border-primary pb-0.5 transition-smooth group"
          >
            Discover our wellness philosophy
            <svg
              viewBox="0 0 20 20"
              className="w-4 h-4 group-hover:translate-x-1 transition-smooth"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 10h12M11 5l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
