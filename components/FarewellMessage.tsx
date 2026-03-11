"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function FarewellMessage() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass border border-purple-500/30 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-purple-600/10 blur-3xl" />

          <Quote
            size={48}
            className="text-purple-400/30 mx-auto mb-6"
            fill="currentColor"
          />

          <blockquote className="text-xl md:text-2xl font-heading font-medium text-white/90 leading-relaxed mb-8">
            "As you leave these halls to explore the world beyond, carry with you the knowledge 
            you've earned, the friendships you've cherished, and the values that will light your path. 
            You have made us proud. Now, go make your mark on the world."
          </blockquote>

          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold">
              R
            </div>
            <div className="text-left">
              <p className="font-heading font-semibold text-white">Dr.Challa Ratna Kumari</p>
              <p className="text-sm text-white/50">HOD CSE, RGUKT-RK VALLEY</p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
