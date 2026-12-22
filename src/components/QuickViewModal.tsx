import {
  Check,
  GitCompare,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Product } from '../types/store';
import { formatCurrency } from '../utils/storeLogic';
import { ProductArtwork } from './ProductArtwork';

interface QuickViewModalProps {
  product: Product | null;
  initialColorId?: string;
  isWishlisted: boolean;
  isCompared: boolean;
  onClose: () => void;
  onSelectColor: (productId: string, colorId: string) => void;
  onToggleWishlist: (product: Product) => void;
  onToggleCompare: (product: Product) => void;
  onAddToCart: (product: Product, colorId: string, quantity: number) => void;
}

export function QuickViewModal({
  product,
  initialColorId,
  isWishlisted,
  isCompared,
  onClose,
  onSelectColor,
  onToggleWishlist,
  onToggleCompare,
  onAddToCart,
}: QuickViewModalProps) {
  const [colorId, setColorId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setColorId(initialColorId || product.colors[0].id);
      setQuantity(1);
    }
  }, [product, initialColorId]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
  const isOutOfStock = product.stockStatus === 'out-of-stock';

  const handleColorPick = (nextColorId: string) => {
    setColorId(nextColorId);
    onSelectColor(product.id, nextColorId);
  };

  const handleAdd = () => {
    onAddToCart(product, activeColor.id, quantity);
    onClose();
  };

  const specRows = [
    { label: 'Polling Rate', value: product.specs.pollingRate },
    { label: 'Joystick Tech', value: product.joystickType },
    { label: 'Connectivity', value: product.connectivityDetail },
    { label: 'Triggers', value: product.specs.triggers },
    { label: 'Back Paddles', value: product.specs.backPaddles },
    { label: 'Vibration', value: product.specs.vibration },
    { label: 'Battery Life', value: product.batteryLife },
    { label: 'Weight', value: product.specs.weight },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="glass-panel relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-semibold text-cyan-300">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{product.connectivity}</span>
            <span aria-hidden="true">·</span>
            <span>{product.joystickType}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product quick view"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="grid gap-6 overflow-y-auto p-5 sm:p-6 lg:grid-cols-12">
          {/* Left Image + Compatibility */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/10">
              <ProductArtwork
                image={product.image}
                artworkVariant={product.artworkVariant}
                alt={`${product.brand} ${product.model} in ${activeColor.name}`}
                accentHex={activeColor.accentHex}
                bodyHex={activeColor.hex}
                className="aspect-[4/3] w-full"
              />
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400">Native Compatibility</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.compatibility.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs font-medium text-slate-200"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>

            {/* Secondary Wishlist / Compare Controls */}
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onToggleWishlist(product)}
                className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                  isWishlisted
                    ? 'border-violet-400/50 bg-violet-500/20 text-violet-200'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-violet-400' : ''}`} />
                {isWishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}
              </button>
              <button
                type="button"
                onClick={() => onToggleCompare(product)}
                className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                  isCompared
                    ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                <GitCompare className="h-4 w-4" />
                {isCompared ? 'Selected for Compare' : 'Add to Compare'}
              </button>
            </div>
          </div>

          {/* Right Purchase Module + Detailed Specs */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="quick-view-title" className="text-2xl font-bold text-white">
                  {product.model}
                </h2>
                <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-slate-500">({product.reviewCount} verified reviews)</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span
                    className={
                      isOutOfStock
                        ? 'font-medium text-rose-400'
                        : product.stockStatus === 'low-stock'
                          ? 'font-medium text-amber-300'
                          : 'font-medium text-emerald-400'
                    }
                  >
                    {isOutOfStock
                      ? 'Out of Stock'
                      : product.stockStatus === 'low-stock'
                        ? `Low Stock (${product.stockCount} left)`
                        : 'In Stock'}
                  </span>
                </div>
              </div>

              <div className="text-right">
                {product.originalPrice && (
                  <span className="block font-mono text-xs tabular-nums text-slate-500 line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
                <span className="font-mono text-2xl font-bold tabular-nums text-white">
                  {formatCurrency(product.price)}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">{product.description}</p>

            {/* Color Variant Picker */}
            <div className="mt-5">
              <p className="text-xs font-medium text-slate-400">
                Finish: <span className="font-semibold text-white">{activeColor.name}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const selected = color.id === activeColor.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => handleColorPick(color.id)}
                      aria-pressed={selected}
                      className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-medium transition-colors ${
                        selected
                          ? 'border-cyan-400/70 bg-cyan-400/12 text-white'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <span
                        className="flex h-4 w-4 items-center justify-center rounded-full border border-white/25"
                        style={{
                          background: `linear-gradient(135deg, ${color.hex} 45%, ${color.accentHex} 100%)`,
                        }}
                      >
                        {selected && <Check className="h-2.5 w-2.5 text-white" />}
                      </span>
                      {color.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-11 items-center rounded-xl border border-white/12 bg-white/[0.04]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-slate-300 hover:text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span
                  data-testid="quickview-quantity"
                  className="w-9 text-center font-mono text-sm font-semibold tabular-nums text-white"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-slate-300 hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleAdd}
                className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isOutOfStock
                    ? 'cursor-not-allowed border border-white/10 bg-white/[0.04] text-slate-500'
                    : 'bg-violet-600 text-white hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300'
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                {isOutOfStock
                  ? 'Currently Out of Stock'
                  : `Add to Cart · ${formatCurrency(product.price * quantity)}`}
              </button>
            </div>

            {/* Detailed Specs Table */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Technical Specifications
              </h3>
              <dl className="mt-3 divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-white/[0.02]">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-12 gap-3 px-3.5 py-2.5 text-xs"
                  >
                    <dt className="col-span-4 font-medium text-slate-400">{row.label}</dt>
                    <dd className="col-span-8 font-mono tabular-nums text-slate-100">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
