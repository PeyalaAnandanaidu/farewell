"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const FAREWELL_DATE = new Date("2026-03-25T09:00:00+05:30");

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const diff = Math.max(0, Math.floor((FAREWELL_DATE.getTime() - now.getTime()) / 1000));
      setTimeLeft({
        days: Math.floor(diff / (3600 * 24)),
        hours: Math.floor((diff % (3600 * 24)) / 3600),
        minutes: Math.floor((diff % 3600) / 60),
        seconds: diff % 60,
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 text-purple-400 mb-4">
            <Clock size={18} />
            <span className="text-sm font-medium uppercase tracking-widest">Counting Down</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-3">
            The Grand <span className="gradient-text">Farewell</span>
          </h2>
          <p className="text-white/50 mb-12 text-lg">March 25, 2026 • Main Auditorium</p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {units.map((unit, i) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="glass border border-purple-500/30 rounded-2xl p-6 md:p-8 min-w-[100px] md:min-w-[120px] glow">
                <motion.span
                  key={unit.value}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="block text-5xl md:text-6xl font-heading font-black gradient-text tabular-nums"
                >
                  {pad(unit.value)}
                </motion.span>
              </div>
              <span className="text-xs md:text-sm text-white/50 mt-3 uppercase tracking-widest font-medium">
                {unit.label}
              </span>
            </motion.div>
          ))}

          {/* Separators */}
          <style>{`.countdown-sep { font-size: 3rem; font-weight: 900; color: rgba(139,92,246,0.6); }`}</style>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-12 glass border border-white/10 rounded-2xl p-6 max-w-lg mx-auto"
        >
          <p className="text-white/70 text-sm leading-relaxed">
            🎓 Join us for the most memorable evening of your college journey. 
            Every second brings us closer to a beautiful goodbye and an exciting new beginning.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
