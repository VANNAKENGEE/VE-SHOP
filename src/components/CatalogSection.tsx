import {
  BatteryCharging,
  Check,
  Eye,
  GitCompare,
  Heart,
  RotateCcw,
  ShoppingBag,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { CATEGORY_OPTIONS, MAX_CATALOG_PRICE } from '../data/catalog';
import type { FilterState, Product, ProductCategory, SortOption } from '../types/store';
import { formatCurrency } from '../utils/storeLogic';
import { ProductArtwork } from './ProductArtwork';

interface CatalogSectionProps {
  products: Product[];
  totalCount: number;
  filters: FilterState;
  onUpdateFilters: (patch: Partial<FilterState>) => void;
  onResetFilters: () => void;
  selectedColors: Record<string, string>;
  onSelectColor: (productId: string, colorId: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  compareIds: string[];
  onToggleCompare: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, colorId: string) => void;
}

export function CatalogSection({
  products,
  totalCount,
  filters,
  onUpdateFilters,
  onResetFilters,
  selectedColors,
  onSelectColor,
  wishlistIds,
  onToggleWishlist,
  compareIds,
  onToggleCompare,
  onQuickView,
  onAddToCart,
}: CatalogSectionProps) {
  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.search.trim().length > 0 ||
    filters.maxPrice < MAX_CATALOG_PRICE ||
    filters.inStockOnly ||
    filters.sortBy !== 'featured';

  return (
    <section id="shop" className="relative py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-violet-300">Hardware Catalog</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Gaming Controllers
            </h2>
          </div>
          <p className="text-sm tabular-nums text-slate-400">
            Showing <span className="font-semibold text-white">{products.length}</span> of{' '}
            {totalCount} models
          </p>
        </div>

        {/* Category & Filter Glass Bar */}
        <div className="glass-panel mt-6 rounded-2xl p-4 sm:p-5">
          {/* Row 1: Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filter controllers by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_OPTIONS.map((category: ProductCategory) => {
              const active = filters.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onUpdateFilters({ category })}
                  aria-pressed={active}
                  className={`h-9 rounded-lg px-3.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    active
                      ? 'bg-violet-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Row 2: Sort, Price Range Slider, In Stock Only Toggle */}
          <div className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Sort Select */}
              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="catalog-sort"
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-400 whitespace-nowrap"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-400" />
                  Sort by
                </label>
                <select
                  id="catalog-sort"
                  value={filters.sortBy}
                  onChange={(e) => onUpdateFilters({ sortBy: e.target.value as SortOption })}
                  className="h-9 rounded-lg border border-white/12 bg-[#0d1322] px-3 text-sm text-slate-100 focus:border-cyan-400/60 focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              {/* Price Range Slider */}
              <div className="flex items-center gap-3">
                <label
                  htmlFor="price-range-slider"
                  className="text-xs font-medium text-slate-400 whitespace-nowrap"
                >
                  Max Price:{' '}
                  <span className="font-mono font-semibold tabular-nums text-cyan-300">
                    ${filters.maxPrice}
                  </span>
                </label>
                <input
                  id="price-range-slider"
                  type="range"
                  min={50}
                  max={MAX_CATALOG_PRICE}
                  step={10}
                  value={filters.maxPrice}
                  onChange={(e) => onUpdateFilters({ maxPrice: Number(e.target.value) })}
                  className="griplab-range w-32 sm:w-40"
                />
              </div>

              {/* In Stock Only Toggle */}
              <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
                <button
                  type="button"
                  role="switch"
                  aria-checked={filters.inStockOnly}
                  aria-label="In Stock Only"
                  onClick={() => onUpdateFilters({ inStockOnly: !filters.inStockOnly })}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    filters.inStockOnly
                      ? 'border-emerald-400/60 bg-emerald-500/80'
                      : 'border-white/15 bg-white/10'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                      filters.inStockOnly ? 'translate-x-5.5' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className="text-sm font-medium text-slate-200 whitespace-nowrap">
                  In Stock Only
                </span>
              </label>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex h-9 items-center gap-1.5 self-start rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white lg:self-auto whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid or Clean Empty State */}
        {products.length === 0 ? (
          <div className="glass-panel mt-8 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
            <p className="text-lg font-semibold text-white">No controllers match your search</p>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              Try broadening your category selection, raising the max price slider, or clearing your
              search terms.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {products.map((product) => {
              const selectedColorId = selectedColors[product.id] ?? product.colors[0].id;
              const activeColor =
                product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
              const isWishlisted = wishlistIds.includes(product.id);
              const isCompared = compareIds.includes(product.id);
              const isOutOfStock = product.stockStatus === 'out-of-stock';
              const discountPct = product.originalPrice
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;

              return (
                <article
                  key={product.id}
                  data-testid={`product-card-${product.id}`}
                  className="glass-card flex flex-col overflow-hidden rounded-2xl p-4"
                >
                  {/* Visual Media Header */}
                  <div className="relative overflow-hidden rounded-xl border border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Quick view ${product.brand} ${product.model}`}
                      className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
                    >
                      <ProductArtwork
                        image={product.image}
                        artworkVariant={product.artworkVariant}
                        alt={`${product.brand} ${product.model} gaming controller in ${activeColor.name}`}
                        accentHex={activeColor.accentHex}
                        bodyHex={activeColor.hex}
                        className="aspect-[4/3] w-full"
                        imageClassName="group-hover:scale-[1.04]"
                      />
                    </button>

                    {/* Top-left subtle sale / stock indicator (single crisp tag max) */}
                    <div className="pointer-events-none absolute left-3 top-3">
                      {isOutOfStock ? (
                        <span className="rounded-md bg-slate-950/85 px-2.5 py-1 text-[11px] font-semibold text-rose-300 backdrop-blur-md">
                          Out of Stock
                        </span>
                      ) : discountPct > 0 ? (
                        <span className="rounded-md bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                          Save {discountPct}%
                        </span>
                      ) : product.stockStatus === 'low-stock' ? (
                        <span className="rounded-md bg-slate-950/85 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                          Only {product.stockCount} left
                        </span>
                      ) : null}
                    </div>

                    {/* Top-right Wishlist Heart Button */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.brand} ${product.model} from wishlist`
                          : `Add ${product.brand} ${product.model} to wishlist`
                      }
                      aria-pressed={isWishlisted}
                      className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                        isWishlisted
                          ? 'border-violet-400/60 bg-violet-500/25 text-violet-200'
                          : 'border-white/12 bg-slate-950/70 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isWishlisted ? 'fill-violet-400 text-violet-300' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Product Metadata & Title */}
                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="truncate">
                        {product.brand} · {product.connectivity} · {product.joystickType}
                      </span>
                      <span className="flex shrink-0 items-center gap-1 font-mono tabular-nums text-slate-200">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="mt-1.5 text-left text-lg font-bold tracking-tight text-white transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:underline"
                    >
                      {product.model}
                    </button>

                    <p className="mt-1 line-clamp-2 text-sm text-slate-400">{product.tagline}</p>

                    {/* Key Hardware Specs Line (Unboxed, Tabular, Clean Alignment) */}
                    <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-300">
                      <div className="flex min-w-0 items-center gap-2 truncate">
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums">
                          <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
                          {product.batteryLife}
                        </span>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span className="truncate font-mono tabular-nums text-slate-300">
                          {product.specs.pollingRate.split('/')[0].replace(' Direct-Drive Telemetry', '').replace(' Native Zero-Delay', '').trim()}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 font-medium whitespace-nowrap ${
                          isOutOfStock
                            ? 'text-rose-400'
                            : product.stockStatus === 'low-stock'
                              ? 'text-amber-300'
                              : 'text-emerald-400'
                        }`}
                      >
                        {isOutOfStock
                          ? 'Out of stock'
                          : product.stockStatus === 'low-stock'
                            ? 'Low stock'
                            : 'In stock'}
                      </span>
                    </div>

                    {/* Swatches + Compare Row */}
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5">
                      <div className="flex items-center gap-2">
                        <span className="sr-only">Select color for {product.model}</span>
                        {product.colors.map((color) => {
                          const selected = color.id === activeColor.id;
                          return (
                            <button
                              key={color.id}
                              type="button"
                              onClick={() => onSelectColor(product.id, color.id)}
                              aria-label={`${product.model} color ${color.name}`}
                              aria-pressed={selected}
                              title={color.name}
                              className={`relative flex h-6 w-6 items-center justify-center rounded-full border transition-transform ${
                                selected
                                  ? 'scale-110 border-cyan-300 ring-2 ring-cyan-400/35'
                                  : 'border-white/20 hover:scale-105'
                              }`}
                              style={{
                                background: `linear-gradient(135deg, ${color.hex} 45%, ${color.accentHex} 100%)`,
                              }}
                            >
                              {selected && <Check className="h-3 w-3 text-white drop-shadow" />}
                            </button>
                          );
                        })}
                        <span className="ml-1 hidden text-xs text-slate-400 xl:inline">
                          {activeColor.name}
                        </span>
                      </div>

                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-300">
                        <span className="relative flex h-4 w-4 items-center justify-center">
                          <input
                            type="checkbox"
                            checked={isCompared}
                            onChange={() => onToggleCompare(product)}
                            aria-label={`Compare ${product.brand} ${product.model}`}
                            className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-white/25 bg-white/[0.06] transition-colors checked:border-cyan-400 checked:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
                          />
                          <Check
                            aria-hidden="true"
                            className="pointer-events-none absolute h-3 w-3 text-slate-950 opacity-0 transition-opacity peer-checked:opacity-100"
                            strokeWidth={3}
                          />
                        </span>
                        <GitCompare className="h-3.5 w-3.5 text-cyan-400" />
                        Compare
                      </label>
                    </div>

                    {/* Price & Action Row */}
                    <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                      <div>
                        {product.originalPrice && (
                          <span className="block font-mono text-xs tabular-nums text-slate-500 line-through">
                            {formatCurrency(product.originalPrice)}
                          </span>
                        )}
                        <span className="font-mono text-xl font-bold tabular-nums text-white">
                          {formatCurrency(product.price)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onQuickView(product)}
                          aria-label={`Quick view ${product.model}`}
                          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 text-xs font-semibold text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.09] hover:text-white whitespace-nowrap shrink-0"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Quick View
                        </button>
                        <button
                          type="button"
                          disabled={isOutOfStock}
                          onClick={() => onAddToCart(product, activeColor.id)}
                          aria-label={
                            isOutOfStock
                              ? `${product.model} is out of stock`
                              : `Add ${product.model} to cart`
                          }
                          className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            isOutOfStock
                              ? 'cursor-not-allowed border border-white/10 bg-white/[0.03] text-slate-500'
                              : 'bg-violet-600 text-white hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300'
                          }`}
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          {isOutOfStock ? 'Sold Out' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
