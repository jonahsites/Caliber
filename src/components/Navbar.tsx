import { motion } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';
import { CaliberButton } from './CaliberButton';

export function Navbar({ onNavigate }: { onNavigate: (page: 'home' | 'fleet' | 'blog') => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <button 
            onClick={() => onNavigate('home')}
            className="flex-shrink-0 flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img 
              src="https://static.wixstatic.com/media/5090d3_f70111a025c94494949f2bb9eaa78ef3~mv2.png/v1/crop/x_0,y_25,w_931,h_641/fill/w_212,h_146,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1.png" 
              alt="Caliber Rentals" 
              className="h-12 w-auto brightness-110 contrast-125"
            />
          </button>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate('fleet')}
              className="text-sm font-medium hover:text-gold-500 transition-colors uppercase tracking-widest cursor-pointer"
            >
              Fleet
            </button>
            <button 
              onClick={() => onNavigate('blog')}
              className="text-sm font-medium hover:text-gold-500 transition-colors uppercase tracking-widest cursor-pointer"
            >
              Blog
            </button>
            <a href="#about" onClick={() => onNavigate('home')} className="text-sm font-medium hover:text-gold-500 transition-colors uppercase tracking-widest">About</a>
            <a href="#faq" onClick={() => onNavigate('home')} className="text-sm font-medium hover:text-gold-500 transition-colors uppercase tracking-widest">FAQ</a>
            
            <CaliberButton href="tel:5129981047" className="h-[44px]">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>512-998-1047</span>
              </div>
            </CaliberButton>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-b border-white/5 px-4 pt-2 pb-6 space-y-4"
        >
          <button 
            onClick={() => { onNavigate('fleet'); setIsOpen(false); }} 
            className="block text-lg font-medium py-2 text-white w-full text-left"
          >
            Fleet
          </button>
          <button 
            onClick={() => { onNavigate('blog'); setIsOpen(false); }} 
            className="block text-lg font-medium py-2 text-white w-full text-left"
          >
            Blog
          </button>
          <a href="#about" className="block text-lg font-medium py-2" onClick={() => { onNavigate('home'); setIsOpen(false); }}>About</a>
          <a href="#faq" className="block text-lg font-medium py-2" onClick={() => { onNavigate('home'); setIsOpen(false); }}>FAQ</a>
          <CaliberButton href="tel:5129981047" fullWidth>
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>Call to Book</span>
            </div>
          </CaliberButton>
        </motion.div>
      )}
    </nav>
  );
}
