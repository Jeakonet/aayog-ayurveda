import { Button } from "@/components/Button";
import { ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";

interface ShowcaseProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
}

const showcaseProducts: ShowcaseProduct[] = [
  {
    id: "ashwagandha-ksm66",
    name: "Ashwagandha KSM-66",
    description: "Clinically studied root extract for stress, energy & focus.",
    price: 899,
    originalPrice: 1199,
    image:
      "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=400&q=80",
    badge: "Bestseller",
    rating: 4.9,
    reviews: 512,
  },
  {
    id: "triphala-powder",
    name: "Triphala Herbal Powder",
    description: "Three-fruit Ayurvedic blend for gut cleansing & balance.",
    price: 499,
    originalPrice: 699,
    image:
      "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&q=80",
    badge: "Doctor Pick",
    rating: 4.8,
    reviews: 318,
  },
  {
    id: "brahmi-oil",
    name: "Brahmi Scalp Oil",
    description: "Cold-pressed oil enriched with Brahmi for hair strength.",
    price: 649,
    image:
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80",
    rating: 4.7,
    reviews: 245,
  },
  {
    id: "neem-capsules",
    name: "Neem Purify Capsules",
    description: "Pure neem leaf extract for blood purification & clear skin.",
    price: 399,
    originalPrice: 549,
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80",
    badge: "New",
    rating: 4.6,
    reviews: 178,
  },
  {
    id: "turmeric-powder",
    name: "Golden Turmeric Powder",
    description: "High-curcumin Lakadong turmeric for immunity & vitality.",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80",
    rating: 4.8,
    reviews: 423,
  },
  {
    id: "chyawanprash-classic",
    name: "Classic Chyawanprash",
    description: "36-herb immunity jam with amla, saffron & pure honey.",
    price: 549,
    originalPrice: 699,
    image:
      "https://images.unsplash.com/photo-1601843553406-fd2f8d63e1f1?w=400&q=80",
    badge: "Ancient Recipe",
    rating: 4.9,
    reviews: 612,
  },
  {
    id: "kesh-hair-oil",
    name: "Kesh Amrit Hair Oil",
    description:
      "Ayurvedic blend of 12 herbs for growth, shine & scalp nourishment.",
    price: 799,
    originalPrice: 999,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80",
    badge: "Bestseller",
    rating: 4.7,
    reviews: 289,
  },
  {
    id: "giloy-tablets",
    name: "Giloy Immunity Tablets",
    description:
      "Pure Tinospora extract for immune defence & fever management.",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=400&q=80",
    badge: "New",
    rating: 4.5,
    reviews: 156,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i <= Math.round(rating)
              ? "fill-primary text-primary"
              : "text-border"
          }`}
        />
      ))}
    </div>
  );
}

interface ProductShowcaseProps {
  onAddToCart?: () => void;
}

export function ProductShowcase({ onAddToCart }: ProductShowcaseProps) {
  return (
    <section id="showcase" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary/40" />
            <span className="text-label text-primary">Curated for You</span>
            <span className="w-8 h-px bg-primary/40" />
          </div>
          <h2 className="text-display-2 text-foreground mb-4">
            Our Signature Collection
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Premium Ayurvedic formulations crafted with time-honored wisdom —
            each ingredient ethically sourced and rigorously tested for purity.
          </p>
        </motion.div>

        {/* Product Grid: 4 cols desktop, 2 tablet, 1 mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcaseProducts.map((product, i) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              data-ocid={`showcase-product-${product.id}`}
              className="group bg-card border border-border/50 rounded-2xl overflow-hidden shadow-subtle hover:shadow-elevated hover:-translate-y-2 transition-smooth cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-square bg-muted/20">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  style={{ transition: "transform 0.5s ease-out" }}
                />
                {product.badge && (
                  <span
                    className={`absolute top-3 left-3 text-[11px] font-body font-bold px-3 py-1 rounded-full shadow-soft
                      ${
                        product.badge === "New"
                          ? "bg-accent text-accent-foreground"
                          : "bg-primary text-primary-foreground"
                      }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-1.5">
                  <StarRating rating={product.rating} />
                  <span className="text-xs text-muted-foreground font-body">
                    ({product.reviews})
                  </span>
                </div>

                <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-xs text-muted-foreground font-body leading-relaxed line-clamp-2 min-h-[2.5rem]">
                  {product.description}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-lg font-display font-bold text-foreground">
                      ₹{product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through font-body">
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    data-ocid={`showcase-add-cart-${product.id}`}
                    onClick={onAddToCart}
                    aria-label={`Add ${product.name} to cart`}
                    className="text-xs px-3 gap-1.5"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Add
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button variant="secondary" size="lg" data-ocid="showcase-view-all">
            View All Products
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
