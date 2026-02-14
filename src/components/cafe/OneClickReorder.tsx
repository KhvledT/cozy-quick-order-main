import { motion } from 'framer-motion';
import { RotateCcw, Clock } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatDistanceToNow } from 'date-fns';

export function OneClickReorder() {
  const { lastOrder, reorderLastOrder } = useCart();

  if (!lastOrder) return null;

  const timeAgo = formatDistanceToNow(new Date(lastOrder.date), {
    addSuffix: true,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-cafe border-2 border-dashed border-accent/30 bg-accent/5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Ordered {timeAgo}
            </span>
          </div>
          <h3 className="font-display font-semibold text-foreground mb-1">
            Your Last Order
          </h3>
          <p className="text-sm text-muted-foreground">
            {lastOrder.items.map((item) => `${item.quantity}x ${item.name}`).join(', ')}
          </p>
          <p className="font-semibold text-foreground mt-2">
            ${lastOrder.total.toFixed(2)}
          </p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={reorderLastOrder}
          className="btn-accent shrink-0 flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reorder
        </motion.button>
      </div>
    </motion.div>
  );
}
