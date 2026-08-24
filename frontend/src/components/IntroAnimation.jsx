import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState('point'); 

  useEffect(() => {
    // 0-1.5s: Tiny glowing point (phase 'point')
    const t1 = setTimeout(() => setPhase('text'), 1500);
    // 1.5-3.5s: Pulse and text fade in (phase 'text')
    const t2 = setTimeout(() => setPhase('expand'), 3500);
    // 3.5-4.5s: Ripple expands (phase 'expand')
    const t3 = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 4500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-50 overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'expand' ? 0 : 1 }}
      transition={{ duration: 1, delay: 0.2 }}
    >
      {/* Expanding Ripple / Orb */}
      <motion.div
        className="absolute rounded-full bg-slate-200/50"
        style={{
          boxShadow: '0 0 40px rgba(148, 163, 184, 0.4)',
        }}
        initial={{ width: 0, height: 0, opacity: 0 }}
        animate={{
          width: phase === 'point' ? 12 : phase === 'text' ? 16 : 4000,
          height: phase === 'point' ? 12 : phase === 'text' ? 16 : 4000,
          opacity: phase === 'expand' ? 0 : 1,
        }}
        transition={{
          width: { 
            duration: phase === 'expand' ? 1.2 : 1.5, 
            ease: phase === 'expand' ? [0.7, 0, 0.3, 1] : 'easeInOut' 
          },
          height: { 
            duration: phase === 'expand' ? 1.2 : 1.5, 
            ease: phase === 'expand' ? [0.7, 0, 0.3, 1] : 'easeInOut' 
          },
          opacity: { duration: phase === 'expand' ? 1 : 1.5 },
        }}
      />

      {/* Text Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <AnimatePresence>
          {phase === 'text' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, filter: 'blur(4px)' }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <h1 className="text-3xl md:text-5xl font-light tracking-tight text-slate-800 mb-4">
                Accelerating 2D Material Discovery
              </h1>
              <p className="text-base md:text-lg text-slate-500 font-medium tracking-wide">
                AI-guided experiments for high-quality WS₂
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default IntroAnimation;
