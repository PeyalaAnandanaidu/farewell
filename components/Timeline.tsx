"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { events } from "@/data/events";

export default function Timeline() {
  return (
    <section id="events" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-pink-400 uppercase tracking-widest">Schedule</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-2">
            Event <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-lg mx-auto">
            Six days of unforgettable experiences, from welcome ceremonies to the grand farewell.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line opacity-30" />

          {events.map((event, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={cn(
                  "relative flex items-start mb-12",
                  "md:items-center",
                  isLeft ? "md:justify-start" : "md:justify-end",
                  "pl-20 md:pl-0"
                )}
              >
                {/* Dot */}
                <div
                  className={cn(
                    "absolute left-6 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-purple-500 z-10 flex items-center justify-center glass",
                    "top-6 md:top-auto"
                  )}
                >
                  <div className="w-2 h-2 rounded-full bg-purple-400" />
                </div>

                {/* Card */}
                <div className={cn("md:w-5/12", isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8")}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="glass border border-white/10 rounded-2xl p-5 hover:border-purple-500/40 transition-colors duration-300"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 bg-gradient-to-br",
                          event.color,
                          "bg-opacity-20"
                        )}
                      >
                        {event.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span
                          className={cn(
                            "text-xs font-medium uppercase tracking-wider px-2 py-0.5 rounded-full bg-gradient-to-r text-white",
                            event.color
                          )}
                        >
                          {event.category}
                        </span>
                        <h3 className="font-heading font-bold text-white mt-1 text-lg leading-tight">
                          {event.title}
                        </h3>
                        <p className="text-white/50 text-sm mt-1 leading-relaxed">
                          {event.description}
                        </p>
                        <div className="flex flex-wrap gap-3 mt-3">
                          <div className="flex items-center gap-1.5 text-xs text-white/40">
                            <Calendar size={12} />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-white/40">
                            <Clock size={12} />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-white/40">
                            <MapPin size={12} />
                            <span>{event.venue}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
