import React from 'react';
import { motion } from 'framer-motion';

export const CinematicShowcase: React.FC = () => {
  return (
    <section className="py-24 px-4 md:px-8 relative overflow-hidden bg-black/20">
      <div className="max-w-[1000px] mx-auto w-full">
        {/* Title Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-12 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter text-center">
            Cinematic <span className="text-amber-500">Showcase</span>
          </h2>
          <div className="flex items-center gap-4">
            <span className="w-12 h-[1px] bg-white/20"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.6em] text-white/40">Visual Narrative</span>
            <span className="w-12 h-[1px] bg-white/20"></span>
          </div>
        </motion.div>

        {/* Video Player Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative group"
        >
          {/* Ambient Glow Layer */}
          <div className="absolute -inset-4 bg-slate-400/5 blur-[60px] rounded-[40px] pointer-events-none group-hover:bg-slate-400/10 transition-all duration-700" />
          
          {/* Theater Frame */}
          <div className="relative aspect-video rounded-[32px] md:rounded-[48px] overflow-hidden bg-black border-[6px] md:border-[12px] border-neutral-900 shadow-2xl shadow-black/80">
            <iframe
              src="https://www.youtube.com/embed/2Glg0Vf7368?autoplay=1&mute=1&loop=1&playlist=2Glg0Vf7368"
              title="Cinematic Showcase"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
            
            {/* Subtle Reflection Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 to-transparent z-10" />
          </div>

          {/* HUD Details */}
          <div className="absolute -bottom-6 left-12 right-12 flex justify-between items-center text-[9px] font-mono text-white/20 uppercase tracking-[0.3em] font-bold">
            <span>4K Master Output</span>
            <span>Ref: 2Glg0Vf7368</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};