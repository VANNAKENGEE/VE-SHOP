import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  QrCode,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { EXPRESS_SHIPPING_COST, FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import type {
  CartItem,
  CheckoutErrors,
  CheckoutFormData,
  DeliveryMethod,
  OrderRecord,
  PaymentMethod,
  PromoCode,
} from '../types/store';
import {
  calculateCartTotals,
  formatCurrency,
  generateOrderId,
  getEstimatedDeliveryText,
  validateCheckoutForm,
} from '../utils/storeLogic';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: PromoCode | null;
  onClose: () => void;
  onOrderComplete: (order: OrderRecord) => void;
}

const INITIAL_FORM: CheckoutFormData = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  deliveryMethod: 'standard',
  paymentMethod: 'card',
  cardNumber: '',
  cardExpiry: '',
  cardCvc: '',
};

export function CheckoutModal({
  isOpen,
  items,
  promoCode,
  onClose,
  onOrderComplete,
}: CheckoutModalProps) {
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setConfirmedOrder(null);
      setErrors({});
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totals = calculateCartTotals(items, promoCode, form.deliveryMethod);

  const updateField = <K extends keyof CheckoutFormData>(
    key: K,
    value: CheckoutFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const order: OrderRecord = {
      orderId: generateOrderId(),
      createdAt: new Date().toISOString(),
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      deliveryMethod: form.deliveryMethod,
      paymentMethod: form.paymentMethod,
      promoCode,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      estimatedDelivery: getEstimatedDeliveryText(form.deliveryMethod),
      items: [...items],
    };

    setConfirmedOrder(order);
    onOrderComplete(order);
    setForm(INITIAL_FORM);
  };

  const deliveryOptions: { id: DeliveryMethod; title: string; subtitle: string; cost: string }[] = [
    {
      id: 'standard',
      title: 'Standard Shipping',
      subtitle: '3–5 business days · Tracked',
      cost: totals.qualifiesForFreeShipping ? 'FREE' : '$9.95',
    },
    {
      id: 'express',
      title: 'Express 2-Day Air',
      subtitle: '2 business days · Priority',
      cost: formatCurrency(EXPRESS_SHIPPING_COST),
    },
    {
      id: 'pickup',
      title: 'GripLab Hub Pickup',
      subtitle: 'Ready within 2 hours',
      cost: 'FREE',
    },
  ];

  const paymentOptions: { id: PaymentMethod; label: string; icon: typeof CreditCard }[] = [
    { id: 'card', label: 'Card', icon: CreditCard },
    { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
    { id: 'qr', label: 'QR Pay', icon: QrCode },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="glass-panel relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4.5 w-4.5 text-emerald-400" />
            <h2 id="checkout-modal-title" className="text-lg font-bold text-white">
              {confirmedOrder ? 'Order Confirmed' : 'Secure Checkout'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Confirmation Screen */}
        {confirmedOrder ? (
          <div className="overflow-y-auto p-6 sm:p-8">
            <div className="mx-auto max-w-xl text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <p className="mt-4 font-mono text-sm font-semibold text-cyan-300">
                Order {confirmedOrder.orderId} Confirmed
              </p>
              <h3 className="mt-1 text-2xl font-bold text-white">
                Thank you, {confirmedOrder.customerName}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                A confirmation receipt has been prepared for{' '}
                <span className="font-medium text-white">{confirmedOrder.email}</span>. Estimated
                delivery: <span className="text-emerald-300">{confirmedOrder.estimatedDelivery}</span>.
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-slate-400">
                  <span>Order Summary</span>
                  <span className="font-mono uppercase text-slate-300">
                    {confirmedOrder.paymentMethod === 'cod'
                      ? 'Cash on Delivery'
                      : confirmedOrder.paymentMethod === 'qr'
                        ? 'QR Pay Verified'
                        : 'Card Paid'}
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {confirmedOrder.items.map((item) => (
                    <li key={item.key} className="flex justify-between gap-3">
                      <span className="text-slate-200">
                        {item.quantity}× {item.model}{' '}
                        <span className="text-xs text-slate-400">({item.colorName})</span>
                      </span>
                      <span className="font-mono tabular-nums text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs">
                  {confirmedOrder.discount > 0 && (
                    <div className="flex justify-between text-emerald-300">
                      <span>Promo Discount ({confirmedOrder.promoCode})</span>
                      <span className="font-mono tabular-nums">
                        -{formatCurrency(confirmedOrder.discount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-300">
                    <span>Shipping</span>
                    <span className="font-mono tabular-nums">
                      {confirmedOrder.shipping === 0
                        ? 'FREE'
                        : formatCurrency(confirmedOrder.shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 text-base font-bold text-white">
                    <span>Total</span>
                    <span
                      data-testid="confirmed-order-total"
                      className="font-mono tabular-nums text-cyan-300"
                    >
                      {formatCurrency(confirmedOrder.total)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-violet-600 px-6 text-sm font-semibold text-white hover:bg-violet-500"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-6 overflow-y-auto p-5 sm:p-6 lg:grid-cols-12"
          >
            {/* Left Checkout Inputs */}
            <div className="space-y-6 lg:col-span-7">
              {/* Shipping Info */}
              <section>
                <h3 className="text-sm font-bold text-white">1. Contact &amp; Shipping</h3>
                <div className="mt-3 grid gap-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="checkout-name" className="block text-xs font-medium text-slate-300">
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(errors.fullName)}
                      className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-white/[0.04] px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-rose-400">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkout-email" className="block text-xs font-medium text-slate-300">
                      Email Address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="alex@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-white/[0.04] px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs font-medium text-slate-300">
                      Phone Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="(555) 234-8910"
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-white/[0.04] px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {form.deliveryMethod !== 'pickup' && (
                    <>
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="checkout-address"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Street Address
                        </label>
                        <input
                          id="checkout-address"
                          type="text"
                          value={form.address}
                          onChange={(e) => updateField('address', e.target.value)}
                          placeholder="420 Aurora Ave N, Suite 300"
                          aria-invalid={Boolean(errors.address)}
                          className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-white/[0.04] px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                        />
                        {errors.address && (
                          <p role="alert" className="mt-1 text-xs text-rose-400">
                            {errors.address}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-city"
                          className="block text-xs font-medium text-slate-300"
                        >
                          City
                        </label>
                        <input
                          id="checkout-city"
                          type="text"
                          value={form.city}
                          onChange={(e) => updateField('city', e.target.value)}
                          placeholder="Seattle"
                          aria-invalid={Boolean(errors.city)}
                          className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-white/[0.04] px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                        />
                        {errors.city && (
                          <p role="alert" className="mt-1 text-xs text-rose-400">
                            {errors.city}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-postal"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Postal / ZIP Code
                        </label>
                        <input
                          id="checkout-postal"
                          type="text"
                          value={form.postalCode}
                          onChange={(e) => updateField('postalCode', e.target.value)}
                          placeholder="98109"
                          aria-invalid={Boolean(errors.postalCode)}
                          className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-white/[0.04] px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                        />
                        {errors.postalCode && (
                          <p role="alert" className="mt-1 text-xs text-rose-400">
                            {errors.postalCode}
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </section>

              {/* Delivery Method */}
              <section>
                <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                  <Truck className="h-4 w-4 text-cyan-400" />
                  2. Delivery Method
                </h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {deliveryOptions.map((opt) => {
                    const selected = form.deliveryMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateField('deliveryMethod', opt.id)}
                        aria-pressed={selected}
                        className={`rounded-xl border p-3 text-left transition-colors ${
                          selected
                            ? 'border-cyan-400/65 bg-cyan-400/12'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-white">{opt.title}</span>
                          <span className="font-mono text-xs font-semibold text-emerald-300">
                            {opt.cost}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-400">{opt.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Payment Method */}
              <section>
                <h3 className="text-sm font-bold text-white">3. Payment Method</h3>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {paymentOptions.map((opt) => {
                    const Icon = opt.icon;
                    const selected = form.paymentMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateField('paymentMethod', opt.id)}
                        aria-pressed={selected}
                        className={`flex h-11 items-center justify-center gap-2 rounded-xl border px-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          selected
                            ? 'border-violet-400/70 bg-violet-500/20 text-white'
                            : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {form.paymentMethod === 'card' && (
                  <div className="mt-3.5 grid gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="checkout-card-number"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Card Number
                      </label>
                      <input
                        id="checkout-card-number"
                        type="text"
                        inputMode="numeric"
                        value={form.cardNumber}
                        onChange={(e) => updateField('cardNumber', e.target.value)}
                        placeholder="4242 4242 4242 4242"
                        aria-invalid={Boolean(errors.cardNumber)}
                        className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-slate-950/60 px-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                      />
                      {errors.cardNumber && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {errors.cardNumber}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-card-expiry"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Expiry (MM/YY)
                      </label>
                      <input
                        id="checkout-card-expiry"
                        type="text"
                        value={form.cardExpiry}
                        onChange={(e) => updateField('cardExpiry', e.target.value)}
                        placeholder="08/29"
                        aria-invalid={Boolean(errors.cardExpiry)}
                        className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-slate-950/60 px-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                      />
                      {errors.cardExpiry && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {errors.cardExpiry}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-card-cvc"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Security Code (CVC)
                      </label>
                      <input
                        id="checkout-card-cvc"
                        type="text"
                        inputMode="numeric"
                        value={form.cardCvc}
                        onChange={(e) => updateField('cardCvc', e.target.value)}
                        placeholder="482"
                        aria-invalid={Boolean(errors.cardCvc)}
                        className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-slate-950/60 px-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                      />
                      {errors.cardCvc && (
                        <p role="alert" className="mt-1 text-xs text-rose-400">
                          {errors.cardCvc}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {form.paymentMethod === 'cod' && (
                  <div className="mt-3.5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-100">
                    <p className="font-semibold text-emerald-300">Cash on Delivery Selected</p>
                    <p className="mt-1">
                      Pay{' '}
                      <strong className="font-mono">{formatCurrency(totals.total)}</strong> upon
                      doorstep delivery. Free delivery threshold applies over $
                      {FREE_SHIPPING_THRESHOLD}. Our courier will verify your phone number prior to
                      arrival.
                    </p>
                  </div>
                )}

                {form.paymentMethod === 'qr' && (
                  <div className="mt-3.5 flex flex-col items-center gap-4 rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-4 sm:flex-row">
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-white p-2">
                      <svg viewBox="0 0 64 64" className="h-full w-full" aria-label="GripLab Instant QR Pay code">
                        <rect width="64" height="64" fill="#ffffff" />
                        <rect x="4" y="4" width="18" height="18" fill="#090d18" />
                        <rect x="8" y="8" width="10" height="10" fill="#ffffff" />
                        <rect x="11" y="11" width="4" height="4" fill="#090d18" />
                        <rect x="42" y="4" width="18" height="18" fill="#090d18" />
                        <rect x="46" y="8" width="10" height="10" fill="#ffffff" />
                        <rect x="49" y="11" width="4" height="4" fill="#090d18" />
                        <rect x="4" y="42" width="18" height="18" fill="#090d18" />
                        <rect x="8" y="46" width="10" height="10" fill="#ffffff" />
                        <rect x="11" y="49" width="4" height="4" fill="#090d18" />
                        <rect x="26" y="6" width="4" height="4" fill="#090d18" />
                        <rect x="34" y="10" width="4" height="8" fill="#090d18" />
                        <rect x="26" y="18" width="8" height="4" fill="#090d18" />
                        <rect x="6" y="26" width="8" height="4" fill="#090d18" />
                        <rect x="18" y="26" width="12" height="12" fill="#8b5cf6" />
                        <rect x="34" y="26" width="10" height="4" fill="#090d18" />
                        <rect x="48" y="26" width="10" height="6" fill="#090d18" />
                        <rect x="34" y="34" width="6" height="10" fill="#090d18" />
                        <rect x="44" y="36" width="8" height="8" fill="#090d18" />
                        <rect x="26" y="46" width="10" height="4" fill="#090d18" />
                        <rect x="42" y="48" width="16" height="4" fill="#090d18" />
                        <rect x="28" y="54" width="12" height="6" fill="#090d18" />
                        <rect x="48" y="54" width="10" height="6" fill="#090d18" />
                      </svg>
                    </div>
                    <div className="text-xs leading-relaxed text-cyan-100">
                      <p className="font-semibold text-cyan-300">Instant QR Pay Ready</p>
                      <p className="mt-1">
                        Scan with any banking or mobile wallet app to authorize{' '}
                        <strong className="font-mono">{formatCurrency(totals.total)}</strong>, then
                        click Place Order below to generate your receipt immediately.
                      </p>
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Right Sticky Order Summary */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-sm font-bold text-white">
                  Order Summary ({totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'})
                </h3>
                <ul className="mt-4 max-h-60 space-y-3 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li key={item.key} className="flex items-start justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <p className="truncate font-medium text-white">
                          {item.quantity}× {item.model}
                        </p>
                        <p className="text-slate-400">{item.colorName}</p>
                      </div>
                      <span className="shrink-0 font-mono tabular-nums text-slate-200">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <dt>Subtotal</dt>
                    <dd className="font-mono tabular-nums text-white">
                      {formatCurrency(totals.subtotal)}
                    </dd>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-emerald-300">
                      <dt>Promo ({promoCode})</dt>
                      <dd className="font-mono tabular-nums">-{formatCurrency(totals.discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-300">
                    <dt>Shipping</dt>
                    <dd className="font-mono tabular-nums text-white">
                      {totals.shipping === 0 ? (
                        <span className="text-emerald-400">FREE</span>
                      ) : (
                        formatCurrency(totals.shipping)
                      )}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-3 text-base font-bold text-white">
                    <dt>Total Due</dt>
                    <dd className="font-mono tabular-nums text-cyan-300">
                      {formatCurrency(totals.total)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-semibold text-white shadow-[0_8px_26px_-8px_rgba(139,92,246,0.75)] transition-colors hover:bg-violet-500"
                >
                  Place Order · {formatCurrency(totals.total)}
                </button>
                <p className="mt-2.5 text-center text-[11px] text-slate-400">
                  Protected by GripLab 1-Year Warranty &amp; 30-Day Returns.
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
