import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { ViewTab, Product, CartItem } from './types';
import { PRODUCTS as INITIAL_PRODUCTS, CATEGORIES as INITIAL_CATEGORIES } from './data/mockData';
import { buildWhatsAppUrl } from './constants/boutique';
import { AdminProfile, isSupabaseConfigured } from './lib/supabase';
import { getCurrentAdminProfile } from './services/authService';
import { fetchPublicProducts, fetchCategories } from './services/productService';
import { CheckCircle2, MessageCircle, ShoppingBag, X } from 'lucide-react';

// Storefront Components
import { Navbar } from './components/Navbar';
import { NavigationDrawer } from './components/NavigationDrawer';
import { HeroSection } from './components/HeroSection';
import { EditorialStatement } from './components/EditorialStatement';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { BentoCategories } from './components/BentoCategories';
import { CatalogSection } from './components/CatalogSection';
import { HowToBuySection } from './components/HowToBuySection';
import { OfficialVoucherModal } from './components/OfficialVoucherModal';
import { SizeGuideSection } from './components/SizeGuideSection';
import { BenefitsSection } from './components/BenefitsSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BrandIntro } from './components/BrandIntro';

// Admin Components
import { AdminLogin } from './admin/AdminLogin';
import { AdminPanel } from './admin/AdminPanel';

