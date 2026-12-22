import { GitCompare, Plus, ShoppingBag, Star, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Product } from '../types/store';
import { formatCurrency } from '../utils/storeLogic';
import { ProductArtwork } from './ProductArtwork';

interface CompareModalProps {
  isOpen: boolean;
  compareProducts: Product[];
  allProducts: Product[];
  onOpen: () => void;
  onClose: () => void;
  onRemoveId: (productId: string) => void;
  onAddId: (productId: string) => void;
  onClearAll: () => void;
  onAddToCart: (product: Product, colorId: string) => void;
}

export function CompareModal({
  isOpen,
  compareProducts,
  allProducts,
  onOpen,
  onClose,
  onRemoveId,
  onAddId,
  onClearAll,
  onAddToCart,
}: CompareModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const availableToAdd = allProducts.filter(
    (p) => !compareProducts.some((selected) => selected.id === p.id)
  );

  const specRows: { label: string; render: (p: Product) => string }[] = [
    { label: 'Price', render: (p) => formatCurrency(p.price) },
    { label: 'Connectivity', render: (p) => p.connectivityDetail },
    { label: 'Joystick Tech', render: (p) => p.joystickType },
    { label: 'Polling Rate', render: (p) => p.specs.pollingRate },
    { label: 'Battery Life', render: (p) => p.batteryLife },
    { label: 'Weight', render: (p) => p.specs.weight },
    { label: 'Triggers', render: (p) => p.specs.triggers },
    { label: 'Back Paddles', render: (p) => p.specs.backPaddles },
    { label: 'Compatibility', render: (p) => p.compatibility.join(', ') },
  ];

  return (
    <>
      {/* Sticky Bottom Floating Compare Tray when 1-3 controllers are selected */}
      {compareProducts.length > 0 && !isOpen && (
        <div
          aria-label="Controller comparison bar"
          className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2"
        >
          <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl border border-cyan-400/30 px-4 py-3 shadow-2xl">
            <div className="flex min-w-0 items-center gap-2.5">
              <GitCompare className="h-4.5 w-4.5 shrink-0 text-cyan-400" />
              <div className="flex min-w-0 items-center gap-2 overflow-x-auto">
                {compareProducts.map((p) => (
                  <span
                    key={p.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0"
                  >
                    {p.model}
                    <button
                      type="button"
                      onClick={() => onRemoveId(p.id)}
                      aria-label={`Remove ${p.model} from comparison`}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onClearAll}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-400 hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={onOpen}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-cyan-400 px-3.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-300 whitespace-nowrap"
              >
                Compare ({compareProducts.length}/3)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Side-by-Side Comparison Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
        >
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={onClose}
          />

          <div className="glass-panel relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/12 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <GitCompare className="h-5 w-5 text-cyan-400" />
                <h2 id="compare-modal-title" className="text-lg font-bold text-white">
                  Side-by-Side Spec Comparison ({compareProducts.length}/3)
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                {compareProducts.length < 3 && availableToAdd.length > 0 && (
                  <div className="flex items-center gap-2">
                    <label htmlFor="compare-add-select" className="sr-only">
                      Add controller to comparison
                    </label>
                    <select
                      id="compare-add-select"
                      defaultValue=""
                      onChange={(e) => {
                        if (e.target.value) {
                          onAddId(e.target.value);
                          e.target.value = '';
                        }
                      }}
                      className="h-9 rounded-lg border border-white/12 bg-[#0d1322] px-3 text-xs text-slate-100 focus:border-cyan-400/60 focus:outline-none"
                    >
                      <option value="" disabled>
                        + Add controller to compare
                      </option>
                      {availableToAdd.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.brand} {p.model} ({formatCurrency(p.price)})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {compareProducts.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearAll}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close comparison modal"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            <div className="overflow-auto p-5 sm:p-6">
              {compareProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-base font-semibold text-white">
                    No controllers selected for comparison
                  </p>
                  <p className="mt-1.5 max-w-md text-sm text-slate-400">
                    Pick up to 3 controllers using the dropdown above or the Compare checkbox on any
                    product card.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      allProducts.slice(0, 3).forEach((p) => onAddId(p.id));
                    }}
                    className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-cyan-400 px-4 text-xs font-semibold text-slate-950 hover:bg-cyan-300"
                  >
                    <Plus className="h-4 w-4" />
                    Compare Top 3 Flagships
                  </button>
                </div>
              ) : (
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="w-40 pb-4 pr-4 align-bottom text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Specification
                      </th>
                      {compareProducts.map((p) => {
                        const defaultColor = p.colors[0];
                        const isOutOfStock = p.stockStatus === 'out-of-stock';
                        return (
                          <th key={p.id} className="w-60 px-3 pb-4 align-top font-normal">
                            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                              <div className="relative overflow-hidden rounded-lg">
                                <ProductArtwork
                                  image={p.image}
                                  artworkVariant={p.artworkVariant}
                                  alt={`${p.brand} ${p.model}`}
                                  accentHex={defaultColor.accentHex}
                                  bodyHex={defaultColor.hex}
                                  className="aspect-[4/3] w-full"
                                />
                                <button
                                  type="button"
                                  onClick={() => onRemoveId(p.id)}
                                  aria-label={`Remove ${p.model} from comparison`}
                                  className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md bg-slate-950/80 text-slate-300 hover:text-white"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <p className="mt-2.5 text-xs text-slate-400">{p.brand}</p>
                              <p className="text-sm font-bold text-white">{p.model}</p>
                              <div className="mt-1 flex items-center justify-between">
                                <span className="font-mono text-sm font-bold tabular-nums text-cyan-300">
                                  {formatCurrency(p.price)}
                                </span>
                                <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-amber-300">
                                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                  {p.rating.toFixed(1)}
                                </span>
                              </div>
                              <button
                                type="button"
                                disabled={isOutOfStock}
                                onClick={() => onAddToCart(p, defaultColor.id)}
                                className={`mt-3 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${
                                  isOutOfStock
                                    ? 'cursor-not-allowed bg-white/5 text-slate-500'
                                    : 'bg-violet-600 text-white hover:bg-violet-500'
                                }`}
                              >
                                <ShoppingBag className="h-3.5 w-3.5" />
                                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                              </button>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07]">
                    {specRows.map((row) => (
                      <tr key={row.label} className="hover:bg-white/[0.02]">
                        <th className="py-3.5 pr-4 text-xs font-semibold text-slate-400">
                          {row.label}
                        </th>
                        {compareProducts.map((p) => (
                          <td
                            key={p.id}
                            className="px-3 py-3.5 font-mono text-xs tabular-nums text-slate-200"
                          >
                            {row.render(p)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
