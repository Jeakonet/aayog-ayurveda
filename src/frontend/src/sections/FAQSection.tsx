import { faqs } from "@/data/faqs";
import { Leaf, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-4">
      <Leaf className="w-4 h-4 text-primary" aria-hidden="true" />
      <span className="text-label text-primary">{children}</span>
      <Leaf className="w-4 h-4 text-primary scale-x-[-1]" aria-hidden="true" />
    </div>
  );
}

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="faq" className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-display-2 text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-body-lg text-muted-foreground">
            Everything you need to know before starting your wellness journey
            with Aayog Ayurveda.
          </p>
        </motion.div>

        <ul
          className="space-y-3 list-none"
          data-ocid="faq-list"
          aria-label="Frequently asked questions"
        >
          {faqs.map((faq, i) => {
            const isOpen = openId === faq.id;
            return (
              <motion.li
                key={faq.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                className={`bg-card rounded-2xl border overflow-hidden shadow-subtle transition-smooth ${
                  isOpen
                    ? "border-primary/40 shadow-elevated"
                    : "border-border/50 hover:border-primary/20"
                }`}
                data-ocid={`faq-${faq.id}`}
              >
                <button
                  type="button"
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-muted/30 transition-smooth"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  id={`faq-btn-${faq.id}`}
                >
                  <span
                    className={`font-display font-semibold text-base leading-snug transition-smooth ${
                      isOpen ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-smooth ${
                      isOpen
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/10 text-primary"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      aria-labelledby={`faq-btn-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1">
                        <div className="border-l-2 border-primary/40 pl-4">
                          <p className="text-muted-foreground font-body text-sm leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>

        {/* Still have questions prompt */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 p-6 bg-card rounded-2xl border border-border/50 shadow-subtle"
        >
          <p className="font-display font-semibold text-foreground mb-1">
            Still have questions?
          </p>
          <p className="text-sm text-muted-foreground font-body mb-4">
            Our Ayurvedic wellness experts are here to help you on your journey.
          </p>
          <a
            href="mailto:contact@aayogayurveda.com"
            className="inline-flex items-center gap-2 text-sm text-primary font-body font-semibold hover:underline transition-smooth"
            data-ocid="faq-contact-link"
          >
            <Leaf className="w-4 h-4" aria-hidden="true" />
            Contact Our Wellness Team
          </a>
        </motion.div>
      </div>
    </section>
  );
}
