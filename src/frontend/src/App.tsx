import { Button } from "@/components/Button";
import { Navbar } from "@/components/Navbar";
import { categories } from "@/data/categories";
import { faqs } from "@/data/faqs";
import { products } from "@/data/products";
import { testimonials } from "@/data/testimonials";
import {
  ArrowRight,
  Award,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Smile,
  Star,
  Truck,
  Twitter,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i <= Math.round(rating) ? "fill-primary text-primary" : "text-border"}`}
        />
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-4">
      <Leaf className="w-4 h-4 text-primary" />
      <span className="text-label text-primary">{children}</span>
      <Leaf className="w-4 h-4 text-primary scale-x-[-1]" />
    </div>
  );
}

// Floating leaf SVG component
function FloatingLeaf({
  style,
  className,
}: {
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 50"
      className={`absolute opacity-30 ${className}`}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="presentation"
    >
      <path
        d="M20 48C20 48 2 35 2 18C2 9.16 10.27 2 20 2C29.73 2 38 9.16 38 18C38 35 20 48 20 48Z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M20 48V2"
        stroke="currentColor"
        strokeWidth="1"
        className="text-primary-foreground"
        strokeOpacity="0.5"
      />
    </svg>
  );
}

export default function App() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const addToCart = () => setCartCount((c) => c + 1);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-subtle"
      >
        {/* Floating leaves */}
        <FloatingLeaf
          className="w-10 h-12 animate-float"
          style={{ top: "15%", left: "8%" }}
        />
        <FloatingLeaf
          className="w-7 h-9 animate-float"
          style={{ top: "60%", left: "3%", animationDelay: "1.2s" }}
        />
        <FloatingLeaf
          className="w-12 h-14 animate-float"
          style={{ top: "25%", right: "5%", animationDelay: "0.6s" }}
        />
        <FloatingLeaf
          className="w-8 h-10 animate-float"
          style={{ top: "70%", right: "10%", animationDelay: "2s" }}
        />
        <FloatingLeaf
          className="w-6 h-8 animate-float"
          style={{ top: "40%", right: "20%", animationDelay: "1.5s" }}
        />
        <FloatingLeaf
          className="w-9 h-11 animate-float"
          style={{ top: "80%", left: "15%", animationDelay: "0.9s" }}
        />

        {/* Background organic shape */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-card/50 rounded-bl-[120px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-body font-medium border border-primary/20">
                <Leaf className="w-4 h-4" />
                Ancient Wisdom. Modern Wellness.
              </div>
              <h1 className="text-display-1 text-foreground leading-[1.05]">
                Embrace Natural{" "}
                <span className="text-primary block">Ayurvedic Healing</span>
              </h1>
              <p className="text-body-lg text-muted-foreground max-w-lg">
                Unlock holistic wellness and balance with personalized,
                traditional Ayurvedic care and remedies crafted for modern life.
              </p>
              <div className="flex flex-wrap gap-4" data-ocid="hero-ctas">
                <Button
                  variant="hero"
                  size="lg"
                  data-ocid="hero-shop-now"
                  onClick={() => {
                    document
                      .querySelector("#products")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  variant="hero-outline"
                  size="lg"
                  data-ocid="hero-explore"
                  onClick={() => {
                    document
                      .querySelector("#categories")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Explore Products
                </Button>
              </div>
              {/* Trust signals */}
              <div className="flex flex-wrap gap-6 pt-4">
                {[
                  {
                    icon: <ShieldCheck className="w-5 h-5" />,
                    label: "AYUSH Certified",
                  },
                  {
                    icon: <FlaskConical className="w-5 h-5" />,
                    label: "Lab Tested",
                  },
                  {
                    icon: <Award className="w-5 h-5" />,
                    label: "100% Natural",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-primary">{item.icon}</span>
                    {item.label}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — herbal bowl */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="flex items-center justify-center relative"
            >
              <div className="relative">
                {/* Outer glow ring */}
                <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl scale-110" />
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-elevated border-4 border-card animate-float">
                  <img
                    src="/assets/generated/hero-herbal-bowl.dim_800x800.jpg"
                    alt="Ayurvedic herbal bowl with medicinal plants"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-4 -left-4 bg-card shadow-elevated rounded-2xl px-4 py-3 border border-border/50"
                >
                  <div className="text-xs text-muted-foreground font-body">
                    Happy Customers
                  </div>
                  <div className="text-xl font-display font-bold text-foreground">
                    50,000+
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="absolute -top-4 -right-4 bg-card shadow-elevated rounded-2xl px-4 py-3 border border-border/50"
                >
                  <div className="text-xs text-muted-foreground font-body">
                    Herbs & Plants
                  </div>
                  <div className="text-xl font-display font-bold text-primary">
                    100+
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section id="categories" className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <SectionLabel>Wellness Categories</SectionLabel>
            <h2 className="text-display-2 text-foreground mb-4">
              Find Your Healing Path
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our curated collections of time-honored Ayurvedic
              remedies, each addressing a specific dimension of your wellbeing.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                data-ocid={`category-${cat.id}`}
                className="group cursor-pointer"
              >
                <div className="bg-card border border-border/50 rounded-2xl p-6 text-center shadow-subtle hover:shadow-elevated hover:-translate-y-2 transition-smooth">
                  <div
                    className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${cat.color} border border-primary/10 flex items-center justify-center mb-4 text-2xl group-hover:scale-110 transition-smooth`}
                  >
                    {cat.icon}
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-sm mb-1.5 leading-tight">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body leading-relaxed">
                    {cat.description}
                  </p>
                  <div className="mt-3 text-xs text-primary font-body font-medium">
                    {cat.productCount} products →
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE HIGHLIGHT / BENEFITS SECTION */}
      <section id="benefits" className="py-20 md:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionLabel>Why Aayog Ayurveda</SectionLabel>
            <h2 className="text-display-2 text-foreground mb-4">
              Nature's Promise to You
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Leaf className="w-8 h-8" />,
                title: "100% Natural Ingredients",
                desc: "Every herb is carefully sourced from certified organic farms across the Indian subcontinent — no fillers, no additives.",
                badge: "Farm to Bottle",
              },
              {
                icon: <FlaskConical className="w-8 h-8" />,
                title: "No Chemicals or Synthetics",
                desc: "We are proudly free from artificial preservatives, synthetic binders, and chemical enhancers of any kind.",
                badge: "Zero Chemicals",
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Certified Ayurvedic",
                desc: "All products are AYUSH Ministry certified, GMP compliant, and formulated by experienced Ayurvedic physicians.",
                badge: "AYUSH Certified",
              },
              {
                icon: <ShieldCheck className="w-8 h-8" />,
                title: "Lab Tested for Purity",
                desc: "Every batch undergoes third-party lab testing for potency, heavy metals, and microbiological safety before release.",
                badge: "3rd Party Tested",
              },
              {
                icon: <Star className="w-8 h-8" />,
                title: "Expert Formulations",
                desc: "Our products are crafted by a team of Ayurvedic doctors with 25+ years of clinical experience.",
                badge: "Expert Crafted",
              },
              {
                icon: <Smile className="w-8 h-8" />,
                title: "50,000+ Happy Customers",
                desc: "Join thousands of customers who have experienced the transformative power of authentic Ayurvedic healing.",
                badge: "Trusted Brand",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-subtle border border-border/50 hover:shadow-elevated hover:-translate-y-1 transition-smooth group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                  {item.icon}
                </div>
                <div className="inline-block text-xs text-primary font-body font-semibold bg-primary/10 px-2.5 py-1 rounded-full mb-3">
                  {item.badge}
                </div>
                <h3 className="text-headline text-foreground mb-2 text-lg">
                  {item.title}
                </h3>
                <p className="text-body-base text-muted-foreground text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-primary shadow-elevated px-8 md:px-16 py-12 md:py-16 text-center"
          >
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary-foreground/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary-foreground/5 rounded-full translate-x-1/3 translate-y-1/3" />
            <FloatingLeaf
              className="w-12 h-14 text-primary-foreground/20"
              style={{ top: "10%", right: "8%" }}
            />
            <FloatingLeaf
              className="w-8 h-10 text-primary-foreground/15"
              style={{ bottom: "15%", left: "6%" }}
            />
            <div className="relative z-10 space-y-6">
              <span className="inline-block bg-primary-foreground/20 text-primary-foreground text-xs font-body font-semibold px-4 py-1.5 rounded-full tracking-wider uppercase">
                Limited Time Offer
              </span>
              <h2 className="text-display-2 text-primary-foreground">
                Start Your Wellness Journey
              </h2>
              <p className="text-body-lg text-primary-foreground/80 max-w-xl mx-auto">
                Get 20% off on your first order. Use code{" "}
                <strong>HEAL20</strong> at checkout. Free shipping on all orders
                above ₹999.
              </p>
              <Button
                variant="secondary"
                size="xl"
                data-ocid="promo-cta"
                onClick={() => {
                  document
                    .querySelector("#products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-primary-foreground text-primary border-primary-foreground hover:bg-primary-foreground/90 hover:text-primary font-semibold"
              >
                Shop with Offer
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section id="products" className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionLabel>Our Products</SectionLabel>
            <h2 className="text-display-2 text-foreground mb-4">
              Handcrafted Healing
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Each product is prepared with sacred care, using authentic
              Ayurvedic processes passed down through generations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                data-ocid={`product-${product.id}`}
                className="group bg-card rounded-2xl overflow-hidden shadow-subtle border border-border/50 hover:shadow-elevated hover:-translate-y-1 transition-smooth"
              >
                <div className="relative overflow-hidden aspect-square bg-muted/30">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-body font-semibold px-3 py-1 rounded-full shadow-soft">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <StarRating rating={product.rating} />
                    <span className="text-xs text-muted-foreground font-body">
                      ({product.reviews})
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-display font-bold text-foreground">
                        ₹{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      data-ocid={`add-to-cart-${product.id}`}
                      onClick={addToCart}
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LIFESTYLE / BENEFITS SECTION */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionLabel>The Aayog Lifestyle</SectionLabel>
            <h2 className="text-display-2 text-foreground mb-4">
              Live in Harmony with Nature
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                image: "/assets/generated/lifestyle-meditation.dim_400x400.jpg",
                title: "Mindful Meditation",
                caption:
                  "Find your inner stillness with daily Ayurvedic practices",
              },
              {
                image: "/assets/generated/lifestyle-skincare.dim_400x400.jpg",
                title: "Radiant Skin",
                caption: "Nourish your skin with the pure gifts of nature",
              },
              {
                image: "/assets/generated/lifestyle-herbs.dim_400x400.jpg",
                title: "Herbal Wisdom",
                caption: "Ancient herbal preparations for modern wellness",
              },
              {
                image:
                  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=300&q=80",
                title: "Ayurvedic Nutrition",
                caption:
                  "Nourish your body with wholesome, Ayurvedic-inspired foods",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="group text-center"
              >
                <div className="relative w-52 h-52 mx-auto mb-5 rounded-full overflow-hidden shadow-elevated border-4 border-card group-hover:scale-105 transition-smooth">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body">
                  {item.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HERO PRODUCT FEATURE */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl scale-110" />
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-elevated border-4 border-card">
                  <img
                    src="/assets/generated/product-hero.dim_600x600.jpg"
                    alt="Featured Ayurvedic product"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-body font-medium border border-primary/20">
                <Star className="w-4 h-4 fill-primary" />
                Star Product of the Year
              </div>
              <h2 className="text-display-2 text-foreground leading-tight">
                Ashwagandha Root Powder
              </h2>
              <p className="text-body-lg text-muted-foreground">
                Our most beloved formulation — pure Himalayan Ashwagandha root
                powder that has transformed the lives of thousands. Experience
                deeper sleep, reduced stress, and revitalized energy with
                consistent daily use.
              </p>
              <div className="space-y-3">
                {[
                  "Clinically studied for stress reduction",
                  "Supports hormonal balance & vitality",
                  "Improves sleep quality naturally",
                  "Boosts athletic performance",
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-body-base text-foreground">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-5 pt-2">
                <div>
                  <span className="text-3xl font-display font-bold text-foreground">
                    ₹849
                  </span>
                  <span className="text-muted-foreground line-through ml-2 text-sm">
                    ₹1,099
                  </span>
                </div>
                <Button
                  variant="hero"
                  size="lg"
                  data-ocid="featured-product-cta"
                  onClick={addToCart}
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionLabel>Testimonials</SectionLabel>
            <h2 className="text-display-2 text-foreground mb-4">
              Healing Stories
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Real experiences from those who have embraced the Ayurvedic path.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                data-ocid={`testimonial-${t.id}`}
                className="bg-card rounded-2xl p-7 shadow-subtle border border-border/50 hover:shadow-elevated transition-smooth"
              >
                <StarRating rating={t.rating} />
                <p className="text-body-base text-foreground mt-4 mb-6 leading-relaxed italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-display font-bold text-sm flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-display font-semibold text-foreground text-sm">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted-foreground font-body">
                      {t.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionLabel>Simple Process</SectionLabel>
            <h2 className="text-display-2 text-foreground mb-4">
              Your Path to Wellness
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            {[
              {
                icon: <ShieldCheck className="w-7 h-7" />,
                step: "01",
                title: "Choose Product",
                desc: "Browse and select from our range of certified Ayurvedic products.",
              },
              {
                icon: <ShoppingCart className="w-7 h-7" />,
                step: "02",
                title: "Order Online",
                desc: "Secure, easy checkout with multiple payment options available.",
              },
              {
                icon: <Truck className="w-7 h-7" />,
                step: "03",
                title: "Get Delivered",
                desc: "Fast, eco-friendly delivery right to your doorstep.",
              },
              {
                icon: <Smile className="w-7 h-7" />,
                step: "04",
                title: "Feel Better",
                desc: "Experience the transformative power of authentic Ayurvedic healing.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center mx-auto mb-4 text-primary relative z-10 bg-background">
                  {item.icon}
                </div>
                <div className="text-xs text-primary font-body font-bold tracking-widest mb-2">
                  {item.step}
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="text-display-2 text-foreground mb-4">
              Common Questions
            </h2>
            <p className="text-body-lg text-muted-foreground">
              Everything you need to know before starting your wellness journey.
            </p>
          </motion.div>

          <div className="space-y-3" data-ocid="faq-list">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-card rounded-2xl border border-border/50 overflow-hidden shadow-subtle"
                data-ocid={`faq-${faq.id}`}
              >
                <button
                  type="button"
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-muted/40 transition-smooth"
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  aria-expanded={openFaq === faq.id}
                >
                  <span className="font-display font-semibold text-foreground">
                    {faq.question}
                  </span>
                  <span className="flex-shrink-0 text-primary">
                    {openFaq === faq.id ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </span>
                </button>
                <AnimatePresence>
                  {openFaq === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-muted-foreground font-body text-sm leading-relaxed border-t border-border/30 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="newsletter" className="py-14 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl shadow-elevated border border-border/50 px-8 md:px-12 py-12 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5 text-primary">
              <Mail className="w-7 h-7" />
            </div>
            <SectionLabel>Stay Connected</SectionLabel>
            <h2 className="text-headline text-foreground mb-3">
              Wellness Wisdom in Your Inbox
            </h2>
            <p className="text-body-base text-muted-foreground mb-8">
              Get Ayurvedic tips, new product launches, and exclusive offers
              delivered weekly. No spam — just pure healing wisdom.
            </p>
            {subscribed ? (
              <div className="bg-primary/10 text-primary px-6 py-4 rounded-xl font-body font-medium border border-primary/20">
                🌿 Thank you! You've joined our wellness community.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex gap-3 max-w-md mx-auto"
                data-ocid="newsletter-form"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-background border border-input rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  required
                  data-ocid="newsletter-input"
                />
                <Button
                  variant="primary"
                  size="md"
                  type="submit"
                  data-ocid="newsletter-submit"
                >
                  Subscribe
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-display font-bold text-primary-foreground text-lg">
                    Aayog
                  </div>
                  <div className="font-display text-primary-foreground/70 text-xs tracking-widest uppercase -mt-0.5">
                    Ayurveda
                  </div>
                </div>
              </div>
              <p className="text-sm text-primary-foreground/70 font-body leading-relaxed mb-5">
                Authentic Ayurvedic healing rooted in 5000 years of Indian
                wisdom. Bringing nature's best to your doorstep.
              </p>
              <div className="flex gap-3">
                {[
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Youtube, label: "YouTube" },
                ].map(({ Icon, label }) => (
                  <button
                    key={label}
                    type="button"
                    className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center text-primary-foreground transition-smooth"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-semibold text-primary-foreground mb-4 text-sm tracking-wider uppercase">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {["Home", "Products", "About Us", "Blog", "Contact"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                        className="text-sm text-primary-foreground/70 hover:text-primary-foreground font-body transition-smooth"
                        onClick={(e) => {
                          const id = link.toLowerCase().replace(/\s+/g, "-");
                          const el = document.querySelector(`#${id}`);
                          if (el) {
                            e.preventDefault();
                            el.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                      >
                        {link}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-display font-semibold text-primary-foreground mb-4 text-sm tracking-wider uppercase">
                Categories
              </h4>
              <ul className="space-y-2.5">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground font-body transition-smooth"
                      onClick={() => {
                        document
                          .querySelector("#categories")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-semibold text-primary-foreground mb-4 text-sm tracking-wider uppercase">
                Contact Us
              </h4>
              <div className="space-y-3">
                {[
                  {
                    icon: <Mail className="w-4 h-4" />,
                    text: "hello@aayogayurveda.in",
                  },
                  {
                    icon: <Phone className="w-4 h-4" />,
                    text: "+91 98765 43210",
                  },
                  {
                    icon: <MapPin className="w-4 h-4" />,
                    text: "Rishikesh, Uttarakhand, India",
                  },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <span className="text-primary-foreground/60 mt-0.5 flex-shrink-0">
                      {item.icon}
                    </span>
                    <span className="text-sm text-primary-foreground/70 font-body">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-primary-foreground/50 font-body text-center sm:text-left">
              © {new Date().getFullYear()} Aayog Ayurveda. All rights reserved.
            </p>
            <p className="text-xs text-primary-foreground/50 font-body">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-foreground transition-smooth"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>

        {/* Cart indicator */}
        {cartCount > 0 && (
          <div className="fixed bottom-6 right-6 bg-primary text-primary-foreground rounded-full p-4 shadow-elevated flex items-center gap-2 font-body font-medium text-sm z-50 animate-fade-in">
            <ShoppingCart className="w-5 h-5" />
            {cartCount} item{cartCount > 1 ? "s" : ""} in cart
          </div>
        )}
      </footer>
    </div>
  );
}
