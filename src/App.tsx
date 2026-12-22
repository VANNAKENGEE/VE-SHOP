import { useCallback, useEffect, useMemo, useState } from 'react';
import { AccessoriesSection } from './components/AccessoriesSection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutModal } from './components/CheckoutModal';
import { CompareModal } from './components/CompareModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { QuickViewModal } from './components/QuickViewModal';
import { ReviewsAndFaq } from './components/ReviewsAndFaq';
import { ToastContainer } from './components/ToastContainer';
import { WishlistDrawer } from './components/WishlistDrawer';
import {
  ACCESSORIES,
  INITIAL_REVIEWS,
  MAX_CATALOG_PRICE,
  PRODUCTS,
} from './data/catalog';
import type {
  Accessory,
  CartItem,
  FilterState,
  OrderRecord,
  Product,
  ProductCategory,
  PromoCode,
  Review,
  ToastMessage,
  ToastTone,
} from './types/store';
import { storage } from './utils/storage';
import {
  filterAndSortProducts,
  toggleCompareList,
  validatePromoCode,
} from './utils/storeLogic';

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  search: '',
  sortBy: 'featured',
  maxPrice: MAX_CATALOG_PRICE,
  inStockOnly: false,
};

export default function App() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});

  // Persisted storefront states
  const [cartItems, setCartItems] = useState<CartItem[]>(() => storage.loadCart());
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => storage.loadWishlist());
  const [promoCode, setPromoCode] = useState<PromoCode | null>(() => storage.loadPromo());
  const [orders, setOrders] = useState<OrderRecord[]>(() => storage.loadOrders());
  const [customReviews, setCustomReviews] = useState<Review[]>(() => storage.loadCustomReviews());
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    storage.loadNewsletterEmail()
  );

  // Interactive modals, drawers & compare selection
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync persisted state to localStorage
  useEffect(() => {
    storage.saveCart(cartItems);
  }, [cartItems]);

  useEffect(() => {
    storage.saveWishlist(wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    storage.savePromo(promoCode);
  }, [promoCode]);

  useEffect(() => {
    storage.saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    storage.saveCustomReviews(customReviews);
  }, [customReviews]);

  const showToast = useCallback(
    (title: string, description?: string, tone: ToastTone = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters),
    [filters]
  );

  const flagshipProduct = useMemo(
    () => PRODUCTS.find((p) => p.isFlagship) ?? PRODUCTS[0],
    []
  );

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const compareProducts = useMemo(
    () =>
      compareIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [compareIds]
  );

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const allReviews = useMemo(
    () => [...customReviews, ...INITIAL_REVIEWS],
    [customReviews]
  );

  const handleUpdateFilters = useCallback((patch: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    showToast('Filters reset', 'Showing all 10 controllers.', 'info');
  }, [showToast]);

  const handleSelectColor = useCallback((productId: string, colorId: string) => {
    setSelectedColors((prev) => ({ ...prev, [productId]: colorId }));
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, colorId: string, quantity = 1) => {
      if (product.stockStatus === 'out-of-stock') {
        showToast('Currently out of stock', `${product.model} is awaiting restock.`, 'warning');
        return;
      }

      const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
      const key = `${product.id}::${color.id}`;

      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            brand: product.brand,
            model: product.model,
            price: product.price,
            colorId: color.id,
            colorName: color.name,
            colorHex: color.hex,
            accentHex: color.accentHex,
            image: product.image,
            artworkVariant: product.artworkVariant,
            quantity,
          },
        ];
      });

      showToast(
        'Added to cart',
        `${quantity}× ${product.brand} ${product.model} (${color.name})`,
        'success'
      );
    },
    [showToast]
  );

  const handleAddAccessoryToCart = useCallback(
    (acc: Accessory) => {
      const key = `${acc.id}::${acc.color.id}`;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: acc.id,
            brand: acc.brand,
            model: acc.model,
            price: acc.price,
            colorId: acc.color.id,
            colorName: acc.color.name,
            colorHex: acc.color.hex,
            accentHex: acc.color.accentHex,
            artworkVariant: acc.artworkVariant,
            quantity: 1,
            isAccessory: true,
          },
        ];
      });
      showToast('Added to cart', `${acc.model} added to your setup.`, 'success');
    },
    [showToast]
  );

  const handleUpdateCartQty = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback(
    (key: string) => {
      setCartItems((prev) => prev.filter((item) => item.key !== key));
      showToast('Item removed', 'Updated your shopping cart.', 'info');
    },
    [showToast]
  );

  const handleToggleWishlist = useCallback(
    (product: Product) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast('Removed from wishlist', `${product.brand} ${product.model}`, 'info');
          return prev.filter((id) => id !== product.id);
        }
        showToast('Added to wishlist', `${product.brand} ${product.model} saved.`, 'success');
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const handleMoveWishlistToCart = useCallback(
    (product: Product, colorId: string) => {
      handleAddToCart(product, colorId, 1);
      setWishlistIds((prev) => prev.filter((id) => id !== product.id));
    },
    [handleAddToCart]
  );

  const handleToggleCompare = useCallback(
    (product: Product) => {
      setCompareIds((prev) => {
        const res = toggleCompareList(prev, product.id, 3);
        if (res.action === 'limit-reached') {
          showToast(
            'Compare limit reached',
            'You can compare up to 3 controllers side-by-side.',
            'warning'
          );
          return prev;
        }
        if (res.action === 'added') {
          showToast(
            'Added to compare',
            `${product.model} (${res.nextIds.length}/3 selected)`,
            'info'
          );
        }
        return res.nextIds;
      });
    },
    [showToast]
  );

  const handleAddCompareId = useCallback(
    (productId: string) => {
      setCompareIds((prev) => {
        const res = toggleCompareList(prev, productId, 3);
        return res.nextIds;
      });
    },
    []
  );

  const handleOpenCompareFromHero = useCallback(() => {
    setCompareIds((prev) => (prev.length === 0 ? PRODUCTS.slice(0, 3).map((p) => p.id) : prev));
    setIsCompareOpen(true);
  }, []);

  const handleApplyPromo = useCallback(
    (rawCode: string) => {
      const result = validatePromoCode(rawCode);
      if (result.valid && result.code) {
        setPromoCode(result.code);
        showToast('Promo applied', result.message, 'success');
      }
      return { valid: result.valid, message: result.message };
    },
    [showToast]
  );

  const handleOrderComplete = useCallback(
    (order: OrderRecord) => {
      setOrders((prev) => [order, ...prev]);
      setCartItems([]);
      setPromoCode(null);
      showToast('Order placed', `Confirmation ${order.orderId} saved to your history.`, 'success');
    },
    [showToast]
  );

  const handleSubscribeNewsletter = useCallback(
    (email: string) => {
      setSubscribedEmail(email);
      storage.saveNewsletterEmail(email);
      showToast('Subscribed to GripLab', `Drop alerts enabled for ${email}.`, 'success');
    },
    [showToast]
  );

  const handleAddReview = useCallback(
    (review: Omit<Review, 'id' | 'date' | 'verified'>) => {
      const nextReview: Review = {
        ...review,
        id: `rev-${Date.now()}`,
        date: 'Just now',
        verified: true,
      };
      setCustomReviews((prev) => [nextReview, ...prev]);
      showToast('Review published', 'Thank you for sharing your controller feedback.', 'success');
    },
    [showToast]
  );

  const handleFooterCategory = useCallback((category: ProductCategory) => {
    setFilters((prev) => ({ ...prev, category }));
  }, []);

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100">
      <Navbar
        searchQuery={filters.search}
        onSearchChange={(search) => handleUpdateFilters({ search })}
        onSelectFeatured={() =>
          handleUpdateFilters({ category: 'All', sortBy: 'featured', search: '' })
        }
        wishlistCount={wishlistIds.length}
        cartCount={totalCartCount}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero
          flagship={flagshipProduct}
          onAddToCart={(product, colorId) => handleAddToCart(product, colorId, 1)}
          onQuickView={setQuickViewProduct}
          onOpenCompare={handleOpenCompareFromHero}
        />

        <CatalogSection
          products={filteredProducts}
          totalCount={PRODUCTS.length}
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onResetFilters={handleResetFilters}
          selectedColors={selectedColors}
          onSelectColor={handleSelectColor}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onQuickView={setQuickViewProduct}
          onAddToCart={(product, colorId) => handleAddToCart(product, colorId, 1)}
        />

        <AccessoriesSection
          accessories={ACCESSORIES}
          onAddAccessoryToCart={handleAddAccessoryToCart}
        />

        <ReviewsAndFaq
          reviews={allReviews}
          onAddReview={handleAddReview}
          subscribedEmail={subscribedEmail}
          onSubscribeNewsletter={handleSubscribeNewsletter}
        />
      </main>

      <Footer
        onSelectCategory={handleFooterCategory}
        onOpenCompare={handleOpenCompareFromHero}
        onOpenCart={() => setIsCartOpen(true)}
        onSocialClick={(network) =>
          showToast(`GripLab ${network}`, 'Follow @griplab_hardware for weekly tuning breakdowns.', 'info')
        }
      />

      {/* Interactive Modals & Drawers */}
      <QuickViewModal
        product={quickViewProduct}
        initialColorId={quickViewProduct ? selectedColors[quickViewProduct.id] : undefined}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        isCompared={quickViewProduct ? compareIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onSelectColor={handleSelectColor}
        onToggleWishlist={handleToggleWishlist}
        onToggleCompare={handleToggleCompare}
        onAddToCart={handleAddToCart}
      />

      <CompareModal
        isOpen={isCompareOpen}
        compareProducts={compareProducts}
        allProducts={PRODUCTS}
        onOpen={() => setIsCompareOpen(true)}
        onClose={() => setIsCompareOpen(false)}
        onRemoveId={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onAddId={handleAddCompareId}
        onClearAll={() => setCompareIds([])}
        onAddToCart={(product, colorId) => handleAddToCart(product, colorId, 1)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        promoCode={promoCode}
        orders={orders}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => {
          setPromoCode(null);
          showToast('Promo removed', 'Pricing recalculated.', 'info');
        }}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        products={wishlistProducts}
        selectedColors={selectedColors}
        onClose={() => setIsWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToCart={handleMoveWishlistToCart}
        onQuickView={setQuickViewProduct}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cartItems}
        promoCode={promoCode}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={dismissToast}
        alignLeft={isCartOpen || isWishlistOpen}
      />
    </div>
  );
}
