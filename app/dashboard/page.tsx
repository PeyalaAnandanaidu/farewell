"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, Bell, Images, Heart, Calendar, 
  BookOpen, Trophy, ChevronRight
} from "lucide-react";
import Countdown from "@/components/Countdown";
import MemoryWall from "@/components/MemoryWall";
import GalleryPreview from "@/components/GalleryPreview";
import VotingCard from "@/components/VotingCard";
import AnnouncementCard from "@/components/AnnouncementCard";
import EventCard from "@/components/EventCard";
import Footer from "@/components/Footer";
import { useFarewellStore } from "@/store/useStore";

const tabs = [
  { id: "home", label: "Overview", icon: LayoutDashboard },
  { id: "events", label: "Schedule", icon: Calendar },
  { id: "gallery", label: "Gallery", icon: Images },
  { id: "memories", label: "Memories", icon: BookOpen },
  { id: "voting", label: "Voting", icon: Trophy },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("home");
  const { announcements, votes, events } = useFarewellStore();

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24">
      {/* Dashboard Header */}
      <div className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-black gradient-text">
                Student Dashboard
              </h1>
              <p className="text-white/50 mt-1">Farewell 2026 — Welcome, Batchmate! 🎓</p>
            </div>
            <div className="glass border border-white/10 rounded-xl px-4 py-2 text-sm text-white/60">
              March 2026 • NIT Warangal
            </div>
          </motion.div>

          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 shrink-0 ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-900/40"
                      : "glass border border-white/10 text-white/60 hover:text-white hover:border-white/20"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </motion.button>
              );
            })}
          </motion.div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "home" && (
              <div className="space-y-8">
                {/* Quick stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Days Left", value: "14", emoji: "⏰", color: "from-purple-500 to-violet-600" },
                    { label: "Events", value: "6", emoji: "🎭", color: "from-pink-500 to-rose-600" },
                    { label: "Memories", value: "480+", emoji: "💜", color: "from-cyan-500 to-blue-600" },
                    { label: "Photos", value: "200+", emoji: "📸", color: "from-emerald-500 to-teal-600" },
                  ].map((stat) => (
                    <motion.div
                      key={stat.label}
                      whileHover={{ y: -4 }}
                      className="glass border border-white/10 rounded-2xl p-5 text-center"
                    >
                      <div className="text-3xl mb-2">{stat.emoji}</div>
                      <div className={`text-2xl font-heading font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                        {stat.value}
                      </div>
                      <div className="text-xs text-white/40 mt-1">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Countdown */}
                <Countdown />

                {/* Announcements */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-heading font-bold text-xl flex items-center gap-2">
                      <Bell size={18} className="text-yellow-400" />
                      Announcements
                    </h2>
                    <span className="text-xs text-white/30">{announcements.length} updates</span>
                  </div>
                  <div className="space-y-3">
                    {announcements.map((ann, i) => (
                      <AnnouncementCard key={ann.id} announcement={ann} index={i} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "events" && (
              <div>
                <h2 className="font-heading font-bold text-2xl mb-6 flex items-center gap-2">
                  <Calendar size={20} className="text-purple-400" />
                  Farewell Schedule
                </h2>
                <div className="grid gap-4">
                  {events.map((event, i) => (
                    <EventCard key={event.id} event={event} index={i} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === "gallery" && <GalleryPreview />}

            {activeTab === "memories" && <MemoryWall />}

            {activeTab === "voting" && (
              <div>
                <h2 className="font-heading font-bold text-2xl mb-2 flex items-center gap-2">
                  <Trophy size={20} className="text-yellow-400" />
                  Farewell Voting
                </h2>
                <p className="text-white/50 text-sm mb-8">Cast your votes for the Class of 2026 awards. You can only vote once per category.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {votes.map((category) => (
                    <VotingCard key={category.id} category={category} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
