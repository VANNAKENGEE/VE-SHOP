import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  calculateCartTotals,
  filterAndSortProducts,
  toggleCompareList,
  validateCheckoutForm,
  validateEmail,
  validatePromoCode,
} from './storeLogic';
import type { CartItem, CheckoutFormData, FilterState } from '../types/store';

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  search: '',
  sortBy: 'featured',
  maxPrice: 320,
  inStockOnly: false,
};

test('filterAndSortProducts filters by category, search, maxPrice, and inStockOnly', () => {
  const racing = filterAndSortProducts(PRODUCTS, {
    ...DEFAULT_FILTERS,
    category: 'Racing',
  });
  assert.equal(racing.length, 2);
  assert.ok(racing.every((p) => p.categories.includes('Racing')));

  const inStockOnly = filterAndSortProducts(PRODUCTS, {
    ...DEFAULT_FILTERS,
    inStockOnly: true,
  });
  assert.equal(inStockOnly.length, 9);
  assert.ok(inStockOnly.every((p) => p.stockStatus !== 'out-of-stock'));

  const searched = filterAndSortProducts(PRODUCTS, {
    ...DEFAULT_FILTERS,
    search: 'tmr',
  });
  assert.ok(searched.length >= 2);
  assert.ok(searched.some((p) => p.id === 'kuro-edge-pro'));
  assert.ok(searched.some((p) => p.id === 'stryker-zero-tmr'));

  const budget = filterAndSortProducts(PRODUCTS, {
    ...DEFAULT_FILTERS,
    maxPrice: 90,
  });
  assert.ok(budget.length >= 3);
  assert.ok(budget.every((p) => p.price <= 90));
});

test('filterAndSortProducts sorts properly by price and rating', () => {
  const asc = filterAndSortProducts(PRODUCTS, {
    ...DEFAULT_FILTERS,
    sortBy: 'price-asc',
  });
  assert.ok(asc[0].price <= asc[1].price);
  assert.equal(asc[0].id, 'pocketflux-micro');

  const desc = filterAndSortProducts(PRODUCTS, {
    ...DEFAULT_FILTERS,
    sortBy: 'price-desc',
  });
  assert.equal(desc[0].id, 'apexdrive-gt8');

  const topRated = filterAndSortProducts(PRODUCTS, {
    ...DEFAULT_FILTERS,
    sortBy: 'rating',
  });
  assert.ok(topRated[0].rating >= topRated[topRated.length - 1].rating);
});

test('calculateCartTotals handles SAVE10, FREESHIP, and $75 threshold', () => {
  const singleLowItem: CartItem[] = [
    {
      key: 'pocketflux-micro::aero-cyan',
      productId: 'pocketflux-micro',
      brand: 'Flux',
      model: 'PocketFlux Micro BT',
      price: 54,
      colorId: 'aero-cyan',
      colorName: 'Aero Cyan',
      colorHex: '#152533',
      accentHex: '#22d3ee',
      artworkVariant: 'pocket-micro',
      quantity: 1,
    },
  ];

  const baseTotals = calculateCartTotals(singleLowItem, null, 'standard');
  assert.equal(baseTotals.subtotal, 54);
  assert.equal(baseTotals.shipping, 9.95);
  assert.equal(baseTotals.qualifiesForFreeShipping, false);
  assert.equal(baseTotals.amountUntilFreeShipping, 21);
  assert.equal(baseTotals.total, 63.95);

  const freeShipPromo = calculateCartTotals(singleLowItem, 'FREESHIP', 'standard');
  assert.equal(freeShipPromo.shipping, 0);
  assert.equal(freeShipPromo.qualifiesForFreeShipping, true);
  assert.equal(freeShipPromo.total, 54);

  const save10Promo = calculateCartTotals(singleLowItem, 'SAVE10', 'standard');
  assert.equal(save10Promo.discount, 5.4);
  assert.equal(save10Promo.total, 58.55);

  const highOrder: CartItem[] = [{ ...singleLowItem[0], quantity: 2 }];
  const freeOver75 = calculateCartTotals(highOrder, 'SAVE10', 'standard');
  assert.equal(freeOver75.subtotal, 108);
  assert.equal(freeOver75.discount, 10.8);
  assert.equal(freeOver75.shipping, 0);
  assert.equal(freeOver75.total, 97.2);

  const expressOrder = calculateCartTotals(highOrder, null, 'express');
  assert.equal(expressOrder.shipping, 14.95);
  assert.equal(expressOrder.total, 122.95);
});

test('validatePromoCode recognizes SAVE10 and FREESHIP case-insensitively', () => {
  assert.equal(validatePromoCode('save10').valid, true);
  assert.equal(validatePromoCode('  FREESHIP ').code, 'FREESHIP');
  assert.equal(validatePromoCode('INVALID50').valid, false);
});

test('toggleCompareList caps selection at 3 controllers', () => {
  const step1 = toggleCompareList([], 'a');
  assert.deepEqual(step1.nextIds, ['a']);
  assert.equal(step1.action, 'added');

  const step4 = toggleCompareList(['a', 'b', 'c'], 'd');
  assert.deepEqual(step4.nextIds, ['a', 'b', 'c']);
  assert.equal(step4.action, 'limit-reached');

  const removed = toggleCompareList(['a', 'b', 'c'], 'b');
  assert.deepEqual(removed.nextIds, ['a', 'c']);
  assert.equal(removed.action, 'removed');
});

test('validateCheckoutForm enforces required shipping and payment rules', () => {
  const emptyForm: CheckoutFormData = {
    fullName: '',
    email: 'bad-email',
    phone: '123',
    address: '',
    city: '',
    postalCode: '',
    deliveryMethod: 'standard',
    paymentMethod: 'card',
    cardNumber: '4242',
    cardExpiry: '99/99',
    cardCvc: '1',
  };

  const errors = validateCheckoutForm(emptyForm);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.address);
  assert.ok(errors.cardNumber);
  assert.ok(errors.cardExpiry);
  assert.ok(errors.cardCvc);

  const validQrOrder: CheckoutFormData = {
    fullName: 'Jordan Vance',
    email: 'jordan@griplab.gg',
    phone: '555-019-2834',
    address: '742 Evergreen Way',
    city: 'Seattle',
    postalCode: '98101',
    deliveryMethod: 'standard',
    paymentMethod: 'qr',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  };
  assert.deepEqual(validateCheckoutForm(validQrOrder), {});
  assert.equal(validateEmail('pro@griplab.io'), true);
  assert.equal(validateEmail('missing-domain@'), false);
});
