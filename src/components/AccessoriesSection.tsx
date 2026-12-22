import { Plus } from 'lucide-react';
import type { Accessory } from '../types/store';
import { formatCurrency } from '../utils/storeLogic';
import { ProductArtwork } from './ProductArtwork';

interface AccessoriesSectionProps {
  accessories: Accessory[];
  onAddAccessoryToCart: (accessory: Accessory) => void;
}

export function AccessoriesSection({
  accessories,
  onAddAccessoryToCart,
}: AccessoriesSectionProps) {
  return (
    <section id="accessories" className="border-t border-white/[0.07] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-300">Pro Add-Ons</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Docks, Caps &amp; Receivers
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Pair with any controller to unlock free shipping over $75.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {accessories.map((acc) => (
            <article
              key={acc.id}
              className="glass-card flex flex-col overflow-hidden rounded-2xl p-4"
            >
              <div className="overflow-hidden rounded-xl border border-white/[0.08]">
                <ProductArtwork
                  artworkVariant={acc.artworkVariant}
                  alt={acc.model}
                  accentHex={acc.color.accentHex}
                  bodyHex={acc.color.hex}
                  className="aspect-[16/10] w-full"
                />
              </div>

              <div className="mt-3.5 flex flex-1 flex-col">
                <p className="text-xs text-slate-400">{acc.compatibility}</p>
                <h3 className="mt-1 text-base font-bold text-white">{acc.model}</h3>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-slate-400">
                  {acc.subtitle}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-base font-bold tabular-nums text-white">
                      {formatCurrency(acc.price)}
                    </span>
                    {acc.originalPrice && (
                      <span className="font-mono text-xs tabular-nums text-slate-500 line-through">
                        {formatCurrency(acc.originalPrice)}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddAccessoryToCart(acc)}
                    aria-label={`Add ${acc.model} to cart`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400 hover:text-slate-950 whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
