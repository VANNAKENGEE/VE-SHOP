import { ArrowRight, Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Product } from '../types/store';
import { formatCurrency } from '../utils/storeLogic';
import { ProductArtwork } from './ProductArtwork';

interface WishlistDrawerProps {
  isOpen: boolean;
  products: Product[];
  selectedColors: Record<string, string>;
  onClose: () => void;
  onRemove: (product: Product) => void;
  onMoveToCart: (product: Product, colorId: string) => void;
  onQuickView: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  products,
  selectedColors,
  onClose,
  onRemove,
  onMoveToCart,
  onQuickView,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="glass-drawer relative z-10 flex h-full w-full max-w-md flex-col shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 text-violet-400" />
            <h2 id="wishlist-drawer-title" className="text-base font-bold text-white">
              Saved Wishlist ({products.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {products.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-400">
                <Heart className="h-6 w-6" />
              </div>
              <p className="mt-4 text-base font-semibold text-white">No saved controllers yet</p>
              <p className="mt-1.5 max-w-xs text-sm text-slate-400">
                Tap the heart icon on any controller to bookmark it here for quick access later.
              </p>
              <a
                href="#shop"
                onClick={onClose}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-500"
              >
                Explore Catalog
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {products.map((product) => {
                const activeColorId = selectedColors[product.id] ?? product.colors[0].id;
                const activeColor =
                  product.colors.find((c) => c.id === activeColorId) ?? product.colors[0];
                const isOutOfStock = product.stockStatus === 'out-of-stock';

                return (
                  <li
                    key={product.id}
                    className="flex gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onQuickView(product);
                      }}
                      className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-white/10"
                    >
                      <ProductArtwork
                        image={product.image}
                        artworkVariant={product.artworkVariant}
                        alt={product.model}
                        accentHex={activeColor.accentHex}
                        bodyHex={activeColor.hex}
                        className="h-full w-full"
                      />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">
                            {product.model}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {product.brand} · {activeColor.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(product)}
                          aria-label={`Remove ${product.model} from wishlist`}
                          className="rounded p-1 text-slate-500 hover:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-bold tabular-nums text-white">
                          {formatCurrency(product.price)}
                        </span>
                        <button
                          type="button"
                          disabled={isOutOfStock}
                          onClick={() => onMoveToCart(product, activeColor.id)}
                          className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                            isOutOfStock
                              ? 'cursor-not-allowed bg-white/5 text-slate-500'
                              : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                          }`}
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          {isOutOfStock ? 'Out of Stock' : 'Move to Cart'}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
