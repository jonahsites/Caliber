import { motion } from 'motion/react';
import { FAQS } from '../constants';
import { useState } from 'react';
import { Plus, Minus, Send, MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { CaliberButton } from './CaliberButton';

export function ContactAndFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          {/* FAQ Column */}
          <div>
            <h2 className="text-gold-500 font-display italic text-lg tracking-widest mb-4 uppercase">Information</h2>
            <h3 className="text-4xl md:text-5xl font-display font-medium italic mb-12">FREQUENTLY ASKED QUESTIONS</h3>
            
            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <div key={i} className="border-b border-white/10">
                  <button 
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex justify-between items-center py-6 text-left hover:text-gold-500 transition-colors"
                  >
                    <span className="text-lg font-medium italic tracking-wide">{faq.question}</span>
                    {openIndex === i ? <Minus className="text-gold-500" /> : <Plus className="text-gold-500" />}
                  </button>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="pb-6 text-gray-400 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 luxury-card border border-gold-500/10">
              <h4 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
                 <span className="w-8 h-[1px] bg-gold-500"></span>
                 RENTAL REQUIREMENTS
              </h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-1.5 h-1.5 bg-gold-500"></div>
                  <span>Must be at least 25 years of age</span>
                </li>
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-1.5 h-1.5 bg-gold-500"></div>
                  <span>Valid U.S. Driver's License required</span>
                </li>
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-1.5 h-1.5 bg-gold-500"></div>
                  <span>Full-coverage auto insurance is mandatory</span>
                </li>
                <li className="flex items-center gap-4 text-gray-300">
                  <div className="w-1.5 h-1.5 bg-gold-500"></div>
                  <span>Security deposit varies by vehicle</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <div className="p-8 md:p-12 luxury-card border border-gold-500/20 shadow-[0_0_50px_rgba(212,175,55,0.05)]">
              <h2 className="text-3xl font-display font-medium mb-2 uppercase italic">Inquiry Form</h2>
              <p className="text-gray-400 mb-10">Complete the form below and our concierge team will contact you shortly.</p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">First Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-none px-4 py-3 focus:border-gold-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Last Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-none px-4 py-3 focus:border-gold-500 outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Phone Number</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-none px-4 py-3 focus:border-gold-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-none px-4 py-3 focus:border-gold-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-1">What can we help you with?</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-none px-4 py-3 focus:border-gold-500 outline-none transition-all resize-none"></textarea>
                </div>
                <CaliberButton type="submit" fullWidth>
                  <div className="flex items-center gap-2">
                    <span>SEND INQUIRY</span>
                    <Send size={14} />
                  </div>
                </CaliberButton>
              </form>

              <div className="mt-12 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gold-500/10 flex items-center justify-center border border-gold-500/20">
                    <Phone className="text-gold-500" size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-tighter text-gray-500">Call/Text</div>
                    <div className="font-bold">512-998-1047</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gold-500/10 flex items-center justify-center border border-gold-500/20">
                    <MapPin className="text-gold-500" size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-tighter text-gray-500">Location</div>
                    <div className="font-bold">Austin, TX</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
