import { testimonials } from "@/data/testimonials";
import { Leaf, Star } from "lucide-react";
import { motion } from "motion/react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i <= Math.round(rating) ? "fill-primary text-primary" : "text-border"}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-4">
      <Leaf className="w-4 h-4 text-primary" aria-hidden="true" />
      <span className="text-label text-primary">{children}</span>
      <Leaf className="w-4 h-4 text-primary scale-x-[-1]" aria-hidden="true" />
    </div>
  );
}

// Decorative SVG quote mark
function QuoteMark() {
  return (
    <svg
      width="32"
      height="24"
      viewBox="0 0 32 24"
      fill="none"
      className="text-primary/20 mb-3"
      aria-hidden="true"
    >
      <path
        d="M0 24V14.4C0 10.56 0.933333 7.2 2.8 4.32C4.72 1.44 7.52 0 11.2 0V3.84C9.44 3.84 8.08 4.56 7.12 6C6.16 7.44 5.68 9.12 5.68 11.04H11.2V24H0ZM20.8 24V14.4C20.8 10.56 21.7333 7.2 23.6 4.32C25.52 1.44 28.32 0 32 0V3.84C30.24 3.84 28.88 4.56 27.92 6C26.96 7.44 26.48 9.12 26.48 11.04H32V24H20.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-muted/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <SectionLabel>Customer Stories</SectionLabel>
          <h2 className="text-display-2 text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Real experiences from those who have embraced the Ayurvedic path to
            wellness and found lasting transformation.
          </p>
        </motion.div>

        {/* Scrollable grid — 2 cols on md, 4 cols on xl */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.slice(0, 4).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              data-ocid={`testimonial-${t.id}`}
              className="group bg-card rounded-2xl p-7 shadow-subtle border border-border/50 hover:shadow-elevated hover:-translate-y-1 transition-smooth flex flex-col"
            >
              <QuoteMark />
              <StarRating rating={t.rating} />
              <p className="text-body-base text-foreground mt-4 mb-6 leading-relaxed italic flex-1">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                {/* Avatar circle with initials */}
                <div
                  className="w-11 h-11 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-display font-bold text-sm flex-shrink-0"
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div className="min-w-0">
                  <div className="font-display font-semibold text-foreground text-sm truncate">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground font-body truncate">
                    {t.location}
                  </div>
                  <div className="text-xs text-primary/70 font-body mt-0.5 truncate">
                    Verified: {t.product}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-14 py-8 border-t border-border/40"
        >
          {[
            { value: "50,000+", label: "Happy Customers" },
            { value: "4.9★", label: "Average Rating" },
            { value: "98%", label: "Recommend Us" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-display font-bold text-primary">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground font-body mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
