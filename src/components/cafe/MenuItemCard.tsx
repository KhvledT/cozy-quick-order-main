import { motion } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import { MenuItem } from '@/types/menu';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

interface MenuItemCardProps {
  item: MenuItem;
  compact?: boolean;
}

export function MenuItemCard({ item, compact = false }: MenuItemCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-cafe flex items-center justify-between gap-3"
      >
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-medium text-foreground truncate">
            {item.name}
          </h3>
          <p className="text-sm text-muted-foreground">
            ${item.price.toFixed(2)}
          </p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
            added
              ? 'bg-green-500 text-white'
              : 'bg-accent text-accent-foreground'
          }`}
          aria-label={`Add ${item.name} to cart`}
        >
          {added ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="card-cafe group"
    >
      <div className="aspect-square bg-secondary rounded-xl mb-3 overflow-hidden flex items-center justify-center">
        <span className="text-4xl">{getCategoryEmoji(item.category)}</span>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className="font-display font-semibold text-foreground">
              {item.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {item.description}
            </p>
          </div>
          {item.popular && (
            <span className="shrink-0 text-xs font-medium bg-accent/20 text-accent px-2 py-1 rounded-full">
              Popular
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <span className="font-display font-semibold text-lg text-foreground">
            ${item.price.toFixed(2)}
          </span>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-primary text-primary-foreground hover:opacity-90'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function getCategoryEmoji(category: MenuItem['category']): string {
  const emojis = {
    coffee: '☕',
    'hot-drinks': '🍵',
    'cold-drinks': '🧊',
    snacks: '🥐',
  };
  return emojis[category] || '☕';
}
