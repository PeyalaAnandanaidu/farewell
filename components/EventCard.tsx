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
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0 bg-gradient-to-br",
            event.color,
            "shadow-lg"
          )}
        >
          {event.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={cn(
                "text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full text-white bg-gradient-to-r opacity-90",
                event.color
              )}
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
        </div>
      </div>
    </motion.div>
  );
}
