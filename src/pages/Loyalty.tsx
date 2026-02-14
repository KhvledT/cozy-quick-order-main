import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Gift, Star, Coffee, Sparkles, ArrowRight } from 'lucide-react';

const rewards = [
  { points: 50, reward: 'Free Size Upgrade', icon: '⬆️' },
  { points: 100, reward: 'Free Pastry', icon: '🥐' },
  { points: 200, reward: 'Free Any Drink', icon: '☕' },
  { points: 500, reward: 'Free Month of Coffee', icon: '🎁' },
];

const LoyaltyPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6"
            >
              <Sparkles className="w-10 h-10 text-accent" />
            </motion.div>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-primary-foreground mb-4">
              Bean Rewards
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Earn points with every sip. Get rewarded for your loyalty.
            </p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="btn-accent text-lg px-8"
            >
              Join Free
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display font-bold text-2xl md:text-3xl mb-2">
            How It Works
          </h2>
          <p className="text-muted-foreground">
            Simple rewards, great coffee
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            {
              icon: Coffee,
              title: 'Order Coffee',
              description: 'Place your order in-store or online',
            },
            {
              icon: Star,
              title: 'Earn Points',
              description: 'Get 1 point for every $1 spent',
            },
            {
              icon: Gift,
              title: 'Get Rewards',
              description: 'Redeem points for free drinks & treats',
            },
          ].map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Rewards Tiers */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-2">
              Rewards
            </h2>
            <p className="text-muted-foreground">
              The more you sip, the more you earn
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {rewards.map((reward, index) => (
              <motion.div
                key={reward.points}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-cafe text-center bg-background"
              >
                <span className="text-4xl mb-4 block">{reward.icon}</span>
                <p className="font-display font-bold text-2xl text-accent mb-1">
                  {reward.points}
                </p>
                <p className="text-sm text-muted-foreground mb-2">points</p>
                <p className="font-medium text-foreground">{reward.reward}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-cafe bg-primary text-center max-w-2xl mx-auto"
        >
          <h2 className="font-display font-bold text-2xl text-primary-foreground mb-4">
            Ready to Start Earning?
          </h2>
          <p className="text-primary-foreground/80 mb-6">
            Join Bean Rewards today and get 10 bonus points on your first order!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="btn-accent"
            >
              Sign Up Now
            </motion.button>
            <Link
              to="/menu"
              className="btn-primary bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 hover:bg-primary-foreground/20 inline-flex items-center justify-center gap-2"
            >
              Start Ordering
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default LoyaltyPage;
