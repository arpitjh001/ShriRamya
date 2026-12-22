import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { wishlistAPI, promoBarsAPI } from '../services/api';
import AuthDialog from './AuthDialog';

// Sub-components
import PromoBar from './navbar/PromoBar';
import NavIcons from './navbar/NavIcons';
import SearchAutocomplete from './navbar/SearchAutocomplete';
import MobileNav from './navbar/MobileNav';

/**
 * Main Navbar. Transparent over the home hero, flat ivory with a gold hairline
 * everywhere else and once the page is scrolled.
 */
const Navbar = ({ isHome = false }) => {
  const { user, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Navigation State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [promoBar, setPromoBar] = useState(null);
  const [isPromoBarLoading, setIsPromoBarLoading] = useState(true);
  
  // Scroll State
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const promoBarRef = useRef(null);
  const [promoBarHeight, setPromoBarHeight] = useState(37);

  const refreshWishlistCount = useCallback(async () => {
    if (!user) {
      setWishlistCount(0);
      return;
    }

    const uid = user?.id || user?.userId || 'guest';
    try {
      const response = await wishlistAPI.get({ userId: uid });
      setWishlistCount((response.data || []).length);
    } catch {
      setWishlistCount(0);
    }
  }, [user]);

  // Fetch wishlist count
  useEffect(() => {
    refreshWishlistCount();
    window.addEventListener('wishlist:changed', refreshWishlistCount);
    return () => window.removeEventListener('wishlist:changed', refreshWishlistCount);
  }, [refreshWishlistCount, location.pathname]);

  // Constants & Data
  const categories = useMemo(() => [
    { 
      name: 'Women Wear', 
      slug: 'women-wear', 
      image: '/images/premium/saree_model_high_res_1773311100000_1773310975132.png',
      subcategories: ['Sarees', 'Suits', 'Kurtis', 'Kurti Material', 'Dupattas'] 
    },
    { 
      name: 'Luxury Collection', 
      slug: 'luxury-collection', 
      image: '/images/premium/lehenga_model_high_res_1773311100000_1773310991053.png',
      subcategories: ['Handcrafted Silk', 'Zardosi Work', 'Bridal Edit', 'Heritage Weaves'] 
    },
    { 
      name: 'Regional Collections', 
      slug: 'regional-collections', 
      image: '/images/premium/kurta_model_high_res_1773311100000_1773311153028.png',
      subcategories: ['Sanganeri', 'Bagru', 'Indigo', 'Kalamkari'] 
    },
    { 
      name: 'Home & Lifestyle', 
      slug: 'home-lifestyle', 
      image: '/images/premium/anarkali_model_high_res_1773311100000_1773311004972.png',
      subcategories: ['Bed Linen', 'Table Decor', 'Artisanal Gifts', 'Wellness'] 
    },
    { 
      name: 'Jewellery', 
      slug: 'jewellery', 
      image: '/images/premium/jewellery_model_high_res_1773311100000_1773311171859.png',
      subcategories: ['Necklaces', 'Earrings', 'Bangles', 'Rings', 'Set Pieces'] 
    }
  ], []);

  // Handle Scroll Behavior
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const isAdminPage = location.pathname.startsWith('/admin');
  const promoLocation = useMemo(() => {
    if (location.pathname === '/') return 'home';
    if (location.pathname.startsWith('/category/')) return 'category';
    if (location.pathname.startsWith('/products/')) return 'product';
    if (location.pathname === '/cart') return 'cart';
    if (location.pathname === '/checkout') return 'checkout';
    return 'all';
  }, [location.pathname]);
  const overlapsHero = isHome && !isAdminPage;
  const onHero = overlapsHero && !isScrolled;
  const navbarTop = overlapsHero ? (isScrolled ? 0 : promoBarHeight) : 0;

  useEffect(() => {
    const node = promoBarRef.current;
    if (!node) return;

    const updatePromoBarHeight = () => {
      const height = Math.round(node.getBoundingClientRect().height);
      setPromoBarHeight(height);
      // Lets sticky toolbars on other pages sit just below the header
      document.documentElement.style.setProperty('--promo-bar-height', `${height}px`);
    };

    updatePromoBarHeight();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updatePromoBarHeight);
      return () => window.removeEventListener('resize', updatePromoBarHeight);
    }

    const observer = new ResizeObserver(updatePromoBarHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location]);

  // Navigation Logic: Scroll on Hover
  const handleCategoryHover = useCallback((slug) => {
    // As per user request: Scroll to the particular category on home page
    // Special case for 'women-wear' which should point to 'lookbook'
    const targetId = slug === 'women-wear' ? 'lookbook' : slug;
    const section = document.getElementById(targetId);
    if (section && location.pathname === '/') {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.pathname]);

  // Navigate to category page only on click
  const handleCategoryClick = useCallback((slug) => {
    if (slug === 'women-wear') {
      if (location.pathname === '/') {
        const section = document.getElementById('lookbook');
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      } else {
        navigate('/#lookbook');
        return;
      }
    }
    navigate(`/category/${slug}`);
  }, [navigate, location.pathname]);

  // Handle hash navigation on mount/pathname change
  useEffect(() => {
    if (location.hash && location.pathname === '/') {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const section = document.getElementById(id);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      }, 500); // Wait for page render
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    let isCancelled = false;

    const loadPromoBar = async () => {
      setIsPromoBarLoading(true);
      try {
        const response = await promoBarsAPI.getStorefront(promoLocation);
        if (!isCancelled) {
          setPromoBar(response.promoBar || null);
        }
      } catch (error) {
        console.warn('Promo bar fetch failed:', error?.message || error);
        if (!isCancelled) {
          setPromoBar(null);
        }
      } finally {
        if (!isCancelled) {
          setIsPromoBarLoading(false);
        }
      }
    };

    loadPromoBar();

    return () => {
      isCancelled = true;
    };
  }, [promoLocation]);

  const navLinkClass = `group relative whitespace-nowrap font-body text-[12px] font-medium xl:text-[13px] ${
    onHero ? 'text-ivory' : 'text-charcoal hover:text-royal-maroon'
  }`;

  return (
    <header className={`${overlapsHero ? 'relative' : 'sticky'} left-0 right-0 top-0 z-[110]`}>
      <div ref={promoBarRef}>
        <PromoBar
          promoBar={promoBar}
          loading={isPromoBarLoading}
          showDashboard={user && isAdmin()}
          onDashboardClick={() => navigate('/admin/dashboard')}
        />
      </div>
      
      <motion.nav
        initial={false}
        animate={{ top: navbarTop }}
        transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        className={`${overlapsHero ? 'fixed z-[110]' : 'relative'} left-0 right-0 w-full border-b py-3 transition-colors duration-300 ${
          onHero ? 'border-ivory/25 bg-transparent' : 'border-accent/40 bg-ivory'
        }`}
      >
        <div className="max-w-[1920px] mx-auto px-3 sm:px-4 lg:px-8 xl:px-12 h-full">
          {/* Main Flex Layout matching Berdy.in (Logo Left, Links Center, Icons Right) */}
          <div className="flex items-center justify-between gap-3 lg:gap-5 w-full h-full relative">
            
            {/* Left: Hamburger (mobile) + logo */}
            <div className="flex shrink-0 items-center">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className={`-ml-2 mr-1.5 p-2 lg:hidden ${onHero ? 'text-ivory' : 'text-charcoal'}`}
                aria-label="Open Menu"
              >
                <Menu className="h-6 w-6" strokeWidth={1.5} />
              </button>

              <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <img
                  src="/logo_backup.png"
                  alt="Shri Ramya"
                  className="h-11 w-11 rounded-full object-cover md:h-14 md:w-14"
                />
              </Link>
            </div>

            {/* Center: All Categories (Desktop Only) */}
            <div className="hidden lg:flex flex-1 min-w-0 items-center justify-center gap-x-5 xl:gap-x-9">
               {categories.map(cat => (
                 <button 
                  key={cat.slug}
                  onMouseEnter={() => handleCategoryHover(cat.slug)}
                  onClick={() => handleCategoryClick(cat.slug)}
                  className={navLinkClass}
                 >
                   {cat.name}
                   <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-royal-gold transition-transform duration-300 group-hover:scale-x-100" />
                 </button>
               ))}
               <Link 
                 to="/blog" 
                 className={navLinkClass}
               >
                 Journal
                 <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-royal-gold transition-transform duration-300 group-hover:scale-x-100" />
               </Link>
            </div>

            {/* Right Side: Utility Icons */}
            <div className="flex min-w-0 items-center justify-end flex-shrink-0">
               <NavIcons 
                 cartCount={cartCount}
                 wishlistCount={wishlistCount}
                 hasNotifications={user && isAdmin()}
                 onDark={onHero}
                 onSearchClick={() => setIsSearchOpen(true)} 
                 onAccountClick={() => (user ? navigate('/account') : setIsAuthDialogOpen(true))}
               />
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Overlays */}
      <SearchAutocomplete 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />

      <MobileNav 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        categories={categories}
        recentItems={[]} 
      />

      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </header>
  );
};

export default React.memo(Navbar);
