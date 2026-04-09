import { Award, FlaskConical, Leaf } from "lucide-react";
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

const features = [
  {
    icon: <Leaf className="w-9 h-9" />,
    emoji: "🌿",
    title: "100% Natural Ingredients",
    description:
      "Every herb we use is hand-selected from certified organic farms across the Himalayan foothills and the Western Ghats. No fillers, no carriers, no shortcuts — just pure botanical potency in every product.",
    badge: "Farm to Bottle",
    accent: "from-primary/15 to-primary/5",
  },
  {
    icon: <FlaskConical className="w-9 h-9" />,
    emoji: "⚗️",
    title: "No Chemicals or Synthetics",
    description:
      "Our formulations are completely free from artificial preservatives, synthetic binders, chemical colorants, and petrochemical additives. What nature makes pure, we keep pure.",
    badge: "Zero Chemicals",
    accent: "from-secondary/15 to-secondary/5",
  },
  {
    icon: <Award className="w-9 h-9" />,
    emoji: "✅",
    title: "Certified Ayurvedic",
    description:
      "All products carry AYUSH Ministry certification and are GMP compliant. Formulated by experienced Ayurvedic vaidyas with decades of clinical practice rooted in classical Ayurvedic texts.",
    badge: "AYUSH Certified",
    accent: "from-accent/15 to-accent/5",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 md:py-28 bg-muted/40 relative overflow-hidden"
      aria-labelledby="features-heading"
    >
      {/* Subtle organic shape top */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <SectionLabel>Our Promise</SectionLabel>
          <h2
            id="features-heading"
            className="text-display-2 text-foreground mb-4"
          >
            Why Choose Aayog Ayurveda?
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Every product we create is a commitment — to your health, to nature,
            and to the timeless science of Ayurveda.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
              data-ocid={`feature-card-${i + 1}`}
              className="group relative bg-card rounded-2xl p-8 shadow-subtle border border-border/50
                         hover:shadow-elevated hover:-translate-y-2 transition-smooth cursor-default"
            >
              {/* Top gradient strip */}
              <div
                className={`absolute top-0 left-6 right-6 h-1 rounded-b-full bg-gradient-to-r ${feature.accent} opacity-80`}
              />

              {/* Icon circle */}
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.accent} border border-primary/10
                             flex items-center justify-center mb-5 text-primary
                             group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground
                             group-hover:border-primary transition-smooth`}
              >
                {feature.icon}
              </div>

              {/* Badge */}
              <span className="inline-block text-xs text-primary font-body font-semibold bg-primary/10 px-3 py-1 rounded-full mb-4 border border-primary/15">
                {feature.badge}
              </span>

              {/* Content */}
              <h3 className="font-display font-semibold text-foreground text-xl mb-3 leading-snug">
                {feature.title}
              </h3>
              <p className="text-body-base text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Bottom leaf accent */}
              <div className="absolute bottom-5 right-5 opacity-10 group-hover:opacity-20 transition-smooth pointer-events-none">
                <svg
                  viewBox="0 0 40 50"
                  className="w-10 h-12 text-primary"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20 48C20 48 2 35 2 18C2 9.16 10.27 2 20 2C29.73 2 38 9.16 38 18C38 35 20 48 20 48Z" />
                </svg>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Subtle organic shape bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
