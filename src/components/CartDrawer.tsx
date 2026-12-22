import {
  ArrowRight,
  CheckCircle2,
  History,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import type { CartItem, OrderRecord, PromoCode } from '../types/store';
import { calculateCartTotals, formatCurrency } from '../utils/storeLogic';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: PromoCode | null;
  orders: OrderRecord[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onApplyPromo: (rawCode: string) => { valid: boolean; message: string };
  onRemovePromo: () => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  promoCode,
  orders,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onRemovePromo,
  onCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );
  const [showOrders, setShowOrders] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totals = calculateCartTotals(items, promoCode, 'standard');

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onApplyPromo(promoInput);
    if (res.valid) {
      setPromoFeedback({ type: 'success', text: res.message });
      setPromoInput('');
    } else {
      setPromoFeedback({ type: 'error', text: res.message });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="glass-drawer relative z-10 flex h-full w-full max-w-md flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-violet-400" />
            <h2 id="cart-drawer-title" className="text-base font-bold text-white">
              Your Cart ({totals.itemCount})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {orders.length > 0 && (
              <button
                type="button"
                onClick={() => setShowOrders((prev) => !prev)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                  showOrders
                    ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:text-white'
                }`}
              >
                <History className="h-3.5 w-3.5" />
                Orders ({orders.length})
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shopping cart"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Free Shipping Progress Bar */}
        {items.length > 0 && !showOrders && (
          <div className="border-b border-white/10 bg-white/[0.025] px-5 py-3.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-200">
                <Truck
                  className={`h-4 w-4 ${
                    totals.qualifiesForFreeShipping ? 'text-emerald-400' : 'text-cyan-400'
                  }`}
                />
                {totals.qualifiesForFreeShipping ? (
                  <span className="text-emerald-300">
                    Unlocked: Free Standard Shipping!
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <span className="font-mono font-semibold tabular-nums text-cyan-300">
                      {formatCurrency(totals.amountUntilFreeShipping)}
                    </span>{' '}
                    for free shipping (${FREE_SHIPPING_THRESHOLD}+)
                  </span>
                )}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-slate-400">
                {totals.freeShippingProgressPct}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  totals.qualifiesForFreeShipping
                    ? 'bg-emerald-400'
                    : 'bg-gradient-to-r from-violet-500 to-cyan-400'
                }`}
                style={{ width: `${totals.freeShippingProgressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body: Recent Orders OR Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {showOrders ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Recent Orders</h3>
                <button
                  type="button"
                  onClick={() => setShowOrders(false)}
                  className="text-xs font-medium text-cyan-300 hover:underline"
                >
                  Back to Cart
                </button>
              </div>
              {orders.map((order) => (
                <div
                  key={order.orderId}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-cyan-300">{order.orderId}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Confirmed
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {order.customerName} · {order.estimatedDelivery}
                  </p>
                  <div className="mt-3 space-y-1 border-t border-white/[0.07] pt-2.5 text-xs text-slate-300">
                    {order.items.map((item) => (
                      <div key={item.key} className="flex justify-between gap-2">
                        <span className="truncate">
                          {item.quantity}× {item.model} ({item.colorName})
                        </span>
                        <span className="font-mono tabular-nums">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2.5 flex justify-between border-t border-white/[0.07] pt-2 text-xs font-semibold text-white">
                    <span>Total Paid</span>
                    <span className="font-mono tabular-nums">{formatCurrency(order.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-400">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 text-base font-semibold text-white">Your cart is empty</p>
              <p className="mt-1.5 max-w-xs text-sm text-slate-400">
                Explore Hall Effect, TMR, console, and sim racing controllers to build your setup.
              </p>
              <a
                href="#shop"
                onClick={onClose}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
              >
                Browse Controllers
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-white/10">
                    <ProductArtwork
                      image={item.image}
                      artworkVariant={item.artworkVariant}
                      alt={item.model}
                      accentHex={item.accentHex}
                      bodyHex={item.colorHex}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">{item.model}</p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {item.brand} · {item.colorName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.model} from cart`}
                        className="rounded p-1 text-slate-500 transition-colors hover:bg-white/5 hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex h-8 items-center rounded-lg border border-white/12 bg-slate-950/60">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.model}`}
                          className="flex h-full w-8 items-center justify-center text-slate-300 hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-semibold tabular-nums text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of ${item.model}`}
                          className="flex h-full w-8 items-center justify-center text-slate-300 hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-semibold tabular-nums text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Promo */}
        {items.length > 0 && !showOrders && (
          <div className="border-t border-white/10 bg-[#080c17]/90 px-5 py-4">
            {/* Promo Code Form */}
            <form onSubmit={handlePromoSubmit} className="space-y-2">
              <div className="flex gap-2">
                <label htmlFor="cart-promo-input" className="sr-only">
                  Promo code
                </label>
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    id="cart-promo-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoFeedback) setPromoFeedback(null);
                    }}
                    placeholder="Promo code (SAVE10 or FREESHIP)"
                    className="h-10 w-full rounded-lg border border-white/12 bg-white/[0.04] pl-8 pr-3 text-xs uppercase tracking-wide text-white placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 rounded-lg border border-white/15 bg-white/[0.08] px-4 text-xs font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
                >
                  Apply
                </button>
              </div>

              {promoCode && (
                <div className="flex items-center justify-between rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300">
                  <span>
                    Code <strong className="font-mono">{promoCode}</strong> active
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onRemovePromo();
                      setPromoFeedback(null);
                    }}
                    className="text-emerald-200 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}

              {promoFeedback && promoFeedback.type === 'error' && (
                <p role="alert" className="text-xs text-rose-400">
                  {promoFeedback.text}
                </p>
              )}
            </form>

            {/* Subtotal / Discount / Shipping / Total */}
            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <dt>Subtotal</dt>
                <dd className="font-mono tabular-nums text-white">
                  {formatCurrency(totals.subtotal)}
                </dd>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-emerald-300">
                  <dt>Discount ({promoCode})</dt>
                  <dd className="font-mono tabular-nums">-{formatCurrency(totals.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-slate-300">
                <dt>Standard Shipping</dt>
                <dd className="font-mono tabular-nums text-white">
                  {totals.shipping === 0 ? (
                    <span className="text-emerald-400">FREE</span>
                  ) : (
                    formatCurrency(totals.shipping)
                  )}
                </dd>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2.5 text-sm font-bold text-white">
                <dt>Estimated Total</dt>
                <dd data-testid="cart-total" className="font-mono tabular-nums text-cyan-300">
                  {formatCurrency(totals.total)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(139,92,246,0.75)] transition-colors hover:bg-violet-500"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
