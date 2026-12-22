import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PromoBar = ({
  promoBar = null,
  loading = false,
  showDashboard = false,
  onDashboardClick
}) => {
  const promoText = promoBar?.promoText || '';
  const customStyle = {
    ...(promoBar?.backgroundColor ? { backgroundColor: promoBar.backgroundColor } : {}),
    ...(promoBar?.textColor ? { color: promoBar.textColor } : {}),
  };

  if (!loading && !promoText) {
    return null;
  }

  return (
    <div
      style={customStyle}
      className="promo-bar relative z-50 overflow-hidden bg-royal-maroon px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory md:text-[11px]"
    >
      <div className="max-w-7xl mx-auto flex min-h-5 justify-center items-center">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="promo-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-3 w-48 max-w-[70vw] rounded-full bg-white/20"
            />
          ) : promoText ? (
            <motion.p
              key={promoText}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-full text-center leading-relaxed break-words"
            >
              {promoText}
              {promoBar?.couponCode && (
                <span className="ml-2 inline-flex rounded-md border border-current/30 px-2 py-0.5 font-mono tracking-[0.2em]">
                  {promoBar.couponCode}
                </span>
              )}
            </motion.p>
          ) : null}
        </AnimatePresence>

        {showDashboard && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <button
              onClick={onDashboardClick}
              className="flex items-center gap-1.5 rounded-sm border border-ivory/25 bg-ivory/10 px-3 py-0.5 text-[8px] md:text-[9px] font-bold text-white transition-all hover:bg-ivory/20"
            >
              <div className="w-1 h-1 rounded-full bg-royal-gold animate-pulse" />
              DASHBOARD
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(PromoBar);
