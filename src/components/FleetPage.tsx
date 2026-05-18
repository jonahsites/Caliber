import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FLEET, Vehicle } from '../constants';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { CaliberButton } from './CaliberButton';

export function FleetPage({ onSelectVehicle }: { onSelectVehicle: (v: Vehicle) => void }) {
  const [view, setView] = useState<'registry' | 'portfolio'>('registry');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const brands = Array.from(new Set(FLEET.map(v => {
    if (v.name.startsWith('Land Rover')) return 'Land Rover';
    if (v.name.startsWith('Mercedes-Benz')) return 'Mercedes-Benz';
    if (v.name.startsWith('Mercedes Benz')) return 'Mercedes-Benz';
    return v.name.split(' ')[0];
  })));
  
  const filteredFleet = selectedBrand 
    ? FLEET.filter(v => v.name.startsWith(selectedBrand))
    : FLEET;

  return (
    <div className="pt-20 min-h-screen">
      <AnimatePresence mode="wait">
        {view === 'registry' ? (
          <motion.section 
            key="registry"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen w-full px-6 md:px-24 py-16 overflow-hidden bg-black text-gold-500 font-display uppercase"
          >
            <div className="max-w-[1440px] mx-auto h-full flex flex-col">
               <div className="flex justify-between mb-12 border-b border-gold-500/20 pb-4">
                  <h2 className="text-3xl md:text-5xl font-medium tracking-tighter italic">BRAND REGISTRY.</h2>
                  <div className="flex flex-col items-end">
                     <span className="text-xl md:text-2xl italic leading-none">{brands.length.toString().padStart(3, '0')}</span>
                     <span className="text-[8px] opacity-30 mt-1 uppercase tracking-widest font-sans font-bold">Total Brands</span>
                  </div>
               </div>
               
               <div className="flex-1">
                  {brands.map((brand, i) => (
                    <motion.div 
                      key={brand} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => {
                        setSelectedBrand(brand);
                        setView('portfolio');
                      }}
                      className="flex justify-between items-center py-4 md:py-6 border-b border-white/5 hover:italic transition-all group cursor-pointer"
                    >
                       <div className="flex items-baseline gap-4 md:gap-8">
                          <span className="text-[10px] opacity-20 hidden md:block font-sans">{(i + 1).toString().padStart(2, '0')}</span>
                          <span className="text-2xl md:text-6xl tracking-tight leading-none group-hover:pl-4 transition-all origin-left group-hover:text-white transition-colors duration-300 font-medium italic">
                            {brand.toUpperCase()}
                          </span>
                       </div>
                       <div className="flex flex-col items-end gap-2">
                          <span className="text-sm md:text-base font-sans tracking-tight opacity-40 group-hover:opacity-100 group-hover:text-white transition-all text-right uppercase">
                            {FLEET.filter(v => v.name.startsWith(brand)).length} UNITS
                          </span>
                          <CaliberButton className="h-8 px-3 opacity-40 group-hover:opacity-100 transition-opacity">
                            Open Collection
                          </CaliberButton>
                       </div>
                    </motion.div>
                  ))}
               </div>
            </div>
          </motion.section>
        ) : (
          <motion.section 
            key="portfolio"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="relative min-h-screen w-full px-6 md:px-24 py-24 overflow-hidden bg-[#0a0a0a] text-white"
          >
            <div className="absolute top-28 left-6 md:left-24 z-20">
              <CaliberButton 
                onClick={() => setView('registry')}
                className="h-10 px-4"
              >
                <div className="flex items-center gap-2">
                  <ArrowLeft size={14} /> 
                  <span>Registry</span>
                </div>
              </CaliberButton>
            </div>

            <div className="flex flex-col gap-12 h-full py-12">
               <div className="flex justify-between items-baseline border-b border-white/10 pb-8 mt-12">
                  <h2 className="text-4xl md:text-5xl font-display italic text-gold-500">{selectedBrand} Collection.</h2>
                  <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 italic font-sans font-medium">Sorted By Tier // 2026</span>
               </div>
               
               <div className="flex-1 flex gap-6 md:gap-8 overflow-x-auto pb-12 snap-x hide-scrollbar">
                  {filteredFleet.map((item, i) => (
                    <motion.div 
                      key={item.id} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      onClick={() => onSelectVehicle(item)}
                      className="min-w-[320px] md:min-w-[450px] bg-white/5 border border-white/10 p-8 md:p-12 flex flex-col justify-between snap-center group hover:border-gold-500 transition-all relative overflow-hidden cursor-pointer"
                    >
                      <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-25 transition-opacity duration-700">
                        <img src={item.image} alt="" className="w-full h-full object-cover grayscale" />
                      </div>

                       <div className="relative z-10 flex flex-col gap-4">
                          <span className="text-[10px] text-gold-500 uppercase tracking-widest font-bold font-sans not-italic">Tier Platinum</span>
                          <h3 className="text-4xl md:text-6xl font-display italic leading-none">{item.name.replace(/_/g, ' ')}</h3>
                          <p className="text-sm opacity-40 leading-relaxed font-sans mt-4 italic max-w-xs uppercase tracking-wide">
                            {item.engine || 'High performance'} power unit. Absolute precision for {item.type.toLowerCase()} dynamics.
                          </p>
                       </div>
                       
                       <div className="relative z-10 flex justify-between items-end font-sans not-italic mt-12">
                          <div className="flex flex-col">
                            <span className="text-[10px] opacity-30 uppercase font-medium tracking-widest mb-1 font-sans">Daily Rate</span>
                            <span className="text-3xl md:text-4xl font-display font-medium italic">${(800 + i * 200).toLocaleString()}</span>
                          </div>
                          <CaliberButton className="px-8 py-4">
                            Reserve
                          </CaliberButton>
                       </div>
                    </motion.div>
                  ))}
               </div>
            </div>

            <style>{`
              .hide-scrollbar::-webkit-scrollbar { display: none; }
              .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
