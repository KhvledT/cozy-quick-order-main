import { motion } from 'framer-motion';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, CheckCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { LivePrepTimer } from '@/components/cafe/LivePrepTimer';

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { items, total, clearCart, saveAsLastOrder } = useCart();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [address, setAddress] = useState('');

  const { deliveryType = 'pickup', selectedTime = 'ASAP' } = location.state || {};
  const deliveryFee = deliveryType === 'delivery' ? 3.99 : 0;
  const finalTotal = total + deliveryFee;

  const handleConfirmOrder = () => {
    saveAsLastOrder();
    clearCart();
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return (
      <div className="min-h-screen bg-background">
        <section className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center mb-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-green-600" />
            </motion.div>
            <h1 className="font-display font-bold text-2xl md:text-3xl mb-2">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground">
              {deliveryType === 'pickup'
                ? "We're preparing your order now"
                : 'Your order is on its way'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-md mx-auto"
          >
            <LivePrepTimer totalMinutes={8} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-8"
          >
            <button
              onClick={() => navigate('/')}
              className="btn-primary"
            >
              Back to Home
            </button>
          </motion.div>
        </section>
      </div>
    );
  }

  if (items.length === 0) {
    navigate('/order');
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display font-bold text-2xl text-primary-foreground">
              Checkout
            </h1>
            <p className="text-primary-foreground/80 text-sm">
              Almost there!
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Delivery Address */}
          {deliveryType === 'delivery' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-cafe"
            >
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-5 h-5 text-accent" />
                <h3 className="font-display font-semibold">Delivery Address</h3>
              </div>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
                className="w-full px-4 py-3 bg-secondary rounded-xl border border-border focus:border-accent focus:outline-none transition-colors"
              />
            </motion.div>
          )}

          {/* Pickup Info */}
          {deliveryType === 'pickup' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-cafe"
            >
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-5 h-5 text-accent" />
                <h3 className="font-display font-semibold">Pickup Location</h3>
              </div>
              <p className="text-muted-foreground">
                123 Coffee Lane, Downtown
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Ready at: {selectedTime || 'ASAP (~5 min)'}
              </p>
            </motion.div>
          )}

          {/* Payment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card-cafe"
          >
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="w-5 h-5 text-accent" />
              <h3 className="font-display font-semibold">Payment</h3>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Card number"
                className="w-full px-4 py-3 bg-secondary rounded-xl border border-border focus:border-accent focus:outline-none transition-colors"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="px-4 py-3 bg-secondary rounded-xl border border-border focus:border-accent focus:outline-none transition-colors"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className="px-4 py-3 bg-secondary rounded-xl border border-border focus:border-accent focus:outline-none transition-colors"
                />
              </div>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-cafe"
          >
            <h3 className="font-display font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.quantity}x {item.name}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-2">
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
              <div className="flex justify-between font-semibold text-lg pt-2">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>

          {/* Confirm Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleConfirmOrder}
            className="btn-accent w-full text-lg py-4"
          >
            Place Order · ${finalTotal.toFixed(2)}
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
