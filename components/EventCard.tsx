"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Event } from "@/data/events";
import { cn } from "@/lib/utils";

export default function EventCard({ event, index = 0 }: { event: Event; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass border border-white/10 rounded-2xl p-5 hover:border-purple-500/30 transition-colors duration-300 cursor-default group"
    >
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div
          className="w-full sm:w-28 h-40 sm:h-28 rounded-xl shrink-0 overflow-hidden border border-white/10"
        >
          <img 
            src={event.imageUrl || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80"}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0 w-full">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full text-white bg-white/10 opacity-90"
            >
              {event.category}
            </span>
          </div>
          <h3 className="font-heading font-bold text-white text-base leading-tight">{event.title}</h3>
          <p className="text-white/50 text-sm mt-1 line-clamp-2 leading-relaxed">{event.description}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
            <div className="flex items-center gap-1.5 text-xs text-white/40">
              <Calendar size={11} />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-white/40">
              <Clock size={11} />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-white/40">
              <MapPin size={11} />
              <span>{event.venue}</span>
            </div>
          </div>
          
          {event.coordinators && event.coordinators.length > 0 && (
            <div className="mt-4 pt-3 border-t border-white/5">
              <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-2">Event Coordinators</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {event.coordinators.map((c, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <span className="text-white/80 font-medium">{c.name}</span>
                    <span className="text-white/30">•</span>
                    <span className="text-purple-400 font-mono tracking-wide">{c.phone}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
