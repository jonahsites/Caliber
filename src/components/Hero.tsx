import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { CaliberButton } from './CaliberButton';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://static.wixstatic.com/media/5dbb0e_fdedcc5c7a6f47b99c9f432516149ab4~mv2.jpg/v1/fill/w_1286,h_1004,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_1709_JPG.jpg" 
          alt="Luxury Car Austin" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="https://static.wixstatic.com/media/5090d3_f70111a025c94494949f2bb9eaa78ef3~mv2.png/v1/crop/x_0,y_25,w_931,h_641/fill/w_212,h_146,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1.png" 
            alt="Caliber Rentals Logo" 
            className="w-24 md:w-32 mx-auto mb-8 filter brightness-110"
          />
          <h2 className="text-gold-500 font-display italic text-lg md:text-xl mb-4 tracking-widest uppercase">
            Exotic & Luxury Car Rentals in Austin
          </h2>
          <h1 className="text-4xl md:text-7xl font-display font-medium italic mb-8 leading-tight">
            THE ULTIMATE <br />
            <span className="gold-text-gradient">DRIVING EXPERIENCE</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light tracking-wide">
            Luxury is a lifestyle. Rent it from Austin's leading exotic fleet. 
            Moments that demand power, prestige, and presence.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <CaliberButton href="#fleet">
              <div className="flex items-center gap-2">
                <span>START RESERVATION</span>
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </CaliberButton>
            <CaliberButton href="#about" variant="outline">
              EXPLORE FLEET
            </CaliberButton>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold-500/50"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-gold-500 to-transparent"></div>
      </motion.div>
    </section>
  );
}
