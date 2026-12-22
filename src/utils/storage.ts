import type { CartItem, OrderRecord, PromoCode, Review } from '../types/store';

const KEYS = {
  CART: 'griplab_cart_v1',
  WISHLIST: 'griplab_wishlist_v1',
  ORDERS: 'griplab_orders_v1',
  PROMO: 'griplab_promo_v1',
  REVIEWS: 'griplab_reviews_v1',
  NEWSLETTER: 'griplab_newsletter_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode restrictions gracefully
  }
}

export const storage = {
  loadCart: (): CartItem[] => readJson<CartItem[]>(KEYS.CART, []),
  saveCart: (items: CartItem[]) => writeJson(KEYS.CART, items),

  loadWishlist: (): string[] => readJson<string[]>(KEYS.WISHLIST, []),
  saveWishlist: (ids: string[]) => writeJson(KEYS.WISHLIST, ids),

  loadOrders: (): OrderRecord[] => readJson<OrderRecord[]>(KEYS.ORDERS, []),
  saveOrders: (orders: OrderRecord[]) => writeJson(KEYS.ORDERS, orders),

  loadPromo: (): PromoCode | null => readJson<PromoCode | null>(KEYS.PROMO, null),
  savePromo: (promo: PromoCode | null) => writeJson(KEYS.PROMO, promo),

  loadCustomReviews: (): Review[] => readJson<Review[]>(KEYS.REVIEWS, []),
  saveCustomReviews: (reviews: Review[]) => writeJson(KEYS.REVIEWS, reviews),

  loadNewsletterEmail: (): string | null => readJson<string | null>(KEYS.NEWSLETTER, null),
  saveNewsletterEmail: (email: string) => writeJson(KEYS.NEWSLETTER, email),
};
