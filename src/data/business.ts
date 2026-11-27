export const BUSINESS_INFO = {
  name: "Cake Connection",
  legalName: "Cake Connection - Live Cake & Online Delivery",
  tagline: "Freshly Baked. Delivered with Love.",
  foundedYear: 2013,
  founder: "Mr. Bipul Singh",
  founderTitle: "Head Chef & Founder",
  phone: "+91 72038 24012",
  rawPhone: "917203824012",
  email: "Order.CakeConnection@gmail.com",
  address:
    "GF9 RutuPlatina Complex, Besides Duliram Pendawala, Eva Mall Rd, Manjalpur, Vadodara, Gujarat 390011",
  city: "Vadodara",
  state: "Gujarat",
  postalCode: "390011",
  hours: "09:00 AM – 12:00 AM Midnight (Daily)",
  whatsappUrl:
    "https://wa.me/917203824012?text=Hi!%20I%27d%20like%20to%20order%20a%20fresh%20cake%20from%20Cake%20Connection.",
  instagramUrl: "https://www.instagram.com/cakeconnection",
  facebookUrl: "https://www.facebook.com/cakeconnection",
  googleReviewUrl: "https://g.page/r/CfA2zsVxH2jOEBM/review",
  siteUrl: "https://www.cakeconnection.in",
  freeDeliveryThreshold: 499,
  standardDeliveryFee: 49,
  expressDeliveryFee: 99,
} as const;

export interface PincodeInfo {
  pincode: string;
  area: string;
  expressAvailable: boolean;
  estimatedMinutes: string;
}

export const VADODARA_PINCODES: PincodeInfo[] = [
  { pincode: "390011", area: "Manjalpur & Eva Mall Rd (Flagship Kitchen)", expressAvailable: true, estimatedMinutes: "45–60 mins" },
  { pincode: "390002", area: "Fatehgunj & Sayajigunj", expressAvailable: true, estimatedMinutes: "60–90 mins" },
  { pincode: "390005", area: "Karelibaug & Nizampura", expressAvailable: true, estimatedMinutes: "60–90 mins" },
  { pincode: "390007", area: "Alkapuri & Race Course", expressAvailable: true, estimatedMinutes: "60–90 mins" },
  { pincode: "390015", area: "Vasna Road & Diwalipura", expressAvailable: true, estimatedMinutes: "60–90 mins" },
  { pincode: "390017", area: "Sama & Chhani", expressAvailable: true, estimatedMinutes: "75–90 mins" },
  { pincode: "390018", area: "Karelibaug & Harni", expressAvailable: true, estimatedMinutes: "60–90 mins" },
  { pincode: "390019", area: "Waghodia Road", expressAvailable: true, estimatedMinutes: "60–90 mins" },
  { pincode: "390020", area: "Akota & Old Padra Road", expressAvailable: true, estimatedMinutes: "60–90 mins" },
  { pincode: "390021", area: "Gotri & Subhanpura", expressAvailable: true, estimatedMinutes: "60–90 mins" },
  { pincode: "390023", area: "Subhanpura & Vadiwadi", expressAvailable: true, estimatedMinutes: "60–90 mins" },
];

export function validatePincode(pin: string): PincodeInfo | null {
  const cleaned = pin.trim();
  return VADODARA_PINCODES.find((p) => p.pincode === cleaned) ?? null;
}

export const DELIVERY_SLOTS = [
  { id: "express", label: "Express Delivery (60–90 Mins)", fee: 99, note: "Baked live & dispatched immediately" },
  { id: "morning", label: "Morning Slot (9:00 AM – 12:00 PM)", fee: 0, note: "Free above ₹499" },
  { id: "afternoon", label: "Afternoon Slot (12:00 PM – 4:00 PM)", fee: 0, note: "Free above ₹499" },
  { id: "evening", label: "Evening Slot (4:00 PM – 8:00 PM)", fee: 0, note: "Free above ₹499" },
  { id: "midnight", label: "Midnight Surprise (11:00 PM – 12:00 AM)", fee: 149, note: "Special midnight celebration delivery" },
] as const;

export const OCCASIONS = [
  {
    id: "birthday",
    title: "Birthday Cakes",
    subtitle: "Make every candle wish unforgettable",
    image: "https://www.cakeconnection.in/images/occasions/birthday.png",
    href: "/cakes?occasion=birthday",
    accent: "#F5D0D6",
  },
  {
    id: "anniversary",
    title: "Anniversary Cakes",
    subtitle: "Timeless tiers for milestones of love",
    image: "https://www.cakeconnection.in/images/occasions/anniversary.png",
    href: "/cakes?occasion=anniversary",
    accent: "#FCE4D6",
  },
  {
    id: "love",
    title: "Love & Romance",
    subtitle: "Heart-shaped velvet & fresh red roses",
    image: "https://www.cakeconnection.in/images/occasions/love.png",
    href: "/cakes?occasion=love",
    accent: "#E8A5B0",
  },
  {
    id: "combos",
    title: "Gift Combos",
    subtitle: "Curated cakes, bouquets & hampers",
    image: "https://www.cakeconnection.in/images/categories/combos.png",
    href: "/combos",
    accent: "#F5EDE2",
  },
  {
    id: "custom-photo",
    title: "Custom Photo Cakes",
    subtitle: "Edible memories crafted to perfection",
    image: "https://www.cakeconnection.in/images/hero-cake.png",
    href: "/custom-cakes",
    accent: "#EADBC8",
  },
] as const;

export function getImageUrl(path: string): string {
  if (!path) return "https://www.cakeconnection.in/images/hero-cake.png";
  if (path.startsWith("http")) return path;
  return `https://www.cakeconnection.in${path.startsWith("/") ? "" : "/"}${path}`;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