const CART_STORAGE_KEY = 'jharpe_cart_v1';
const WISHLIST_STORAGE_KEY = 'jharpe_wishlist_v1';
const THEME_STORAGE_KEY = 'jharpe_theme';

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  const navigatePath = useCallback((nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const isAdminRoute = normalizedPath === '/admin' || normalizedPath.startsWith('/admin/');
  const isAdminDashboardRoute = normalizedPath === '/admin/dashboard';
  const isPasswordRecoveryFlow =
    (typeof window !== 'undefined' &&
      (window.location.hash.includes('type=recovery') ||
        window.location.search.includes('type=recovery'))) ||
    false;

  // Admin auth state
  const [adminProfile, setAdminProfile] = useState<AdminProfile | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(isAdminRoute);

  useEffect(() => {
    if (!isAdminRoute) return;
    let active = true;
    setAuthChecking(true);

    if (normalizedPath === '/admin/login') {
      navigatePath('/admin');
    }

    getCurrentAdminProfile()
      .then((profile) => {
        if (!active) return;
        setAdminProfile(profile);
        if (!profile && isAdminDashboardRoute) {
          navigatePath('/admin');
        } else if (profile && normalizedPath === '/admin' && !isPasswordRecoveryFlow) {
          navigatePath('/admin/dashboard');
        }
      })
      .finally(() => {
        if (active) setAuthChecking(false);
      });
    return () => {
      active = false;
    };
  }, [isAdminRoute, isAdminDashboardRoute, normalizedPath, isPasswordRecoveryFlow, navigatePath]);

  // Catalog state (starts with verified local mockData, seamlessly updates from Supabase)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<string[]>(INITIAL_CATEGORIES);

  const refreshStoreCatalog = useCallback(async () => {
    const [{ products: loadedProducts }, loadedCategories] = await Promise.all([
      fetchPublicProducts(),
      fetchCategories(),
    ]);
    setProducts(loadedProducts);
    setCategories(loadedCategories);
  }, []);

  useEffect(() => {
    if (isSupabaseConfigured) {
      refreshStoreCatalog();
    }
  }, [refreshStoreCatalog]);

  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const toggleTheme = () => {
    setTheme('dark');
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    document.documentElement.classList.add('dark');
    document.documentElement.style.backgroundColor = '#050508';
    document.documentElement.style.color = '#FFFFFF';
  };

  const [showIntro, setShowIntro] = useState(() => !isAdminRoute);
  const [currentTab, setCurrentTab] = useState<ViewTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore quota errors
    }
  }, [wishlist]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Modals state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const showToast = (msg: string) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleSelectTab = (tab: ViewTab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const handleAddToCart = (
    product: Product,
    size?: string,
    color?: string,
    quantity: number = 1
  ) => {
    const rawSize = size || product.availableSizes?.[0] || 'M';
    const sizeToUse = rawSize.split('/')[0].trim() || 'M';
    const colorToUse = color || product.colors?.[0]?.name || 'Consultar disponibilidad';
    const itemId = `${product.id}-${sizeToUse}-${colorToUse}`;

    setCartItems((prev) => {
      const existing = prev.find(
        (i) =>
          i.product.id === product.id &&
          i.selectedSize === sizeToUse &&
          (i.selectedColor || '') === colorToUse
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id &&
          i.selectedSize === sizeToUse &&
          (i.selectedColor || '') === colorToUse
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          product,
          quantity,
          selectedSize: sizeToUse,
          selectedColor: colorToUse,
        },
      ];
    });
    showToast(`"${product.name}" añadido a tu bolsa.`);
  };

  const handleUpdateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === cartItemId || i.product.id === cartItemId ? { ...i, quantity } : i
      )
    );
  };

  const handleUpdateCartSize = (cartItemId: string, newSize: string) => {
    setCartItems((prev) =>
      prev.map((i) => {
        if (i.id !== cartItemId && i.product.id !== cartItemId) return i;
        const colorPart = i.selectedColor || 'Consultar disponibilidad';
        return {
          ...i,
          id: `${i.product.id}-${newSize}-${colorPart}`,
          selectedSize: newSize,
        };
      })
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) =>
      prev.filter((i) => i.id !== cartItemId && i.product.id !== cartItemId)
    );
    showToast('Prenda eliminada de tu bolsa.');
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Eliminado de favoritos.');
        return prev.filter((id) => id !== productId);
      }
      showToast('Guardado en favoritos.');
      return [...prev, productId];
    });
  };

  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  // Admin routes view
  if (isAdminRoute) {
    if (authChecking) {
      return (
        <div className="min-h-screen bg-[#050508] text-white flex items-center justify-center font-sans text-xs uppercase tracking-[0.2em]">
          Verificando acceso...
        </div>
      );
    }

    if (!isAdminDashboardRoute || !adminProfile) {
      return (
        <AdminLogin
          onLoginSuccess={(profile) => {
            setAdminProfile(profile);
            navigatePath('/admin/dashboard');
          }}
          onBackToStore={() => navigatePath('/')}
        />
      );
    }

    return (
      <AdminPanel
        profile={adminProfile}
        categories={categories}
        onSignOut={() => {
          setAdminProfile(null);
          navigatePath('/admin');
        }}
        onGoToStore={() => {
          refreshStoreCatalog();
          navigatePath('/');
        }}
        onCatalogChanged={refreshStoreCatalog}
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050508] text-white font-sans antialiased overflow-x-hidden relative">
        {showIntro && <BrandIntro onComplete={() => setShowIntro(false)} />}

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-24 right-4 sm:top-28 sm:right-6 z-[9999] max-w-sm bg-[#0B0B12] border border-[#A020F0]/60 text-white rounded-2xl px-4 py-3 shadow-[0_12px_36px_rgba(160,32,240,0.3)] font-sans flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#BC72FF] shrink-0" />
              <span className="text-xs font-medium text-white leading-tight">
                {toastMessage}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => {
                  setIsCartOpen(true);
                  setToastMessage(null);
                }}
                className="btn-violet-glow rounded-full text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 cursor-pointer flex items-center gap-1 border-none"
              >
                <ShoppingBag className="w-3 h-3" />
                <span>Ver bolsa</span>
              </button>
              <button
                onClick={() => setToastMessage(null)}
                className="p-1 text-[#92929E] hover:text-white cursor-pointer bg-transparent border-none"
                aria-label="Cerrar notificación"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Floating WhatsApp Button (Iconic WhatsApp Green) */}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full p-3.5 sm:px-4 sm:py-3 shadow-[0_8px_28px_rgba(37,211,102,0.45)] hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
          aria-label="Atención por WhatsApp"
        >
          <MessageCircle className="w-5 h-5 text-white fill-white/10" />
          <span className="hidden sm:inline font-sans text-[11px] font-semibold tracking-wide whitespace-nowrap">
            Asesoría
          </span>
        </a>

        {/* Header Navigation */}
        <Navbar
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenMenu={() => setIsMenuOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenAdmin={() => navigatePath('/admin')}
        />

        {/* Main Views */}
        <main>
          {currentTab === 'home' && (
            <>
              <HeroSection
                products={products}
                onVerColeccion={() => handleSelectTab('catalog')}
                onComprarWhatsApp={() => window.open(buildWhatsAppUrl(), '_blank')}
                onSelectProduct={setQuickViewProduct}
              />

              <FeaturedCarousel
                products={products}
                categories={categories}
                onSelectProduct={setQuickViewProduct}
                onAddToCart={handleAddToCart}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                onViewAll={() => {
                  setSelectedCategory('Todos');
                  handleSelectTab('catalog');
                }}
                onSelectCategory={(cat) => {
                  setSelectedCategory(cat);
                  handleSelectTab('catalog');
                }}
              />

              <BentoCategories
                products={products}
                onSelectCategory={(cat) => {
                  setSelectedCategory(cat);
                  handleSelectTab('catalog');
                }}
              />

              <EditorialStatement
                products={products}
                onExploreGala={() => {
                  setSelectedCategory('Fiesta y gala');
                  handleSelectTab('catalog');
                }}
                onSelectProduct={setQuickViewProduct}
              />

              <BenefitsSection />

              <FinalCtaSection
                onOpenWhatsApp={() => window.open(buildWhatsAppUrl(), '_blank')}
                onGoToCatalog={() => handleSelectTab('catalog')}
              />
            </>
          )}

          {currentTab === 'catalog' && (
            <CatalogSection
              products={products}
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onSelectProduct={setQuickViewProduct}
              onAddToCart={handleAddToCart}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
            />
          )}

          {currentTab === 'how-to-buy' && (
            <HowToBuySection
              onGoToCatalog={() => handleSelectTab('catalog')}
              onGoToReceipt={() => handleSelectTab('receipt')}
            />
          )}

          {currentTab === 'receipt' && (
            <OfficialVoucherModal
              cartItems={cartItems}
              isStandaloneView={true}
              onGoToCatalog={() => handleSelectTab('catalog')}
              onOpenCart={() => setIsCartOpen(true)}
              theme={theme}
            />
          )}

          {currentTab === 'size-guide' && <SizeGuideSection />}
        </main>

        <Footer
          onSelectTab={handleSelectTab}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onOpenAdmin={() => navigatePath('/admin')}
        />

        <MobileBottomNav
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        <NavigationDrawer
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          theme={theme}
          onToggleTheme={toggleTheme}
          categories={categories}
        />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onUpdateSize={handleUpdateCartSize}
          onRemoveItem={handleRemoveCartItem}
          onStartCheckout={() => {
            handleSelectTab('receipt');
            setIsCartOpen(false);
          }}
        />

        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          products={products}
          onSelectProduct={setQuickViewProduct}
        />

        <ProductDetailModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onOpenSizeGuide={() => handleSelectTab('size-guide')}
        />
      </div>
    </MotionConfig>
  );
}
