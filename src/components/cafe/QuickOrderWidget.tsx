import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, X, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { menuItems } from '@/data/menuData';
import { MenuItemCard } from './MenuItemCard';

export function QuickOrderWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount, total } = useCart();

  const popularItems = menuItems.filter((item) => item.popular).slice(0, 4);

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full floating-widget flex items-center justify-center md:hidden"
        style={{ background: 'var(--gradient-accent)' }}
        aria-label="Quick order"
      >
        <Coffee className="w-6 h-6 text-accent-foreground" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
            {itemCount}
          </span>
        )}
      </motion.button>

      {/* Quick Order Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-background rounded-t-3xl max-h-[80vh] overflow-hidden"
              style={{ boxShadow: '0 -10px 40px -10px hsl(25 30% 12% / 0.2)' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="font-display font-semibold text-lg">
                  Quick Order
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Popular Items */}
              <div className="p-4 space-y-3 overflow-y-auto max-h-[50vh]">
                <p className="text-sm text-muted-foreground">Popular picks</p>
                {popularItems.map((item) => (
                  <MenuItemCard key={item.id} item={item} compact />
                ))}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-border bg-secondary/30">
                {itemCount > 0 ? (
                  <Link
                    to="/order"
                    onClick={() => setIsOpen(false)}
                    className="btn-accent w-full flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    View Order (${total.toFixed(2)})
                  </Link>
                ) : (
                  <Link
                    to="/menu"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    Browse Full Menu
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
