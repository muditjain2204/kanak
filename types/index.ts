export interface ProductImageAngle {
  id: string;
  url: string;
  angleName: string; // e.g. "Front View", "Side Angle", "Macro Detail", "Model Worn", "Top Angle"
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline?: string;
  description: string;
  story?: string;
  price: number;
  originalPrice?: number;
  category: "rings" | "necklaces" | "earrings" | "bracelets" | "bridal";
  collection?: string;
  rating: number;
  reviewCount: number;
  images: ProductImageAngle[];
  materials: string[];
  metalOptions: string[];
  availableSizes?: string[];
  gemstoneDetails?: {
    gemstone: string;
    caratWeight: string;
    clarity?: string;
    cut?: string;
    origin?: string;
  };
  certification: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  inStock: boolean;
  sku: string;
  hallmarked: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize?: string;
  selectedMetal?: string;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  rating: number;
  productName?: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  date: string;
  readTime: string;
  author: string;
  imageUrl: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  memberTier: "Gold" | "Platinum" | "Solitaire Club";
  joinedDate: string;
  savedAddresses?: {
    id: string;
    type: "Home" | "Work";
    addressLine: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
  }[];
  orders?: {
    id: string;
    date: string;
    status: "Delivered" | "In Transit" | "Crafting";
    totalAmount: number;
    itemsCount: number;
    items: string[];
  }[];
}
