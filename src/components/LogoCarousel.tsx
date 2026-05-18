import { motion } from 'motion/react';

const LOGOS = [
  "FERRARI",
  "LAMBORGHINI",
  "MCLAREN",
  "PORSCHE",
  "BENTLEY",
  "ROLLS ROYCE",
  "ASTON MARTIN",
  "MASERATI",
  "BUGATTI",
  "CADILLAC",
  "RANGE ROVER"
];

export function LogoCarousel() {
  return (
    <div className="py-16 bg-black border-y border-white/5 overflow-hidden">
      <div className="relative flex overflow-x-hidden">
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{
            repeat: Infinity,
            duration: 60,
            ease: "linear",
          }}
          className="flex whitespace-nowrap gap-32 items-center"
        >
          {/* Multiply the logos to ensure gap-free infinite scroll on large screens */}
          {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
            <span 
              key={i} 
              className={`text-2xl font-medium tracking-[0.25em] transition-all duration-500 cursor-default
                ${i % 2 === 0 ? 'font-display italic text-white/10 hover:text-gold-400' : 'font-display italic text-white/5 hover:text-gold-500'}
              `}
            >
              {logo}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
