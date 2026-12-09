export type ThemeMode = "light" | "dark";

export type CurrencyCode = "RWF" | "USD";

export type SizeOption = "XS" | "S" | "M" | "L" | "XL" | "2XL";

export type ActivityCategory =
  | "All"
  | "Gym & Strength"
  | "Pilates & Yoga"
  | "Everyday Lounge"
  | "Street Tracksuits";

export type NavCollectionSlug =
  | "all"
  | "new-trending"
  | "tracksuits"
  | "sets-rompers"
  | "flared-leggings"
  | "loungewear"
  | "sale";

export type SwatchId =
  | "remera-sage"
  | "deep-emerald"
  | "charcoal-slate"
  | "obsidian-black"
  | "burgundy-maroon"
  | "warm-espresso"
  | "vibrant-magenta"
  | "soft-pastel-pink"
  | "butter-yellow"
  | "kisimenti-sky-blue";

export interface SignatureSwatch {
  id: SwatchId;
  name: string;
  shortName: string;
  hex: string;
  lightRing?: boolean;
}

export interface ProductColorVariant {
  swatchId: SwatchId;
  colorName: string;
  hex: string;
  primaryImage: string;
  hoverImage: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  fabricNote: string;
  priceRwf: number;
  priceUsd: number;
  activities: Exclude<ActivityCategory, "All">[];
  collections: Exclude<NavCollectionSlug, "all">[];
  saleEligible: boolean;
  badge?: string;
  sizes: SizeOption[];
  variants: ProductColorVariant[];
}

export interface LookbookBundleItem {
  productId: string;
  defaultSwatchId: SwatchId;
  roleLabel: string;
}

export interface LookbookBundle {
  id: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  secondaryImage: string;
  lockupBadge: string;
  accentHex: string;
  accentTextHex: string;
  items: LookbookBundleItem[];
}

export interface ReelClip {
  id: string;
  title: string;
  subtitle: string;
  kind: "featured" | "story" | "reel";
  videoSrc: string;
  posterSrc: string;
  productId: string;
  swatchId: SwatchId;
  tagLabel: string;
}

export interface ClientReview {
  id: string;
  clientName: string;
  neighborhood: string;
  purchasedItem: string;
  quote: string;
  verifiedChannel: "WhatsApp Concierge" | "Remera–Kisimenti Boutique" | "Instagram DM";
}

export interface CartItem {
  key: string;
  productId: string;
  swatchId: SwatchId;
  size: SizeOption;
  quantity: number;
}

export type FulfillmentMethod = "pickup" | "courier";
