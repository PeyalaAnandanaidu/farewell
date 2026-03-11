"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

export default function Achievements() {
  const [achievements, setAchievements] = useState<any[]>([]);

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const res = await fetch('/api/achievements');
        const data = await res.json();
        if (data.success) {
          setAchievements(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch achievements:", error);
      }
    };
    fetchAchievements();
  }, []);

  if (achievements.length === 0) return null;

  return (
    <section id="achievements" className="py-24 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] -translate-y-1/2" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-pink-400 uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
            <Trophy size={16} /> Hall of Fame
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Student <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-2xl mx-auto leading-relaxed">
            Celebrating the outstanding accomplishments, awards, and milestones reached by the brilliant minds of the Class of 2026.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass border border-white/10 rounded-2xl overflow-hidden group hover:border-purple-500/30 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent z-10" />
                <img 
                  src={ach.imageUrl} 
                  alt={ach.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 shadow-xl">
                  <Trophy size={12} className="text-yellow-400" />
                  <span className="text-xs font-semibold text-white tracking-wide">Achiever</span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1 relative z-20 -mt-6">
                <div className="mb-4">
                  <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {ach.title}
                  </h3>
                  <p className="text-sm font-medium text-pink-400">By {ach.studentName}</p>
                </div>
                
                <p className="text-white/60 text-sm leading-relaxed flex-1">
                  {ach.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
