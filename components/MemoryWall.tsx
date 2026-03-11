"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Plus, Send } from "lucide-react";
import { useFarewellStore } from "@/store/useStore";
import { memories as initialMemories } from "@/data/memories";

export default function MemoryWall() {
  const { memories, addMemory, likeMemory } = useFarewellStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", branch: "", rollNo: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    addMemory({
      name: form.name,
      branch: form.branch,
      rollNo: form.rollNo,
      message: form.message,
      avatar: form.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2),
    });
    setForm({ name: "", branch: "", rollNo: "", message: "" });
    setShowForm(false);
  };

  const avatarColors = [
    "from-purple-500 to-pink-500",
    "from-cyan-500 to-blue-500",
    "from-emerald-500 to-teal-500",
    "from-orange-500 to-red-500",
    "from-yellow-500 to-orange-500",
    "from-indigo-500 to-purple-500",
  ];

  return (
    <section id="memories" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-pink-400 uppercase tracking-widest">Memory Wall</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-2">
            Student <span className="gradient-text">Messages</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-lg mx-auto">
            Leave your farewell message for your batchmates to cherish forever.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowForm(!showForm)}
            className="mt-6 btn-primary flex items-center gap-2 mx-auto"
          >
            <Plus size={18} />
            Add Your Message
          </motion.button>
        </motion.div>

        {/* Add Memory Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-10"
            >
              <form
                onSubmit={handleSubmit}
                className="glass border border-purple-500/30 rounded-2xl p-6 max-w-2xl mx-auto"
              >
                <h3 className="font-heading font-bold text-lg mb-4">Share Your Memory</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your Name *"
                    required
                    className="glass border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 transition-colors w-full"
                  />
                  <input
                    value={form.branch}
                    onChange={(e) => setForm({ ...form, branch: e.target.value })}
                    placeholder="Branch / Department"
                    className="glass border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 transition-colors w-full"
                  />
                </div>
                <input
                  value={form.rollNo}
                  onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
                  placeholder="Roll Number"
                  className="glass border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 transition-colors w-full mb-4"
                />
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your farewell message... *"
                  required
                  rows={4}
                  className="glass border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 transition-colors w-full resize-none mb-4"
                />
                <div className="flex gap-3">
                  <button type="submit" className="btn-primary flex items-center gap-2 flex-1 justify-center">
                    <Send size={16} />
                    Post Message
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="btn-outline flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Memory Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memories.map((memory, i) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass border border-white/10 rounded-2xl p-5 hover:border-purple-500/30 transition-colors duration-300 flex flex-col"
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                >
                  {memory.avatar}
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-white text-sm">{memory.name}</h4>
                  <p className="text-xs text-white/50">{memory.branch} • {memory.rollNo}</p>
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed flex-1 line-clamp-4">
                &ldquo;{memory.message}&rdquo;
              </p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                <span className="text-xs text-white/30">{memory.date}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => likeMemory(memory.id)}
                  className="flex items-center gap-1.5 text-xs text-white/50 hover:text-pink-400 transition-colors"
                >
                  <Heart size={14} fill={memory.likes > 5 ? "currentColor" : "none"} />
                  <span>{memory.likes}</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
