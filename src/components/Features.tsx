import { motion } from 'motion/react';
import { Star, ShieldCheck, Zap, Clock, Trophy } from 'lucide-react';
import { REVIEWS } from '../constants';

export function Features() {
  const stats = [
    { label: "Available Vehicles", value: "25+", icon: <Trophy className="text-gold-500" /> },
    { label: "Successful Trips", value: "1,000+", icon: <Zap className="text-gold-500" /> },
    { label: "Rental Reviews", value: "5 Stars", icon: <Star className="text-gold-500" /> },
    { label: "Drop-Off Available", value: "24/7", icon: <Clock className="text-gold-500" /> },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent_70%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 luxury-card"
            >
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <div className="text-4xl font-display font-medium text-gold-500 mb-2 italic">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-gold-500 font-display italic text-lg tracking-widest mb-4">The Caliber Standard</h2>
            <h3 className="text-4xl md:text-5xl font-display font-medium italic mb-8">WHY CHOOSE CALIBER LUXURY?</h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We're not a broker and we own what we rent. This means clean cars, faster handoffs, and 
              no third-party excuses. We care for each vehicle and guarantee satisfaction for all 
              our bookings in Austin and surrounding areas.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Streamlined Booking", desc: "Reserve online in minutes. No hidden fees. No guesswork." },
                { title: "Vehicles For Any Occasion", desc: "From business meetings to weekend getaways, we deliver the right ride." },
                { title: "White Glove Delivery", desc: "We bring the vehicle directly to your hotel, home, or office." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1"><ShieldCheck className="text-gold-500" size={24} /></div>
                  <div>
                    <h4 className="font-bold text-white mb-1 tracking-wide">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square overflow-hidden border border-gold-500/20 shadow-[0_20px_50px_rgba(212,175,55,0.1)]">
              <img 
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80" 
                alt="Luxury Car Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-10 -left-10 bg-black border border-gold-500/30 p-8 shadow-2xl backdrop-blur-xl">
              <div className="text-gold-500 font-display text-5xl font-medium mb-1 italic">#1</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Rated Exotic Rental<br />in North Austin</div>
            </div>
          </motion.div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-5xl font-display font-medium italic mb-4">CLIENT EXPERIENCES</h3>
          <div className="flex justify-center gap-1 mb-8">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} className="fill-gold-500 text-gold-500" />)}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 luxury-card relative"
            >
              <div className="absolute -top-6 left-8 w-12 h-12 overflow-hidden border-2 border-gold-500">
                <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-gray-300 italic mb-6 mt-4 leading-relaxed group-hover:text-white transition-colors">
                "{review.comment}"
              </p>
              <div className="font-bold text-gold-500 tracking-widest uppercase text-xs">— {review.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
