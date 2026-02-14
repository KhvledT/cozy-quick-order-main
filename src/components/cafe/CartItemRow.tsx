import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '@/types/menu';
import { useCart } from '@/context/CartContext';

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex items-center gap-4 p-4 bg-card rounded-xl"
    >
      <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center shrink-0">
        <span className="text-2xl">{getCategoryEmoji(item.category)}</span>
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-foreground truncate">{item.name}</h4>
        <p className="text-sm text-muted-foreground">
          ${item.price.toFixed(2)} each
        </p>
      </div>

      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
          aria-label="Decrease quantity"
        >
          {item.quantity === 1 ? (
            <Trash2 className="w-4 h-4 text-destructive" />
          ) : (
            <Minus className="w-4 h-4" />
          )}
        </motion.button>
        
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:opacity-90 transition-colors"
          aria-label="Increase quantity"
        >
          <Plus className="w-4 h-4" />
        </motion.button>
      </div>

      <div className="text-right min-w-[60px]">
        <span className="font-semibold text-foreground">
          ${(item.price * item.quantity).toFixed(2)}
        </span>
      </div>
    </motion.div>
  );
}

function getCategoryEmoji(category: CartItem['category']): string {
  const emojis = {
    coffee: '☕',
    'hot-drinks': '🍵',
    'cold-drinks': '🧊',
    snacks: '🥐',
  };
  return emojis[category] || '☕';
}
