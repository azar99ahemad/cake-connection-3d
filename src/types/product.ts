export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  weight: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  category: "cakes" | "flowers" | "combos" | string;
  subcategory: string;
  images: ProductImage[];
  variants: ProductVariant[];
  flavour: string;
  tags: string[];
  deliveryOptions: string[];
  isAvailable: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestseller: boolean;
  rating: number;
  reviewCount: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  id: string; // productId + variantId + cakeMessage
  productId: string;
  slug: string;
  name: string;
  image: string;
  weight: string;
  variantId: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  cakeMessage?: string;
  eggless: boolean;
}

export interface CustomCakeRequest {
  id: string;
  flavor: string;
  weight: string;
  theme: string;
  message: string;
  deliveryDate: string;
  deliverySlot: string;
  referenceImageName?: string;
  customerPhone: string;
  createdAt: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  address: string;
  locality: string;
  pincode: string;
  deliveryDate: string;
  deliverySlot: string;
  paymentMethod: "razorpay" | "cod";
  paymentStatus: "paid" | "pending_cod";
  razorpayPaymentId?: string;
  status: "Confirmed" | "Baking Fresh" | "Out for Delivery" | "Delivered";
  createdAt: string;
}

export interface UserAccount {
  name: string;
  email: string;
  phone: string;
}
