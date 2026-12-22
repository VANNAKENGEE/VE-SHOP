import {
  EXPRESS_SHIPPING_COST,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
} from '../data/catalog';
import type {
  CartItem,
  CheckoutErrors,
  CheckoutFormData,
  DeliveryMethod,
  FilterState,
  Product,
  PromoCode,
} from '../types/store';

export function filterAndSortProducts(products: Product[], filters: FilterState): Product[] {
  const normalizedSearch = filters.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.category !== 'All' && !product.categories.includes(filters.category)) {
      return false;
    }

    if (product.price > filters.maxPrice) {
      return false;
    }

    if (filters.inStockOnly && product.stockStatus === 'out-of-stock') {
      return false;
    }

    if (normalizedSearch.length > 0) {
      const searchable = [
        product.brand,
        product.model,
        product.tagline,
        product.connectivity,
        product.joystickType,
        ...product.categories,
        ...product.compatibility,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(normalizedSearch)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price || a.featuredRank - b.featuredRank);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price || a.featuredRank - b.featuredRank);
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => a.featuredRank - b.featuredRank);
      break;
  }

  return sorted;
}

export interface PromoValidationResult {
  valid: boolean;
  code: PromoCode | null;
  message: string;
}

export function validatePromoCode(rawCode: string): PromoValidationResult {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, code: null, message: 'Enter a promo code to apply.' };
  }
  if (normalized === 'SAVE10') {
    return { valid: true, code: 'SAVE10', message: 'SAVE10 applied — 10% off your subtotal.' };
  }
  if (normalized === 'FREESHIP') {
    return { valid: true, code: 'FREESHIP', message: 'FREESHIP applied — Standard shipping is free.' };
  }
  return {
    valid: false,
    code: null,
    message: 'Invalid code. Try SAVE10 (10% off) or FREESHIP (free shipping).',
  };
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  qualifiesForFreeShipping: boolean;
  amountUntilFreeShipping: number;
  freeShippingProgressPct: number;
}

export function calculateCartTotals(
  items: CartItem[],
  promoCode: PromoCode | null,
  deliveryMethod: DeliveryMethod = 'standard'
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const rawSubtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const subtotal = Math.round(rawSubtotal * 100) / 100;

  const discount =
    promoCode === 'SAVE10' ? Math.round(subtotal * 0.1 * 100) / 100 : 0;

  const qualifiesForFreeShipping =
    subtotal >= FREE_SHIPPING_THRESHOLD || promoCode === 'FREESHIP';

  let shipping = 0;
  if (subtotal > 0) {
    if (deliveryMethod === 'pickup') {
      shipping = 0;
    } else if (deliveryMethod === 'express') {
      shipping = EXPRESS_SHIPPING_COST;
    } else {
      shipping = qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_COST;
    }
  }

  const total = Math.max(0, Math.round((subtotal - discount + shipping) * 100) / 100);
  const amountUntilFreeShipping = qualifiesForFreeShipping
    ? 0
    : Math.max(0, Math.round((FREE_SHIPPING_THRESHOLD - subtotal) * 100) / 100);
  const freeShippingProgressPct = qualifiesForFreeShipping
    ? 100
    : Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return {
    itemCount,
    subtotal,
    discount,
    shipping,
    total,
    qualifiesForFreeShipping,
    amountUntilFreeShipping,
    freeShippingProgressPct,
  };
}

export interface CompareToggleResult {
  nextIds: string[];
  action: 'added' | 'removed' | 'limit-reached';
}

export function toggleCompareList(
  currentIds: string[],
  productId: string,
  maxItems = 3
): CompareToggleResult {
  if (currentIds.includes(productId)) {
    return {
      nextIds: currentIds.filter((id) => id !== productId),
      action: 'removed',
    };
  }
  if (currentIds.length >= maxItems) {
    return {
      nextIds: currentIds,
      action: 'limit-reached',
    };
  }
  return {
    nextIds: [...currentIds, productId],
    action: 'added',
  };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateCheckoutForm(data: CheckoutFormData): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = data.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = 'Enter a valid phone number (at least 7 digits).';
  }

  if (data.deliveryMethod !== 'pickup') {
    if (data.address.trim().length < 5) {
      errors.address = 'Please enter your street address.';
    }
    if (data.city.trim().length < 2) {
      errors.city = 'Please enter your city.';
    }
    if (data.postalCode.trim().length < 3) {
      errors.postalCode = 'Please enter a valid postal or ZIP code.';
    }
  }

  if (data.paymentMethod === 'card') {
    const digitsOnly = data.cardNumber.replace(/\D/g, '');
    if (digitsOnly.length < 15 || digitsOnly.length > 19) {
      errors.cardNumber = 'Enter a valid 16-digit card number.';
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(data.cardExpiry.trim())) {
      errors.cardExpiry = 'Use MM/YY format (e.g. 09/29).';
    }
    if (!/^\d{3,4}$/.test(data.cardCvc.trim())) {
      errors.cardCvc = 'Enter a 3 or 4 digit security code.';
    }
  }

  return errors;
}

export function generateOrderId(): string {
  const randomDigits = Math.floor(10000 + Math.random() * 90000);
  return `#GL-${randomDigits}`;
}

export function getEstimatedDeliveryText(deliveryMethod: DeliveryMethod): string {
  if (deliveryMethod === 'pickup') {
    return 'Ready for pickup today (within 2 hours)';
  }
  if (deliveryMethod === 'express') {
    return '2 business days (Priority Air)';
  }
  return '3–5 business days (Tracked Standard)';
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
