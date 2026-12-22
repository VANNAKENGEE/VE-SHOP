export type ProductCategory =
  | 'All'
  | 'PC & Wireless'
  | 'Console (PS/Xbox)'
  | 'Mobile'
  | 'Pro / Hall Effect'
  | 'Racing';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock';

export type ArtworkVariant =
  | 'photo'
  | 'titan-xbox'
  | 'pocket-micro'
  | 'arcade-stick'
  | 'formula-rim'
  | 'acc-dock'
  | 'acc-sticks'
  | 'acc-case'
  | 'acc-dongle';

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
  accentHex: string;
}

export interface ProductSpecs {
  pollingRate: string;
  triggers: string;
  weight: string;
  vibration: string;
  backPaddles: string;
}

export interface Product {
  id: string;
  brand: string;
  model: string;
  tagline: string;
  description: string;
  categories: Exclude<ProductCategory, 'All'>[];
  connectivity: 'Tri-mode' | 'Wired' | 'Bluetooth' | 'Wireless / USB-C';
  connectivityDetail: string;
  joystickType: 'Hall Effect' | 'TMR' | 'Optical + Hall Effect';
  batteryLife: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stockStatus: StockStatus;
  stockCount: number;
  featuredRank: number;
  isFlagship?: boolean;
  image?: string;
  artworkVariant: ArtworkVariant;
  compatibility: string[];
  colors: ProductColor[];
  specs: ProductSpecs;
}

export interface Accessory {
  id: string;
  brand: string;
  model: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  compatibility: string;
  artworkVariant: Extract<ArtworkVariant, 'acc-dock' | 'acc-sticks' | 'acc-case' | 'acc-dongle'>;
  color: ProductColor;
  inStock: boolean;
}

export interface CartItem {
  key: string; // `${productId}::${colorId}`
  productId: string;
  brand: string;
  model: string;
  price: number;
  colorId: string;
  colorName: string;
  colorHex: string;
  accentHex: string;
  image?: string;
  artworkVariant: ArtworkVariant;
  quantity: number;
  isAccessory?: boolean;
}

export type PromoCode = 'SAVE10' | 'FREESHIP';

export type DeliveryMethod = 'standard' | 'express' | 'pickup';

export type PaymentMethod = 'card' | 'cod' | 'qr';

export interface FilterState {
  category: ProductCategory;
  search: string;
  sortBy: SortOption;
  maxPrice: number;
  inStockOnly: boolean;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutFormData, string>>;

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  email: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  promoCode: PromoCode | null;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  estimatedDelivery: string;
  items: CartItem[];
}

export interface Review {
  id: string;
  author: string;
  role: string;
  productName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export type ToastTone = 'success' | 'info' | 'warning' | 'error';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
}
