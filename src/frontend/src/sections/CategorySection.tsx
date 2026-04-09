import { categories } from "@/data/categories";
import type { Category } from "@/types";
import { ArrowRight, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

function CategoryCard({
  category,
  index,
  isVisible,
}: {
  category: Category;
  index: number;
  isVisible: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.55,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      data-ocid={`category-card-${category.id}`}
      className="group flex flex-col items-center cursor-pointer select-none"
    >
      {/* Circular image container */}
      <div className="relative mb-5">
        {/* Outer decorative ring */}
        <div
          className="absolute inset-0 rounded-full border-2 border-primary/20 scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-[1.18] transition-all duration-500 ease-out"
          aria-hidden="true"
        />
        {/* Soft glow */}
        <div
          className="absolute inset-0 rounded-full bg-primary/10 blur-xl scale-125 opacity-0 group-hover:opacity-70 transition-opacity duration-500"
          aria-hidden="true"
        />
        {/* Image */}
        <div className="relative w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full overflow-hidden shadow-elevated border-4 border-card group-hover:scale-105 group-hover:shadow-[0_16px_40px_rgba(0,0,0,0.18)] transition-all duration-500 ease-out">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          {/* Subtle green tint overlay on hover */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500 rounded-full" />
        </div>

        {/* Product count badge */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-card border border-border/60 shadow-subtle text-xs font-body font-semibold text-primary px-2.5 py-0.5 rounded-full whitespace-nowrap">
          {category.productCount} items
        </div>
      </div>

      {/* Text content */}
      <div className="text-center px-2">
        <h3 className="font-display font-semibold text-foreground text-sm md:text-base leading-tight mb-1.5 group-hover:text-primary transition-colors duration-300">
          {category.name}
        </h3>
        <p className="text-xs text-muted-foreground font-body leading-relaxed line-clamp-1">
          {category.description}
        </p>
        <div className="mt-3 inline-flex items-center gap-1 text-xs text-primary/70 group-hover:text-primary font-body font-medium transition-colors duration-300 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
          Explore
          <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </motion.div>
  );
}

export function CategorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="categories"
      className="py-20 md:py-28 bg-background relative overflow-hidden"
      aria-labelledby="categories-heading"
    >
      {/* Decorative background blob */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/4 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-14 md:mb-18"
        >
          {/* Label pill */}
          <div className="flex items-center justify-center gap-2 mb-5">
            <Leaf className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="text-label text-primary">
              Wellness Collections
            </span>
            <Leaf
              className="w-4 h-4 text-primary scale-x-[-1]"
              aria-hidden="true"
            />
          </div>

          <h2
            id="categories-heading"
            className="text-display-2 text-foreground mb-4"
          >
            Explore Our Collections
          </h2>

          {/* Decorative underline */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/40" />
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="h-0.5 w-24 bg-primary rounded-full" />
            <div className="w-2 h-2 rounded-full bg-primary" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/40" />
          </div>

          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Discover time-honored Ayurvedic remedies, each carefully curated to
            address a unique dimension of your health and harmony.
          </p>
        </motion.div>

        {/* Category cards grid */}
        <ul
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-10 md:gap-x-6 list-none p-0 m-0"
          aria-label="Product categories"
        >
          {categories.map((category, index) => (
            <li key={category.id} className="flex justify-center">
              <CategoryCard
                category={category}
                index={index}
                isVisible={isVisible}
              />
            </li>
          ))}
        </ul>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
          className="text-center mt-12 md:mt-16"
        >
          <button
            type="button"
            data-ocid="categories-view-all"
            onClick={() => {
              document
                .querySelector("#products")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-sm font-body font-medium text-primary border border-primary/30 rounded-full px-7 py-3 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-smooth shadow-subtle hover:shadow-elevated"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
