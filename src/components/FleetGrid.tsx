import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FLEET, Vehicle } from '../constants';
import { CaliberButton } from './CaliberButton';

export function FleetGrid({ onSelectVehicle }: { onSelectVehicle: (v: Vehicle) => void }) {
  const [showAll, setShowAll] = useState(false);
  const INITIAL_COUNT = 8;
  const displayedVehicles = showAll ? FLEET : FLEET.slice(0, INITIAL_COUNT);
  return (
    <section id="fleet" className="relative py-24 w-full overflow-hidden bg-black text-white font-sans">
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold-500 font-bold">Active Archive</span>
            <h2 className="text-5xl md:text-7xl font-display font-medium italic uppercase tracking-tighter">THE COLLECTION.</h2>
          </div>
          <div className="flex gap-4">
            <CaliberButton variant="outline" className="h-12">Filter 01</CaliberButton>
            <CaliberButton className="h-12">Sort Alpha</CaliberButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {displayedVehicles.map((vehicle, i) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                onClick={() => onSelectVehicle(vehicle)}
                className="group relative bg-[#0a0a0a] border border-white/5 p-12 flex flex-col justify-between overflow-hidden cursor-pointer hover:border-gold-500/50 transition-all min-h-[320px]"
              >
                {/* Background Image - Low Opacity */}
                <div className="absolute inset-0 z-0 grayscale opacity-20 group-hover:opacity-10 transition-all duration-700 scale-100 group-hover:scale-105">
                  <img 
                    src={vehicle.image} 
                    alt="" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gold-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10"></div>

                <div className="relative z-20 flex flex-col h-full justify-between group-hover:text-black">
                  <span className="text-[10px] opacity-40 group-hover:text-black/60 uppercase tracking-widest font-bold">
                    SPEC: {vehicle.engine?.replace(/_/g, ' ') || vehicle.type}
                  </span>
                  
                  <div className="flex flex-col mt-auto">
                    <span className="text-3xl md:text-4xl font-display font-medium italic leading-none mb-2 break-words">
                      {vehicle.name.replace(/_/g, ' ')}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.4em] opacity-40 group-hover:text-black shadow-gold-500">
                      View Details
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {FLEET.length > INITIAL_COUNT && (
          <div className="mt-16 flex justify-center">
            <CaliberButton 
              variant="outline" 
              className="px-12 h-16"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Show Fewer' : 'Explore Entire Fleet'}
            </CaliberButton>
          </div>
        )}

      </div>
    </section>
  );
}
