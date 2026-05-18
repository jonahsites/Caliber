import { motion } from 'motion/react';

export function ProcessSection() {
  const steps = [
    { n: "01", t: "IDENTITY VERIFICATION", d: "Secure biometrics and documentation approval via our encrypted vault." },
    { n: "02", t: "FLEET SELECTION", d: "Select your desired apparatus from our live-status Austin inventory." },
    { n: "03", t: "HANDOVER PROTOCOL", d: "GPS-synchronized delivery to your precise coordinates in Austin." }
  ];

  return (
    <section className="relative min-h-[80vh] w-full flex flex-col py-24 px-4 md:px-12 lg:px-24 overflow-hidden bg-black text-white font-sans border-t border-white/5">
      <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 flex-1">
        <div className="lg:col-span-4 border-r border-white/10 pr-12 flex flex-col justify-between py-8">
          <div>
            <span className="text-gold-500 font-display italic text-lg tracking-widest mb-4 block">Our Method</span>
            <h2 className="text-6xl md:text-8xl font-display font-medium italic uppercase leading-none tracking-tighter">THE <br /> <span className="gold-text-gradient">PATH.</span></h2>
          </div>
          <p className="text-xs opacity-40 uppercase tracking-[0.3em] leading-relaxed mt-12">Three stages to absolute luxury performance.</p>
        </div>
        
        <div className="lg:col-span-8 grid grid-rows-3 gap-1 relative">
           {steps.map((step, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ delay: i * 0.1 }}
               viewport={{ once: true }}
               className="flex items-center gap-6 md:gap-12 group hover:bg-white/5 transition-all p-8 md:p-12 border-b border-white/5 cursor-default"
             >
                <span className="text-5xl md:text-7xl font-display font-medium italic opacity-10 group-hover:opacity-100 group-hover:text-gold-500 transition-all duration-500">{step.n}</span>
                <div className="flex flex-col">
                  <span className="text-xl md:text-2xl font-bold uppercase mb-2 tracking-tight group-hover:text-gold-500 transition-colors">{step.t}</span>
                  <p className="max-w-md text-[10px] md:text-xs opacity-40 uppercase tracking-widest leading-loose">{step.d}</p>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
