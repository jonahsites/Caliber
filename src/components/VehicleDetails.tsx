import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Fuel, Disc as Transmission, Users, Gauge, Zap, Wind, Info } from 'lucide-react';
import { Vehicle } from '../constants';
import { CaliberButton } from './CaliberButton';

interface VehicleDetailsProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export function VehicleDetails({ vehicle, onClose }: VehicleDetailsProps) {
  if (!vehicle) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-6xl bg-[#0a0a0a] border border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-50 p-2 bg-black/50 text-white hover:text-gold-500 transition-colors border border-white/10"
          >
            <X size={24} />
          </button>

          {/* Image Section */}
          <div className="md:w-3/5 relative bg-black overflow-hidden group">
            <img 
              src={vehicle.image} 
              alt={vehicle.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            
            <div className="absolute bottom-8 left-8">
               <span className="text-gold-500 font-display italic text-lg tracking-widest uppercase mb-2 block">{vehicle.type}</span>
               <h2 className="text-4xl md:text-7xl font-display font-medium italic text-white uppercase leading-none">
                 {vehicle.name}
               </h2>
            </div>
          </div>

          {/* Info Section */}
          <div className="md:w-2/5 p-8 md:p-12 overflow-y-auto custom-scrollbar bg-black/40">
             <div className="space-y-12">
                {/* Description */}
                <div className="space-y-4">
                   <div className="flex items-center gap-2 text-gold-500 font-display italic text-xs uppercase tracking-widest">
                      <Info size={14} />
                      <span>The Experience</span>
                   </div>
                   <p className="text-gray-400 text-sm leading-relaxed font-sans uppercase tracking-wide">
                     {vehicle.description || `Experience the pinnacle of ${vehicle.type.toLowerCase()} performance with the ${vehicle.name}. Designed for those who demand absolute excellence.`}
                   </p>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-8">
                   {vehicle.zeroToSixty && (
                     <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                           <Zap size={12} className="text-gold-500" />
                           <span>Acceleration</span>
                        </div>
                        <div className="text-2xl font-display font-medium italic text-white">{vehicle.zeroToSixty} <span className="text-[10px] uppercase font-sans italic opacity-40">0-60</span></div>
                     </div>
                   )}
                   {vehicle.hp && (
                     <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                           <Gauge size={12} className="text-gold-500" />
                           <span>Power</span>
                        </div>
                        <div className="text-2xl font-display font-medium italic text-white">{vehicle.hp} <span className="text-[10px] uppercase font-sans italic opacity-40">HP</span></div>
                     </div>
                   )}
                   <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                         <Users size={12} className="text-gold-500" />
                         <span>Seating</span>
                      </div>
                      <div className="text-2xl font-display font-medium italic text-white">{vehicle.seats} <span className="text-[10px] uppercase font-sans italic opacity-40">Capacity</span></div>
                   </div>
                   {vehicle.mpg && (
                     <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                           <Wind size={12} className="text-gold-500" />
                           <span>Efficiency</span>
                        </div>
                        <div className="text-2xl font-display font-medium italic text-white">{vehicle.mpg}</div>
                     </div>
                   )}
                </div>

                {/* Quick Info */}
                <div className="grid grid-cols-1 gap-4 pt-8 border-t border-white/5">
                   <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2 text-gray-500 uppercase tracking-widest font-bold">
                         <Fuel size={14} className="text-gold-500" />
                         <span>Fuel Type</span>
                      </div>
                      <span className="text-white font-display italic">{vehicle.fuel || 'Premium'}</span>
                   </div>
                   <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2 text-gray-500 uppercase tracking-widest font-bold">
                         <Transmission size={14} className="text-gold-500" />
                         <span>Transmission</span>
                      </div>
                      <span className="text-white font-display italic">{vehicle.transmission || 'Automatic'}</span>
                   </div>
                   <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2 text-gray-500 uppercase tracking-widest font-bold">
                         <Gauge size={14} className="text-gold-500" />
                         <span>Distance Incl.</span>
                      </div>
                      <span className="text-white font-display italic">{vehicle.distance || '100 mi'}</span>
                   </div>
                </div>

                {/* Booking Action */}
                <div className="pt-8 space-y-4">
                   <div className="flex justify-between items-baseline mb-4">
                      <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold">Daily Rate Starting At</span>
                      <span className="text-4xl font-display font-medium italic text-gold-500">$995</span>
                   </div>
                   <CaliberButton fullWidth href="tel:5129981047" className="h-16 text-xs tracking-[0.3em]">
                      Book Reservation
                   </CaliberButton>
                   <p className="text-[8px] text-gray-600 uppercase text-center tracking-[0.2em] font-medium italic">
                     * Requirements: 25+ Age, Valid ID, Full Coverage Insurance
                   </p>
                </div>
             </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
