import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "ashwagandha-root",
    name: "Ashwagandha Root Powder",
    description:
      "Pure Himalayan Ashwagandha for stress relief, vitality, and deep rejuvenation.",
    price: 849,
    originalPrice: 1099,
    image: "/assets/generated/product-ashwagandha.dim_400x400.jpg",
    category: "stress-relief",
    badge: "Bestseller",
    benefits: ["Reduces stress", "Boosts energy", "Improves sleep"],
    rating: 4.9,
    reviews: 342,
  },
  {
    id: "triphala-capsules",
    name: "Triphala Digestive Capsules",
    description:
      "Three-fruit Ayurvedic formula to gently cleanse and balance your digestive system.",
    price: 699,
    originalPrice: 899,
    image: "/assets/generated/product-triphala.dim_400x400.jpg",
    category: "digestive-care",
    badge: "Doctor Recommended",
    benefits: ["Digestive health", "Detox support", "Gut balance"],
    rating: 4.8,
    reviews: 218,
  },
  {
    id: "neem-turmeric-oil",
    name: "Neem & Turmeric Face Oil",
    description:
      "Brightening and anti-blemish facial oil with neem, turmeric, and pure rose water.",
    price: 1199,
    originalPrice: 1499,
    image: "/assets/generated/product-skin-oil.dim_400x400.jpg",
    category: "skin-care",
    badge: "New",
    benefits: ["Clears blemishes", "Brightens skin", "Anti-aging"],
    rating: 4.7,
    reviews: 156,
  },
  {
    id: "brahmi-stress-capsules",
    name: "Brahmi Calm & Focus",
    description:
      "Brahmi and Shankhpushpi blend for mental clarity, focus, and inner tranquility.",
    price: 799,
    image: "/assets/generated/product-brahmi.dim_400x400.jpg",
    category: "stress-relief",
    benefits: ["Mental clarity", "Reduces anxiety", "Better focus"],
    rating: 4.8,
    reviews: 189,
  },
  {
    id: "mahanarayan-oil",
    name: "Mahanarayan Pain Relief Oil",
    description:
      "Traditional Mahanarayan formulation for joint, muscle, and nerve pain relief.",
    price: 649,
    originalPrice: 849,
    image: "/assets/generated/product-pain-oil.dim_400x400.jpg",
    category: "pain-relief",
    benefits: ["Joint relief", "Muscle relaxation", "Better mobility"],
    rating: 4.6,
    reviews: 274,
  },
  {
    id: "chyawanprash-immunity",
    name: "Classic Chyawanprash",
    description:
      "Ancient immunity tonic with 36 herbs, amla, saffron, and pure honey for daily vitality.",
    price: 549,
    originalPrice: 699,
    image: "/assets/generated/product-chyawanprash.dim_400x400.jpg",
    category: "immunity",
    badge: "Ancient Recipe",
    benefits: ["Boosts immunity", "Rich in Vitamin C", "Daily wellness"],
    rating: 4.9,
    reviews: 512,
  },
  {
    id: "giloy-immunity-tablets",
    name: "Giloy Immunity Tablets",
    description:
      "Pure Guduchi (Giloy) extract tablets for powerful immune support, fever relief, and antioxidant protection.",
    price: 449,
    originalPrice: 599,
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80",
    category: "immunity",
    badge: "Pure Extract",
    benefits: ["Immune defence", "Fever relief", "Antioxidant rich"],
    rating: 4.7,
    reviews: 203,
  },
  {
    id: "kumkumadi-face-oil",
    name: "Kumkumadi Face Oil",
    description:
      "Luxurious saffron-infused face oil with 16 rare herbs for radiant, even-toned, and youthful skin.",
    price: 1599,
    originalPrice: 1999,
    image:
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=400&q=80",
    category: "skin-care",
    badge: "Luxury",
    benefits: ["Brightens complexion", "Reduces dark spots", "Anti-aging"],
    rating: 4.9,
    reviews: 178,
  },
];

export const featuredProduct = products[0];
