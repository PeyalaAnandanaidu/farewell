"use client";

import { motion } from "framer-motion";
import { Bell, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface Announcement {
  id: string;
  title: string;
  message: string;
  date: string;
  priority: "high" | "medium" | "low";
}

const priorityConfig = {
  high: { color: "border-red-500/40 bg-red-500/5", icon: AlertCircle, iconColor: "text-red-400", badge: "bg-red-500/20 text-red-400" },
  medium: { color: "border-yellow-500/40 bg-yellow-500/5", icon: Bell, iconColor: "text-yellow-400", badge: "bg-yellow-500/20 text-yellow-400" },
  low: { color: "border-blue-500/40 bg-blue-500/5", icon: Info, iconColor: "text-blue-400", badge: "bg-blue-500/20 text-blue-400" },
};

export default function AnnouncementCard({ announcement, index = 0 }: { announcement: Announcement; index?: number }) {
  const config = priorityConfig[announcement.priority];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={cn("glass border rounded-xl p-4 hover:shadow-lg transition-shadow duration-300", config.color)}
    >
      <div className="flex items-start gap-3">
        <div className={cn("mt-0.5 shrink-0", config.iconColor)}>
          <Icon size={18} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <h4 className="font-semibold text-white text-sm">{announcement.title}</h4>
            <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", config.badge)}>
              {announcement.priority}
            </span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">{announcement.message}</p>
          <p className="text-xs text-white/30 mt-2">{announcement.date}</p>
        </div>
      </div>
    </motion.div>
  );
}
