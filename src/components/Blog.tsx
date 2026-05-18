import React from 'react';
import { motion } from 'motion/react';
import { BLOG_POSTS } from '../constants';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { CaliberButton } from './CaliberButton';

export function Blog() {
  return (
    <section id="blog" className="py-24 bg-black text-white px-6 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-white/10 pb-12">
          <div className="flex flex-col gap-4">
            <span className="text-gold-500 font-display italic text-lg tracking-widest uppercase">Journal</span>
            <h2 className="text-5xl md:text-8xl font-display font-medium italic uppercase tracking-tighter leading-none">
              THE <br /> <span className="gold-text-gradient">CHRONICLE.</span>
            </h2>
          </div>
          <p className="text-xs opacity-40 uppercase tracking-[0.3em] leading-relaxed max-w-xs text-right">
            Insights, curated travel guides, and the latest from the world of luxury mobility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6 group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden border border-white/10 relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1">
                  <span className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">{post.category}</span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest opacity-40 font-bold font-sans">
                  <div className="flex items-center gap-2">
                    <Calendar size={12} className="text-gold-500" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={12} className="text-gold-500" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-display font-medium italic leading-tight group-hover:text-gold-500 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-sm opacity-40 leading-relaxed uppercase tracking-wide font-sans line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 text-gold-500 text-[10px] uppercase tracking-widest font-bold group-hover:gap-4 transition-all pt-4">
                  <span>Read Article</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 flex justify-center">
           <CaliberButton variant="outline" className="px-12 h-16">
              View All Posts
           </CaliberButton>
        </div>
      </div>
    </section>
  );
}
