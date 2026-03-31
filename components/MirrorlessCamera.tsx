
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SLIDE_IMAGES = [
  "https://drive.google.com/thumbnail?id=1schze9eTz1Kmuo4JILSIejg-cxsysmeb&sz=w1000",
  "https://drive.google.com/thumbnail?id=1MxVryLhQ18BHnStuBaR4GDw97gx-FNKO&sz=w1000",
  "https://drive.google.com/thumbnail?id=1X7t9cA4TrA6FC1qk8MmNr9W9LewW9bUJ&sz=w1000",
  "https://drive.google.com/thumbnail?id=1wjvxoGD-Qjt1Ar8qJxEQSXmUyGu1tJVY&sz=w1000",
  "https://drive.google.com/thumbnail?id=1NnGkYqdhqQgiRmmSivaJKjA49SRZrV2P&sz=w1000",
  "https://drive.google.com/thumbnail?id=1P9M1fc-UywvtdZAm1ZxMM1qzxBixRq1P&sz=w1000",
  "https://drive.google.com/thumbnail?id=1vddTIz1AMmcFPDLIGpgcRizvIcLjrY7p&sz=w1000",
  "https://drive.google.com/thumbnail?id=1W_j3IT_18t14EpukP9mub3KfeiBlecya&sz=w1000",
  "https://drive.google.com/thumbnail?id=1DmnZfb3xX4HnqdvbU5E_Ey1RMepVxn38&sz=w1000",
  "https://drive.google.com/thumbnail?id=18-x2ngrAZefsZWKCK2AdBP7UfqP3-zZP&sz=w1000"
];

