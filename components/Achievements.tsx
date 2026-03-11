"use client";

import { motion } from "framer-motion";
import { achievements } from "@/data/memories";
import { Award } from "lucide-react";

export default function Achievements() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-yellow-400 uppercase tracking-widest">Recognition</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-2">
            Student <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-lg mx-auto">
            Celebrating the outstanding accomplishments of our batch.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass border border-white/10 rounded-2xl p-6 hover:border-yellow-500/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl glass border border-white/10 flex items-center justify-center text-3xl group-hover:border-yellow-500/30 transition-colors">
                  {ach.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Award size={14} className="text-yellow-400" />
                    <span className="text-xs font-medium text-yellow-400 uppercase tracking-wide">{ach.award}</span>
                  </div>
                  <h3 className="font-heading font-bold text-white">{ach.name}</h3>
                  <span className="text-xs text-purple-400">{ach.branch}</span>
                </div>
              </div>
              <p className="text-white/50 text-sm mt-4 leading-relaxed">{ach.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
