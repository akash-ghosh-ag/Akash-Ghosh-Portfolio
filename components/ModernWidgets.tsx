
import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const ECGWaveform: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
      <svg width="100%" height="100%" viewBox="0 0 1000 200" preserveAspectRatio="none" className="text-medical-400">
        <motion.path
          d="M 0 100 L 100 100 L 110 80 L 120 120 L 130 100 L 250 100 L 260 40 L 275 160 L 290 100 L 400 100 L 410 90 L 420 110 L 430 100 L 600 100 L 615 20 L 635 180 L 655 100 L 800 100 L 810 85 L 820 115 L 830 100 L 1000 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: [0, 1], 
            opacity: [0, 1, 0],
            x: [0, -100]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        />
      </svg>
    </div>
  );
};

interface SparkleCursorProps {
  sliderPos: number;
}

export const SparkleCursor: React.FC<SparkleCursorProps> = ({ sliderPos }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; size: number; isCreative: boolean }[]>([]);
  const [isCreative, setIsCreative] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Determine which side of the slider the mouse is on
      const screenWidth = window.innerWidth;
      const currentIsCreative = e.clientX < (screenWidth * (sliderPos / 100));
      setIsCreative(currentIsCreative);

      if (Math.random() > 0.82) {
        const id = Date.now();
        setSparkles(prev => [
          ...prev.slice(-15), 
          { 
            id, 
            x: e.clientX, 
            y: e.clientY, 
            size: Math.random() * 18 + 8,
            isCreative: currentIsCreative
          }
        ]);
        setTimeout(() => setSparkles(prev => prev.filter(s => s.id !== id)), 1000);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [sliderPos]);

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className={`fixed top-0 left-0 w-10 h-10 border rounded-full pointer-events-none z-[10000] mix-blend-screen transition-colors duration-300 ${isCreative ? 'border-amber-500/40' : 'border-medical-400/30'}`}
        animate={{ x: position.x - 20, y: position.y - 20, scale: isCreative ? 1.1 : 1 }}
        transition={{ type: "spring", damping: 25, stiffness: 300, mass: 0.5 }}
      />
      
      {/* Center Dot */}
      <motion.div
        className={`fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none z-[10000] transition-colors duration-300 ${isCreative ? 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)]' : 'bg-medical-500 shadow-[0_0_15px_rgba(14,165,233,0.8)]'}`}
        animate={{ x: position.x - 5, y: position.y - 5 }}
        transition={{ type: "spring", damping: 35, stiffness: 500, mass: 0.1 }}
      />

      {/* Trailing Sparkles */}
      {sparkles.map(s => (
        <motion.div
          key={s.id}
          className="fixed pointer-events-none z-[9999] mix-blend-screen"
          initial={{ opacity: 1, scale: 0, rotate: 0 }}
          animate={{ opacity: 0, scale: 1.8, y: -50, rotate: 180 }}
          style={{ left: s.x, top: s.y, fontSize: s.size }}
        >
          <span className={`drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] transition-colors duration-300 ${s.isCreative ? 'text-amber-500' : 'text-medical-400'}`}>
            {s.isCreative ? '✦' : '✚'}
          </span>
        </motion.div>
      ))}
    </>
  );
};

export const FlameSparkles: React.FC = () => {
  const [embers, setEmbers] = useState<{ id: number; x: number; delay: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setEmbers(prev => [
        ...prev.slice(-30),
        { 
          id: Math.random(), 
          x: Math.random() * 100, 
          delay: Math.random() * 5, 
          duration: 5 + Math.random() * 10,
          size: 2 + Math.random() * 4
        }
      ]);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020617]">
      <div className="absolute inset-0 bg-gradient-to-t from-medical-900/20 via-transparent to-transparent" />
      {embers.map(e => (
        <motion.div
          key={e.id}
          className="absolute bottom-[-20px] bg-medical-500 rounded-full blur-[2px]"
          initial={{ opacity: 0, y: 0, x: `${e.x}%` }}
          animate={{ 
            opacity: [0, 0.8, 0], 
            y: -1000,
            x: [`${e.x}%`, `${e.x + (Math.random() * 10 - 5)}%`]
          }}
          transition={{ 
            duration: e.duration, 
            delay: e.delay,
            ease: "linear",
            repeat: Infinity 
          }}
          style={{ width: e.size, height: e.size }}
        />
      ))}
    </div>
  );
};

export const CreativeSparkles: React.FC = () => {
  const [embers, setEmbers] = useState<{ id: number; x: number; delay: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setEmbers(prev => [
        ...prev.slice(-30),
        { 
          id: Math.random(), 
          x: Math.random() * 100, 
          delay: Math.random() * 5, 
          duration: 4 + Math.random() * 8,
          size: 2 + Math.random() * 4
        }
      ]);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-amber-900/10 via-transparent to-transparent" />
      {embers.map(e => (
        <motion.div
          key={e.id}
          className="absolute bottom-[-20px] bg-amber-500 rounded-full blur-[1px]"
          initial={{ opacity: 0, y: 0, x: `${e.x}%` }}
          animate={{ 
            opacity: [0, 0.6, 0], 
            y: -800,
            x: [`${e.x}%`, `${e.x + (Math.random() * 15 - 7.5)}%`]
          }}
          transition={{ 
            duration: e.duration, 
            delay: e.delay,
            ease: "easeOut",
            repeat: Infinity 
          }}
          style={{ width: e.size, height: e.size }}
        />
      ))}
    </div>
  );
};

export const MagneticButton: React.FC<{ children: React.ReactNode; className?: string; href?: string; onClick?: () => void }> = ({ children, className = "", href, onClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.4);
    y.set((clientY - centerY) * 0.4);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </motion.div>
  );

  return href ? <a href={href} target="_blank" rel="noopener noreferrer">{Content}</a> : Content;
};

export const TiltCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-200, 200], [10, -10]);
  const rotateY = useTransform(x, [-200, 200], [-10, 10]);
  const glareX = useTransform(x, [-200, 200], [0, 100]);
  const glareY = useTransform(y, [-200, 200], [0, 100]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - (rect.left + rect.width / 2));
    y.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY }}
      className={`perspective-container ${className}`}
    >
      <motion.div className="glass-3d relative w-full h-full rounded-[40px] overflow-hidden border border-white/5">
        <motion.div 
          className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/5 via-transparent to-transparent z-10"
          style={{ 
            background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.1) 0%, transparent 60%)`
          }}
        />
        {children}
      </motion.div>
    </motion.div>
  );
};
