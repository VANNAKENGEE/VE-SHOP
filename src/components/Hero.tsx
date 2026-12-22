import {
  ArrowRight,
  GitCompare,
  Lock,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import type { Product } from '../types/store';
import { formatCurrency } from '../utils/storeLogic';
import { ProductArtwork } from './ProductArtwork';

interface HeroProps {
  flagship: Product;
  onAddToCart: (product: Product, colorId: string) => void;
  onQuickView: (product: Product) => void;
  onOpenCompare: () => void;
}

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: 'Free Shipping',
    detail: 'Orders over $75 · Tracked',
    accent: 'text-emerald-400',
  },
  {
    icon: ShieldCheck,
    title: '1-Year Warranty',
    detail: 'Zero-drift sensor coverage',
    accent: 'text-cyan-400',
  },
  {
    icon: RotateCcw,
    title: '30-Day Returns',
    detail: 'Risk-free grip trial',
    accent: 'text-violet-400',
  },
  {
    icon: Lock,
    title: 'Secure Checkout',
    detail: 'Card, QR Pay & COD',
    accent: 'text-emerald-400',
  },
];

export function Hero({ flagship, onAddToCart, onQuickView, onOpenCompare }: HeroProps) {
  const defaultColor = flagship.colors[0];

  return (
    <section id="home" className="relative overflow-hidden pb-12 pt-10 sm:pt-14 lg:pb-16 lg:pt-16">
      {/* Subtle Ambient Liquid Glass Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[380px] w-[380px] rounded-full bg-cyan-500/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-cyan-300">
              GripLab Pro Series · Hall Effect &amp; TMR Magnetic Sticks
            </p>
            <h1 className="mt-4 max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Zero-drift precision engineered for every frame.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              Tournament-grade wireless, console, mobile, and sim racing controllers tuned with
              contactless magnetic sensors, 2000Hz polling, and custom hair-trigger locks.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#shop"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.7)] transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 whitespace-nowrap shrink-0"
              >
                Shop Controllers
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenCompare}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors hover:border-cyan-400/45 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap shrink-0"
              >
                <GitCompare className="h-4 w-4 text-cyan-400" />
                Compare Specs
              </button>
            </div>

            {/* Clean inline proof stats (unboxed, tabular) */}
            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-6">
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-white">0.5ms</p>
                <p className="mt-1 text-xs text-slate-400">2000Hz wireless response</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-white">10M+</p>
                <p className="mt-1 text-xs text-slate-400">Magnetic stick cycles</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold tabular-nums text-white">4.9 / 5</p>
                <p className="mt-1 text-xs text-slate-400">1,600+ verified reviews</p>
              </div>
            </div>
          </div>

          {/* Right Flagship Showcase Card */}
          <div className="flex flex-col lg:col-span-6">
            <div className="glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 text-xs text-slate-300">
                <span className="font-medium text-cyan-300">Flagship Showcase · In Stock</span>
                <span className="flex items-center gap-1 font-mono tabular-nums text-slate-200">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {flagship.rating.toFixed(1)} ({flagship.reviewCount})
                </span>
              </div>

              <button
                type="button"
                onClick={() => onQuickView(flagship)}
                aria-label={`Quick view ${flagship.brand} ${flagship.model}`}
                className="group relative my-4 block w-full overflow-hidden rounded-xl border border-white/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="animate-hero-float">
                  <ProductArtwork
                    image={flagship.image}
                    artworkVariant={flagship.artworkVariant}
                    alt={`${flagship.brand} ${flagship.model} flagship wireless gaming controller`}
                    accentHex={defaultColor.accentHex}
                    bodyHex={defaultColor.hex}
                    className="aspect-[4/3] w-full"
                    imageClassName="group-hover:scale-[1.03]"
                    priority
                  />
                </div>
              </button>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs text-slate-400">
                    {flagship.brand} · {flagship.connectivity} · {flagship.joystickType}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-white">{flagship.model}</h2>
                  <p className="mt-1 font-mono text-xs tabular-nums text-slate-300">
                    {flagship.specs.pollingRate} · {flagship.batteryLife}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    {flagship.originalPrice && (
                      <span className="block font-mono text-xs tabular-nums text-slate-500 line-through">
                        {formatCurrency(flagship.originalPrice)}
                      </span>
                    )}
                    <span className="font-mono text-xl font-bold tabular-nums text-white">
                      {formatCurrency(flagship.price)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(flagship, defaultColor.id)}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-cyan-400 px-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 whitespace-nowrap shrink-0"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${item.accent}`} />
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
