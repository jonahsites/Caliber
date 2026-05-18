import { Instagram, Smartphone as Whatsapp, MapPin, Phone, Mail } from 'lucide-react';
import { CaliberButton } from './CaliberButton';

export function Footer({ onNavigate }: { onNavigate: (page: 'home' | 'fleet' | 'blog') => void }) {
  return (
    <footer className="bg-black border-t border-white/5 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <button onClick={() => onNavigate('home')} className="mb-8 block hover:opacity-80 transition-opacity cursor-pointer">
              <img 
                src="https://static.wixstatic.com/media/5090d3_f70111a025c94494949f2bb9eaa78ef3~mv2.png/v1/crop/x_0,y_25,w_931,h_641/fill/w_212,h_146,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1.png" 
                className="h-12 w-auto" 
                alt="Caliber Luxury" 
              />
            </button>
            <p className="text-gray-500 leading-relaxed mb-8">
              Austin's premier exotic and luxury car rental service. 
              Elevating the standard of transportation through a hand-selected fleet 
              and white-glove service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-all">
                <Whatsapp size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-8">Explore</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><button onClick={() => onNavigate('fleet')} className="hover:text-gold-500 transition-colors cursor-pointer">Vehicle Fleet</button></li>
              <li><button onClick={() => onNavigate('blog')} className="hover:text-gold-500 transition-colors cursor-pointer text-left">The Journal</button></li>
              <li><button onClick={() => {onNavigate('home'); window.location.hash = '#about'}} className="hover:text-gold-500 transition-colors cursor-pointer text-left">Our Standard</button></li>
              <li><button onClick={() => {onNavigate('home'); window.location.hash = '#faq'}} className="hover:text-gold-500 transition-colors cursor-pointer text-left">Booking FAQ</button></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-8">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-gold-500 shrink-0" />
                <span className="text-gray-500 text-sm">Austin, Texas &<br />Surrounding Areas</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <span className="text-gray-500 text-sm">512-998-1047</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-gold-500 shrink-0" />
                <span className="text-gray-500 text-sm">info@caliberluxury.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-8">Join Our Community</h4>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-none px-4 py-3 outline-none focus:border-gold-500 text-sm"
              />
              <CaliberButton fullWidth className="h-12">
                Subscribe
              </CaliberButton>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-gray-600 font-bold">
          <div>© 2025 CALIBER LUXURY RENTAL. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
