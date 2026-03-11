"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Phone, GraduationCap } from "lucide-react";

export default function CoordinatorsPage() {
  const [coordinators, setCoordinators] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/coordinators')
      .then(res => res.json())
      .then(resData => {
        if (resData.success) {
          setCoordinators(resData.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed fetching coordinators", err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-6 glow"
          >
            <Users size={32} className="text-white" />
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-5xl font-heading font-black gradient-text mb-4"
          >
            Event Coordinators
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 max-w-2xl mx-auto"
          >
            Meet the team working tirelessly to orchestrate Farewell 2026. Reach out if you have any questions or queries.
          </motion.p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full"
            />
          </div>
        ) : coordinators.length === 0 ? (
          <div className="text-center py-20 text-white/30 italic">
            No coordinators have been added yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coordinators.map((c, i) => (
              <motion.div
                key={c._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass border border-white/10 rounded-3xl p-6 relative group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex flex-col items-center text-center">
                  {c.photoUrl ? (
                    <img 
                      src={c.photoUrl} 
                      alt={c.name}
                      className="w-24 h-24 rounded-full object-cover border-2 border-purple-500/30 mb-4 bg-black/20"
                      onError={(e) => {
                         (e.target as any).src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80"; // fallback
                      }}
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full border-2 border-purple-500/30 mb-4 flex items-center justify-center bg-white/5">
                      <GraduationCap className="text-white/30" size={32} />
                    </div>
                  )}
                  
                  <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {c.name}
                  </h3>
                  <p className="text-sm font-medium text-pink-400 mb-3">{c.category.toUpperCase()}</p>
                  
                  <div className="w-full h-px bg-white/10 mb-3" />
                  
                  <div className="space-y-2 text-sm text-left w-full">
                    <p className="text-white/70 line-clamp-3 mb-2">{c.description}</p>
                    <div className="flex items-center gap-2 text-white/50 mt-2">
                       <span className="bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded text-xs font-mono">{c.idNumber}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50">
                       <Phone size={14} className="text-green-400" />
                       {c.phone}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
