import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Instagram } from 'lucide-react';

const hours = [
  { day: 'Monday - Friday', time: '7:00 AM - 7:00 PM' },
  { day: 'Saturday', time: '8:00 AM - 6:00 PM' },
  { day: 'Sunday', time: '8:00 AM - 5:00 PM' },
];

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="font-display font-bold text-3xl md:text-4xl text-primary-foreground mb-2">
              Visit Us
            </h1>
            <p className="text-primary-foreground/80">
              We'd love to see you
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info Section */}
          <div className="space-y-8">
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-cafe"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-2">
                    Location
                  </h3>
                  <p className="text-muted-foreground">
                    123 Coffee Lane
                    <br />
                    Downtown, CA 90210
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-medium text-sm mt-2 inline-block hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="card-cafe"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-lg mb-3">
                    Opening Hours
                  </h3>
                  <div className="space-y-2">
                    {hours.map((item) => (
                      <div
                        key={item.day}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-muted-foreground">{item.day}</span>
                        <span className="font-medium">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card-cafe"
            >
              <h3 className="font-display font-semibold text-lg mb-4">
                Get In Touch
              </h3>
              <div className="space-y-3">
                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>(123) 456-7890</span>
                </a>
                <a
                  href="mailto:hello@brewandbean.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>hello@brewandbean.com</span>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  <span>@brewandbean</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="h-[400px] lg:h-full min-h-[400px] bg-muted rounded-2xl flex items-center justify-center"
          >
            <div className="text-center text-muted-foreground">
              <MapPin className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="font-medium">Map Integration</p>
              <p className="text-sm">Google Maps placeholder</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <section className="bg-primary mt-12 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary-foreground/80 text-sm">
            © 2025 Brew & Bean. Made with ☕ and love.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
