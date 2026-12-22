import { Gamepad2, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectFeatured: () => void;
  wishlistCount: number;
  cartCount: number;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'Featured', href: '#shop', isFeatured: true },
  { label: 'Accessories', href: '#accessories' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Support', href: '#support' },
];

export function Navbar({
  searchQuery,
  onSearchChange,
  onSelectFeatured,
  wishlistCount,
  cartCount,
  onOpenWishlist,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (isFeatured?: boolean) => {
    if (isFeatured) {
      onSelectFeatured();
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="glass-nav sticky top-0 z-40 h-16 w-full">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(139,92,246,0.35)]">
              <Gamepad2 className="h-4.5 w-4.5" strokeWidth={2.2} />
            </span>
            <span>GripLab</span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-slate-300 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleNavClick(link.isFeatured)}
                className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Live Search + Wishlist + Cart + Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative hidden sm:block">
              <label htmlFor="desktop-product-search" className="sr-only">
                Search gaming controllers
              </label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="desktop-product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search controllers..."
                className="h-9 w-48 rounded-lg border border-white/10 bg-white/[0.04] pl-9 pr-8 text-sm text-slate-100 placeholder:text-slate-400 transition-colors focus:border-cyan-400/60 focus:bg-white/[0.07] focus:outline-none xl:w-60"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Open wishlist (${wishlistCount} saved items)`}
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-violet-400/40 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Heart className="h-4.5 w-4.5" />
              {wishlistCount > 0 && (
                <span
                  data-testid="wishlist-badge"
                  className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500 px-1 text-[11px] font-semibold tabular-nums text-white shadow"
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart (${cartCount} items)`}
              className="relative flex h-10 items-center gap-2 rounded-lg bg-violet-600 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 shrink-0 whitespace-nowrap"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              <span
                data-testid="cart-badge"
                className="flex h-5 min-w-5 items-center justify-center rounded-md bg-slate-950/45 px-1.5 text-xs font-semibold tabular-nums text-cyan-300"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="glass-drawer fixed inset-y-0 right-0 flex w-full max-w-xs flex-col p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="flex items-center gap-2 text-base font-bold text-white">
                <Gamepad2 className="h-4.5 w-4.5 text-cyan-400" />
                GripLab
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Mobile live search */}
            <div className="mt-5">
              <label htmlFor="mobile-product-search" className="sr-only">
                Search gaming controllers
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="mobile-product-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search controllers..."
                  className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.05] pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>
            </div>

            <nav aria-label="Mobile links" className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => handleNavClick(link.isFeatured)}
                  className="flex h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.07] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWishlist();
                }}
                className="flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] text-sm font-medium text-slate-200 hover:bg-white/[0.08]"
              >
                <Heart className="h-4 w-4 text-violet-400" />
                Wishlist ({wishlistCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-violet-600 text-sm font-semibold text-white hover:bg-violet-500"
              >
                <ShoppingBag className="h-4 w-4" />
                Cart ({cartCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
