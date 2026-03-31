
import React from 'react';
import { motion } from 'framer-motion';

const GALLERY_IMAGES = [
  "https://drive.google.com/thumbnail?id=17f1J0UP9WJ8NzveNfLZ-u1d6qvs72xxM&sz=w1000",
  "https://drive.google.com/thumbnail?id=1TjzVP-qCtlVjeec2IzgJmTdrPC-feIAy&sz=w1000",
  "https://drive.google.com/thumbnail?id=1V1-ZRktV7cO2yPCHPTkB2_vMmpxEewpO&sz=w1000",
  "https://drive.google.com/thumbnail?id=1Jse_jCu258sd4W8_GThjgBln6mNxeUX1&sz=w1000",
  "https://drive.google.com/thumbnail?id=1PCVPBK4pEjQ_bKq4nR0vLUsz28QOVlhP&sz=w1000",
  "https://drive.google.com/thumbnail?id=13BCO0-btfva24cIl-HZLQX-N3Rc1y2Hj&sz=w1000",
  "https://drive.google.com/thumbnail?id=1Uy8u3Z_CemBdYE6ZBfQcfPDIxHPPe2YA&sz=w1000",
  "https://drive.google.com/thumbnail?id=1olx2x1_ettOLyI-3Lf8G2IsJOKp10kEH&sz=w1000",
  "https://drive.google.com/thumbnail?id=1fAUFTfRfDFvwC8envbJl5oIErNet8Iwv&sz=w1000",
  "https://drive.google.com/thumbnail?id=1Gmr-JvPYeukUVvqTtemLSLJujSvkUZoS&sz=w1000",
  "https://drive.google.com/thumbnail?id=1dejJmlu6DMnDio8OvcjrbnDaCngea1PJ&sz=w1000",
  "https://drive.google.com/thumbnail?id=1lGwdvcfo9r9ppKwRxxPbCnYt-CQQEVNv&sz=w1000",
  "https://drive.google.com/thumbnail?id=148FZDqCMDjlFkMn7LPPdST-8JciJJ-WF&sz=w1000",
  "https://drive.google.com/thumbnail?id=1D_666iMum0fVlz7CMN29t-V7iwh57c1w&sz=w1000",
  "https://drive.google.com/thumbnail?id=1CIswg1BsoA4XwRM88QyiKUvObFHRCEI_&sz=w1000",
  "https://drive.google.com/thumbnail?id=1ecvHS3Jc4IWed0YhzfkKYxjVddY-y7Jd&sz=w1000",
  "https://drive.google.com/thumbnail?id=1udWb1toSO3FiqUEiEFX-F7RePUGPjuIt&sz=w1000",
  "https://drive.google.com/thumbnail?id=13bZlzEmnol3tOhgLfQF351IDb5b5IivL&sz=w1000"
];

export const PhotographyGallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col items-center mb-16 space-y-4">
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Photography Gallery</h2>
        <div className="flex items-center gap-4">
          <span className="w-12 h-[1px] bg-amber-500/50"></span>
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-500">Curated Collection</span>
          <span className="w-12 h-[1px] bg-amber-500/50"></span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {GALLERY_IMAGES.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
            whileHover={{ scale: 1.03, y: -8 }}
            className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl cursor-pointer"
          >
            {/* Glossy Overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Image */}
            <img
              src={src}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 ease-out scale-[1.01] group-hover:scale-110"
              loading="lazy"
            />

            {/* Subtle Frame Detail */}
            <div className="absolute inset-0 border border-white/5 pointer-events-none rounded-2xl z-20" />
            
            {/* Hover Info */}
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
               <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest block mb-1">Archive Entry #{index + 101}</span>
               <span className="text-[11px] font-bold text-white uppercase tracking-[0.2em]">Visual Narrative</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
