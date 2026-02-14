import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, Zap } from 'lucide-react';
import { menuItems } from '@/data/menuData';
import { MenuItemCard } from '@/components/cafe/MenuItemCard';
import { OneClickReorder } from '@/components/cafe/OneClickReorder';
import heroCafe from '@/assets/hero-cafe.jpg';

const Index = () => {
  const popularItems = menuItems.filter((item) => item.popular).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroCafe}
            alt="Cozy café interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee-dark/90 via-coffee-dark/70 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg"
          >
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-4 leading-tight">
              Your Daily
              <br />
              Coffee Ritual
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl mb-8">
              Handcrafted drinks, made with love. Order ahead and skip the line.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu" className="btn-accent text-center inline-flex items-center justify-center gap-2">
                Order Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/menu"
                className="btn-primary bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20 text-center"
              >
                View Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-primary py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { icon: Zap, text: 'Ready in 5 min' },
              { icon: Clock, text: 'Open 7am - 7pm' },
              { icon: MapPin, text: '123 Coffee Lane' },
            ].map((item, index) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-2 text-primary-foreground"
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* One-Click Reorder */}
      <section className="container mx-auto px-4 py-12">
        <OneClickReorder />
      </section>

      {/* Popular Items */}
      <section className="container mx-auto px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
            Popular Picks
          </h2>
          <p className="text-muted-foreground">
            Fan favorites, ready in minutes
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {popularItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <MenuItemCard item={item} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-accent font-medium hover:underline"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Location Preview */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                Find Us Here
              </h2>
              <p className="text-muted-foreground mb-6">
                Nestled in the heart of downtown, just a short walk from the park.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-accent" />
                  <span>123 Coffee Lane, Downtown</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-accent" />
                  <span>Mon-Fri: 7am-7pm | Sat-Sun: 8am-6pm</span>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 btn-primary mt-6"
              >
                Get Directions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-muted rounded-2xl h-64 md:h-80 flex items-center justify-center"
            >
              <div className="text-center text-muted-foreground">
                <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Map Preview</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
