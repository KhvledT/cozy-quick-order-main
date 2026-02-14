import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Store, Truck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { CartItemRow } from '@/components/cafe/CartItemRow';
import { OneClickReorder } from '@/components/cafe/OneClickReorder';
import { timeSlots } from '@/data/menuData';
import { useState } from 'react';

const OrderPage = () => {
  const { items, total, itemCount } = useCart();
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'delivery'>('pickup');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const deliveryFee = deliveryType === 'delivery' ? 3.99 : 0;
  const finalTotal = total + deliveryFee;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <ShoppingBag className="w-8 h-8 text-primary-foreground" />
            <div>
              <h1 className="font-display font-bold text-2xl text-primary-foreground">
                Your Order
              </h1>
              <p className="text-primary-foreground/80 text-sm">
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Reorder Section */}
            {items.length === 0 && <OneClickReorder />}

            {/* Items */}
            <div className="space-y-3">
              <AnimatePresence>
                {items.map((item) => (
                  <CartItemRow key={item.id} item={item} />
                ))}
              </AnimatePresence>
            </div>

            {items.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-display font-semibold text-lg mb-2">
                  Your cart is empty
                </h3>
                <p className="text-muted-foreground mb-6">
                  Add some delicious items to get started
                </p>
                <Link to="/menu" className="btn-accent inline-flex items-center gap-2">
                  Browse Menu
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            )}

            {items.length > 0 && (
              <>
                {/* Delivery Options */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card-cafe"
                >
                  <h3 className="font-display font-semibold mb-4">
                    How would you like to receive your order?
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setDeliveryType('pickup')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${
                        deliveryType === 'pickup'
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50'
                      }`}
                    >
                      <Store className="w-6 h-6 text-accent" />
                      <span className="font-medium">Pickup</span>
                      <span className="text-sm text-muted-foreground">Free</span>
                    </button>
                    <button
                      onClick={() => setDeliveryType('delivery')}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${
                        deliveryType === 'delivery'
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50'
                      }`}
                    >
                      <Truck className="w-6 h-6 text-accent" />
                      <span className="font-medium">Delivery</span>
                      <span className="text-sm text-muted-foreground">+$3.99</span>
                    </button>
                  </div>
                </motion.div>

                {/* Time Slots */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="card-cafe"
                >
                  <h3 className="font-display font-semibold mb-4">
                    When would you like it ready?
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.slice(0, 8).map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setSelectedTime(slot)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          selectedTime === slot
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </div>

          {/* Order Summary */}
          {items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:sticky lg:top-24 h-fit"
            >
              <div className="card-cafe">
                <h3 className="font-display font-semibold text-lg mb-4">
                  Order Summary
                </h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  {deliveryType === 'delivery' && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Delivery</span>
                      <span>${deliveryFee.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t border-border pt-3 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  state={{ deliveryType, selectedTime, total: finalTotal }}
                  className="btn-accent w-full flex items-center justify-center gap-2"
                >
                  Continue to Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