export const MirrorlessCamera: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPoweredOn, setIsPoweredOn] = useState(false); // Default to off to show the tooltip
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (!isPoweredOn) return;

    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % SLIDE_IMAGES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPoweredOn]);

  const handleShutter = () => {
    if (!isPoweredOn) return;
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center py-6 md:py-10 perspective-container">
      {/* Enhanced Dynamic Background Glow */}
      <div className="absolute inset-0 bg-amber-500/5 blur-[150px] rounded-full pointer-events-none scale-150" />

      {/* Main Camera Body (Rear View) */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-[850px] aspect-[1.6/1] bg-neutral-900 rounded-[70px] md:rounded-[90px] shadow-[0_80px_160px_-40px_rgba(0,0,0,1)] border border-white/5 overflow-visible"
        style={{
          background: 'linear-gradient(145deg, #1d1d1d 0%, #050505 100%)',
          boxShadow: 'inset 0 2px 10px rgba(255,255,255,0.05), 0 50px 120px rgba(0,0,0,0.9)'
        }}
      >
        {/* Top Controls: Shutter & Dial */}
        <div className="absolute -top-8 right-[18%] w-[130px] h-16 bg-neutral-800 rounded-t-[40px] border-t border-l border-r border-white/10 z-20 flex items-center justify-center shadow-2xl">
          <motion.button 
            onClick={handleShutter}
            whileTap={{ y: 4 }}
            className="w-20 h-10 bg-neutral-700 rounded-full border border-white/5 shadow-inner flex items-center justify-center cursor-pointer hover:bg-neutral-600 transition-colors"
          >
            <div className="w-16 h-1.5 bg-white/5 rounded-full" />
          </motion.button>
        </div>

        {/* Top Controls: Mode Dial */}
        <div className="absolute -top-12 left-[28%] w-24 h-24 bg-neutral-900 border border-white/10 rounded-full z-10 shadow-2xl flex items-center justify-center">
           <div className="w-18 h-18 border border-white/10 rounded-full border-dashed animate-[spin_60s_linear_infinite]" />
           <div className="absolute top-1.5 w-1.5 h-3 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
        </div>

        {/* Power Toggle Switch & Instruction Popup */}
        <div className="absolute -top-6 left-[12%] flex flex-col items-center gap-1.5 z-30">
          <AnimatePresence>
            {!isPoweredOn && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ 
                  opacity: [0.4, 1, 0.4], 
                  y: 0, 
                  scale: 1 
                }}
                exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                transition={{ 
                  opacity: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                  y: { duration: 0.4 }
                }}
                className="absolute bottom-full mb-6 whitespace-nowrap px-4 py-2 glass-3d rounded-xl border-amber-500/40 border shadow-[0_0_20px_rgba(245,158,11,0.2)] pointer-events-none"
              >
                <div className="relative">
                  <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em]">
                    Power on to view archive
                  </span>
                  {/* Tooltip Point */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1d1d1d] border-r border-b border-amber-500/40 rotate-45" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button 
            onClick={() => setIsPoweredOn(!isPoweredOn)}
            whileHover={{ scale: 1.05 }}
            className={`w-20 h-9 rounded-full p-1 border border-white/10 transition-colors ${isPoweredOn ? 'bg-green-500/20' : 'bg-neutral-800'}`}
          >
             <motion.div 
               animate={{ x: isPoweredOn ? 44 : 0 }}
               className={`w-7 h-7 rounded-full shadow-lg ${isPoweredOn ? 'bg-green-400' : 'bg-neutral-600'}`}
             />
          </motion.button>
          <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.3em]">Power</span>
        </div>

        {/* LCD Screen Display Area */}
        <div className="absolute inset-6 md:inset-10 bg-[#010101] rounded-[50px] md:rounded-[70px] overflow-hidden border border-white/20 shadow-[inset_0_0_40px_rgba(0,0,0,1)] z-10">
          <AnimatePresence mode="wait">
            {isPoweredOn ? (
              <motion.div 
                key="lcd-active"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full relative"
              >
                {/* Image Container with Aspect Ratio Handling */}
                <div className="absolute inset-0 z-0 bg-black overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentIdx}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                      className="relative w-full h-full flex items-center justify-center"
                    >
                      {/* Blurred Background Layer (handles gaps for mixed aspect ratios) */}
                      <img 
                        src={SLIDE_IMAGES[currentIdx]}
                        className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-30 scale-110"
                        alt=""
                      />
                      
                      {/* Main Sharp Image (Fully visible, no cropping) */}
                      <img 
                        src={SLIDE_IMAGES[currentIdx]}
                        className="relative z-10 w-full h-full object-contain shadow-2xl"
                        alt={`Portfolio View ${currentIdx + 1}`}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Professional Camera HUD (Overlays) */}
                <div className="absolute inset-0 z-20 pointer-events-none p-6 md:p-12 flex flex-col justify-between text-white">
                   <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                         <motion.div 
                           animate={{ opacity: [1, 0, 1] }}
                           transition={{ duration: 1, repeat: Infinity }}
                           className="w-3 h-3 rounded-full bg-red-600 shadow-[0_0_12px_red]"
                         />
                         <span className="text-[11px] font-black tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">REC</span>
                      </div>
                      <div className="flex gap-4">
                         <span className="text-[11px] font-mono tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">ISO 100</span>
                         <div className="px-2 py-0.5 rounded border border-amber-500/60 bg-black/60 backdrop-blur-sm text-amber-500 text-[10px] font-black uppercase">4K PRORES</div>
                      </div>
                   </div>

                   <div className="flex justify-between items-end">
                      <div className="space-y-1.5">
                         <div className="text-[12px] font-black uppercase tracking-[0.3em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">Alpha Arc-9 Cinema</div>
                         <div className="flex gap-4 text-[10px] text-white/80 font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                            <span>f/1.2</span>
                            <span>1/2000s</span>
                            <span>EV +0.0</span>
                         </div>
                      </div>
                      
                      {/* Progress Indicator */}
                      <div className="flex items-center gap-4">
                        <div className="w-32 h-[3px] bg-white/20 rounded-full overflow-hidden">
                           <motion.div 
                             key={currentIdx}
                             initial={{ width: 0 }}
                             animate={{ width: '100%' }}
                             transition={{ duration: 5, ease: "linear" }}
                             className="h-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)]"
                           />
                        </div>
                        <div className="text-[10px] font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-bold">{currentIdx + 1} / {SLIDE_IMAGES.length}</div>
                      </div>
                   </div>
                </div>

                {/* Composition Grid Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.15] z-10">
                   <div className="w-full h-full border border-white/20 grid grid-cols-3 grid-rows-3">
                      {[...Array(9)].map((_, i) => (
                        <div key={i} className="border-[0.5px] border-white/20" />
                      ))}
                   </div>
                </div>
              </motion.div>
            ) : (
              <div className="w-full h-full bg-[#050505] flex items-center justify-center">
                 <div className="text-center space-y-4">
                    <div className="w-12 h-12 rounded-full border-2 border-white/5 border-t-white/40 animate-spin mx-auto" />
                    <span className="text-[10px] font-black text-white/20 uppercase tracking-[1.2em]">System Standby</span>
                 </div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Thumb Grip Detail */}
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/50 to-transparent rounded-r-[90px] pointer-events-none" />
        
        {/* Navigation Buttons Mock */}
        <div className="absolute bottom-12 right-16 w-14 h-14 rounded-full border border-white/10 bg-black/40 flex items-center justify-center z-20 shadow-xl">
           <div className="grid grid-cols-3 gap-1.5">
              {[...Array(9)].map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 4 ? 'bg-amber-500/60' : 'bg-white/10'}`} />
              ))}
           </div>
        </div>
      </motion.div>

      {/* Shutter Flash Effect */}
      <AnimatePresence>
        {flash && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[9999] pointer-events-none"
          />
        )}
      </AnimatePresence>
    </div>
  );
};
