import React from 'react';
import { motion } from 'framer-motion';
import { Search, User, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * @typedef {Object} NavIconsProps
 * @property {number} cartCount - Number of items in the cart
 * @property {number} wishlistCount - Number of items in the wishlist
 * @property {boolean} [hasNotifications=false] - Whether there are unread notifications
 * @property {Function} onSearchClick - Callback for search icon click
 * @property {Function} onAccountClick - Callback for account icon click
 * @property {boolean} [onDark=false] - Light icons, for use over photography
 */

/**
 * High-end action icons with micro-interactions for the Navbar.
 * @param {NavIconsProps} props
 */
const NavIcons = ({ cartCount, wishlistCount = 0, hasNotifications = false, onSearchClick, onAccountClick, onDark = false }) => {
  const actionIconClass = `relative inline-flex shrink-0 items-center justify-center transition-colors m-0 p-0 border-none bg-transparent cursor-pointer ${
    onDark ? 'text-ivory hover:text-royal-gold' : 'text-charcoal hover:text-royal-maroon'
  }`;
  const iconClass = "w-5 h-5 md:w-[22px] md:h-[22px]";

  const iconVariants = {
    tap: { scale: 0.94 }
  };

  return (
    <div className="flex shrink-0 items-center gap-3.5 md:gap-4 xl:gap-5">
      <motion.div variants={iconVariants} whileTap="tap" className="flex items-center justify-center">
        <button
          onClick={onSearchClick}
          className={actionIconClass}
          aria-label="Search"
        >
          <Search className={iconClass} strokeWidth={1.5} />
        </button>
      </motion.div>

      <motion.div variants={iconVariants} whileTap="tap" className="flex items-center justify-center">
        <button 
          onClick={onAccountClick}
          className={actionIconClass}
          aria-label="Account"
        >
          <User className={iconClass} strokeWidth={1.5} />
          {hasNotifications && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-royal-gold rounded-full border-2 border-ivory"
            />
          )}
        </button>
      </motion.div>

      <motion.div variants={iconVariants} whileTap="tap" className="flex items-center justify-center">
        <Link to="/wishlist" className={actionIconClass} aria-label="Wishlist" data-testid="navbar-wishlist-icon">
          <Heart className={iconClass} strokeWidth={1.5} />
          {wishlistCount > 0 && (
            <motion.span
              key={wishlistCount}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute -top-1.5 -right-1.5 bg-royal-gold text-charcoal text-[9px] font-bold min-w-4 h-4 sm:min-w-[18px] sm:h-[18px] flex items-center justify-center rounded-full px-1"
            >
              {wishlistCount}
            </motion.span>
          )}
        </Link>
      </motion.div>

      <motion.div variants={iconVariants} whileTap="tap" className="flex items-center justify-center relative group">
        <Link to="/cart" className={actionIconClass} aria-label="Cart">
          <ShoppingBag className={iconClass} strokeWidth={1.5} />
          <motion.span
            key={cartCount}
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute -top-1.5 -right-1.5 bg-royal-gold text-charcoal text-[9px] font-bold min-w-4 h-4 sm:min-w-[18px] sm:h-[18px] flex items-center justify-center rounded-full px-1"
          >
            {cartCount}
          </motion.span>
        </Link>
      </motion.div>
    </div>
  );
};

export default React.memo(NavIcons);
