"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function Hero() {
  const [fillPercentage, setFillPercentage] = useState(0);
  const [isFullColor, setIsFullColor] = useState(false);

  useEffect(() => {
    // Current target date logic
    const startDate = new Date('2026-03-01T00:00:00').getTime();
    const endDate = new Date('2026-04-01T00:00:00').getTime();
    
    const checkDate = () => {
      const now = new Date('2026-04-01T00:00:00').getTime();
      let percentage = ((now - startDate) / (endDate - startDate)) * 100;
      
      if (percentage > 100) percentage = 100;
      if (percentage < 0) percentage = 0;
      
      setFillPercentage(percentage);
      
      if (percentage >= 100 && !isFullColor) {
        setIsFullColor(true);
        triggerConfetti();
      }
    };

    checkDate();
    
    // Optionally update every minute to animate progress
    const intervalId = setInterval(checkDate, 60000);
    return () => clearInterval(intervalId);
  }, [isFullColor]);

  const triggerConfetti = () => {
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black animated-gradient">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-purple-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-pink-600/20 blur-3xl pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center px-4">
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white/70 text-base md:text-xl tracking-[0.3em] uppercase mb-4"
        >
          Welcome to
        </motion.p>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="w-full text-center"
        >
          <h1 
            className="liquid-text text-8xl md:text-[10rem] lg:text-[12rem] font-black leading-none uppercase tracking-tighter"
            style={{ 
              "--fill-level": `${fillPercentage}%`,
            } as React.CSSProperties}
            data-text="ANANTHA"
          >
            ANANTHA
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 text-sm md:text-2xl font-serif italic text-white/50 tracking-wide"
        >
          "A canvas of memories, painted with time."
        </motion.p>
        
        {/* Fill progress indicator for visual feedback */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-12 flex flex-col items-center pointer-events-none"
        >
          
          
        </motion.div>
      </div>
    </section>
  );
}
