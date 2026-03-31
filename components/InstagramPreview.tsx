
import React from 'react';
import { motion } from 'framer-motion';

export const InstagramPreview: React.FC = () => {
  return (
    <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-xl border-4 border-white">
      <div className="absolute inset-0 bg-slate-100 flex items-center justify-center flex-col text-center p-6">
        <span className="text-4xl mb-4">📸</span>
        <h5 className="font-black text-slate-900 mb-2 tracking-tight">View My Photography</h5>
        <p className="text-xs text-slate-500 mb-6 uppercase tracking-widest">Life through my lens</p>
        <a 
          href="https://www.instagram.com/mr.photographerakash" 
          target="_blank" 
          className="px-6 py-3 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white font-bold rounded-xl text-xs uppercase tracking-widest shadow-lg"
        >
          @mr.photographerakash
        </a>
      </div>
    </div>
  );
};
