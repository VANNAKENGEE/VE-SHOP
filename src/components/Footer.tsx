import { Gamepad2, Globe, Instagram, Youtube } from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onOpenCompare: () => void;
  onOpenCart: () => void;
  onSocialClick: (network: string) => void;
}

const PAYMENT_BADGES = ['VISA', 'Mastercard', 'Apple Pay', 'QR Pay', 'COD'];

export function Footer({
  onSelectCategory,
  onOpenCompare,
  onOpenCart,
  onSocialClick,
}: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#05080f] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <a
              href="#home"
              aria-label="GripLab — Back to top"
              className="inline-flex items-center gap-2.5 text-lg font-bold text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-slate-950">
                <Gamepad2 className="h-4.5 w-4.5" strokeWidth={2.2} />
              </span>
              <span>GripLab</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Precision gaming controllers built with Hall Effect and TMR magnetic sensors, ultra-low
              latency wireless links, and repairable modular hardware.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              {[
                { label: 'YouTube', icon: Youtube },
                { label: 'Instagram', icon: Instagram },
                { label: 'Community Hub', icon: Globe },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <button
                    key={social.label}
                    type="button"
                    onClick={() => onSocialClick(social.label)}
                    aria-label={`GripLab ${social.label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Controllers
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-slate-400">
              {(
                [
                  'PC & Wireless',
                  'Console (PS/Xbox)',
                  'Mobile',
                  'Pro / Hall Effect',
                  'Racing',
                ] as ProductCategory[]
              ).map((cat) => (
                <li key={cat}>
                  <a
                    href="#shop"
                    onClick={() => onSelectCategory(cat)}
                    className="transition-colors hover:text-white"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Tools */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Storefront
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#accessories" className="transition-colors hover:text-white">
                  Pro Accessories
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCompare}
                  className="transition-colors hover:text-white"
                >
                  Compare Specs Tool
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="transition-colors hover:text-white"
                >
                  Cart &amp; Order History
                </button>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-white">
                  Verified Reviews
                </a>
              </li>
              <li>
                <a href="#support" className="transition-colors hover:text-white">
                  Warranty &amp; FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Promo & Payments */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Accepted Payments
            </h3>
            <p className="mt-3.5 text-xs leading-relaxed text-slate-400">
              Encrypted checkout with instant order confirmation, QR Pay, and Cash on Delivery
              support.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PAYMENT_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} GripLab Hardware Labs. All rights reserved.</p>
          <p>Free shipping over $75 · 1-Year Warranty · 30-Day Returns</p>
        </div>
      </div>
    </footer>
  );
}
