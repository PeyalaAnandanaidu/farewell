"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard, Plus, Images, Bell, Shield, Trophy,
  LogOut, ChevronRight, Trash2, Check, X, Upload, Eye
} from "lucide-react";
import { useFarewellStore } from "@/store/useStore";

const sidebarItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "events", label: "Add Event", icon: Plus },
  { id: "photos", label: "Upload Photo", icon: Images },
  { id: "announcements", label: "Announcements", icon: Bell },
  { id: "memories", label: "Memory Wall", icon: Shield },
  { id: "voting", label: "Voting Results", icon: Trophy },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activePanel, setActivePanel] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { events, announcements, memories, votes, addEvent, addAnnouncement } = useFarewellStore();

  const [eventForm, setEventForm] = useState({ title: "", description: "", date: "", time: "", venue: "", category: "ceremony" as const, icon: "🎭", color: "from-purple-500 to-violet-600" });
  const [announcementForm, setAnnouncementForm] = useState({ title: "", message: "", priority: "medium" as const });
  const [successMsg, setSuccessMsg] = useState("");

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    addEvent(eventForm);
    setEventForm({ title: "", description: "", date: "", time: "", venue: "", category: "ceremony", icon: "🎭", color: "from-purple-500 to-violet-600" });
    showSuccess("Event added successfully!");
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    addAnnouncement(announcementForm);
    setAnnouncementForm({ title: "", message: "", priority: "medium" });
    showSuccess("Announcement posted!");
  };

  const totalVotes = votes.reduce(
    (sum, cat) => sum + cat.candidates.reduce((s, c) => s + c.votes, 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        className="hidden md:flex flex-col w-64 glass border-r border-white/10 sticky top-0 h-screen pt-6 pb-6 px-4"
      >
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Shield size={18} className="text-white" />
          </div>
          <div>
            <p className="font-heading font-bold text-sm text-white">Admin Panel</p>
            <p className="text-xs text-white/40">Farewell 2026</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePanel === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ x: 4 }}
                onClick={() => setActivePanel(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600/30 to-pink-600/30 text-white border border-purple-500/30"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon size={17} />
                {item.label}
                {isActive && <ChevronRight size={14} className="ml-auto text-purple-400" />}
              </motion.button>
            );
          })}
        </nav>

        <button
          onClick={() => router.push("/admin")}
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors mt-4"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto pt-20 md:pt-6 px-4 md:px-8 pb-12">
        {/* Mobile tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 md:hidden">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActivePanel(item.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium shrink-0 transition-colors ${
                  activePanel === item.id
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                    : "glass border border-white/10 text-white/60"
                }`}
              >
                <Icon size={14} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Success toast */}
        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-24 right-4 z-50 glass border border-emerald-500/40 rounded-xl px-4 py-3 flex items-center gap-2 text-sm text-emerald-400"
            >
              <Check size={16} />
              {successMsg}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          key={activePanel}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Overview Panel */}
          {activePanel === "overview" && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl md:text-3xl font-heading font-black gradient-text mb-1">Admin Dashboard</h1>
                <p className="text-white/40 text-sm">Manage Farewell 2026 content and activities</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Total Events", value: events.length, icon: "🎭", color: "from-purple-500 to-violet-600" },
                  { label: "Announcements", value: announcements.length, icon: "📢", color: "from-pink-500 to-rose-600" },
                  { label: "Memories", value: memories.length, icon: "💜", color: "from-cyan-500 to-blue-600" },
                  { label: "Total Votes", value: totalVotes, icon: "🗳️", color: "from-yellow-500 to-orange-600" },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -4 }}
                    className="glass border border-white/10 rounded-2xl p-5 text-center"
                  >
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className={`text-2xl font-heading font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/40 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass border border-white/10 rounded-2xl p-6">
                  <h3 className="font-heading font-bold mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {sidebarItems.slice(1).map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setActivePanel(item.id)}
                          className="flex flex-col items-center gap-2 p-4 glass border border-white/10 rounded-xl hover:border-purple-500/30 transition-colors text-sm text-white/60 hover:text-white"
                        >
                          <Icon size={20} className="text-purple-400" />
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="glass border border-white/10 rounded-2xl p-6">
                  <h3 className="font-heading font-bold mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {[
                      { action: "Event added", item: "DJ Night & Party", time: "2 hours ago" },
                      { action: "Announcement", item: "Dress Code Announced", time: "5 hours ago" },
                      { action: "Memory posted", item: "Arjun Sharma", time: "1 day ago" },
                      { action: "Vote cast", item: "Best Friend category", time: "2 days ago" },
                    ].map((act, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-purple-400 shrink-0" />
                        <span className="text-white/70">{act.action}:</span>
                        <span className="text-white truncate flex-1">{act.item}</span>
                        <span className="text-white/30 shrink-0 text-xs">{act.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Add Event Panel */}
          {activePanel === "events" && (
            <div className="max-w-2xl">
              <h2 className="text-2xl font-heading font-bold mb-6 gradient-text">Add New Event</h2>
              <form onSubmit={handleAddEvent} className="glass border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Event Title *</label>
                    <input
                      value={eventForm.title}
                      onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                      required
                      placeholder="Grand Opening Ceremony"
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Icon Emoji</label>
                    <input
                      value={eventForm.icon}
                      onChange={(e) => setEventForm({ ...eventForm, icon: e.target.value })}
                      placeholder="🎭"
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Description *</label>
                  <textarea
                    value={eventForm.description}
                    onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                    required
                    rows={3}
                    placeholder="Describe the event..."
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 resize-none"
                  />
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Date *</label>
                    <input
                      type="date"
                      value={eventForm.date}
                      onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                      required
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-purple-500/60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Time *</label>
                    <input
                      value={eventForm.time}
                      onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                      placeholder="5:00 PM"
                      required
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Category</label>
                    <select
                      value={eventForm.category}
                      onChange={(e) => setEventForm({ ...eventForm, category: e.target.value as "ceremony" })}
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-purple-500/60 bg-transparent"
                    >
                      <option value="ceremony" className="bg-gray-900">Ceremony</option>
                      <option value="cultural" className="bg-gray-900">Cultural</option>
                      <option value="sports" className="bg-gray-900">Sports</option>
                      <option value="social" className="bg-gray-900">Social</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Venue *</label>
                  <input
                    value={eventForm.venue}
                    onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
                    placeholder="Main Auditorium"
                    required
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60"
                  />
                </div>
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Plus size={16} />
                  Add Event
                </button>
              </form>

              <div className="mt-6">
                <h3 className="font-heading font-bold mb-3 text-white/70 text-sm uppercase tracking-wide">Existing Events ({events.length})</h3>
                <div className="space-y-2">
                  {events.map((ev) => (
                    <div key={ev.id} className="glass border border-white/10 rounded-xl px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{ev.icon}</span>
                        <div>
                          <p className="text-sm font-medium text-white">{ev.title}</p>
                          <p className="text-xs text-white/40">{ev.date} • {ev.venue}</p>
                        </div>
                      </div>
                      <span className="text-xs text-purple-400 glass px-2 py-1 rounded-lg">{ev.category}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Upload Photo Panel */}
          {activePanel === "photos" && (
            <div className="max-w-2xl">
              <h2 className="text-2xl font-heading font-bold mb-6 gradient-text">Upload Photo</h2>
              <div className="glass border border-white/10 rounded-2xl p-8 text-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-20 h-20 rounded-2xl glass border border-purple-500/30 flex items-center justify-center mx-auto mb-4 cursor-pointer"
                >
                  <Upload size={30} className="text-purple-400" />
                </motion.div>
                <p className="font-heading font-bold text-white mb-2">Drag & Drop Photos</p>
                <p className="text-white/40 text-sm mb-6">Supports JPG, PNG, WEBP. Max 10MB per file.</p>
                <button className="btn-primary flex items-center gap-2 mx-auto">
                  <Upload size={16} />
                  Choose Files
                </button>
                <p className="text-xs text-white/20 mt-4">UI Only — File upload functionality not connected</p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=200&q=80",
                  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=200&q=80",
                  "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=200&q=80",
                ].map((src, i) => (
                  <div key={i} className="relative group rounded-xl overflow-hidden aspect-square">
                    <img src={src} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button className="glass p-1.5 rounded-lg"><Eye size={14} /></button>
                      <button className="glass p-1.5 rounded-lg text-red-400"><Trash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Announcements Panel */}
          {activePanel === "announcements" && (
            <div className="max-w-2xl">
              <h2 className="text-2xl font-heading font-bold mb-6 gradient-text">Post Announcement</h2>
              <form onSubmit={handleAddAnnouncement} className="glass border border-white/10 rounded-2xl p-6 space-y-4 mb-6">
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Title *</label>
                  <input
                    value={announcementForm.title}
                    onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
                    required
                    placeholder="Important Notice..."
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Message *</label>
                  <textarea
                    value={announcementForm.message}
                    onChange={(e) => setAnnouncementForm({ ...announcementForm, message: e.target.value })}
                    required
                    rows={3}
                    placeholder="Announcement details..."
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Priority</label>
                  <select
                    value={announcementForm.priority}
                    onChange={(e) => setAnnouncementForm({ ...announcementForm, priority: e.target.value as "medium" })}
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-purple-500/60 bg-transparent"
                  >
                    <option value="high" className="bg-gray-900">High Priority</option>
                    <option value="medium" className="bg-gray-900">Medium Priority</option>
                    <option value="low" className="bg-gray-900">Low Priority</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Bell size={16} />
                  Post Announcement
                </button>
              </form>

              <div className="space-y-3">
                {announcements.map((ann, i) => (
                  <div key={ann.id} className="glass border border-white/10 rounded-xl px-4 py-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-white">{ann.title}</p>
                      <p className="text-xs text-white/40 mt-0.5">{ann.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        ann.priority === "high" ? "bg-red-500/20 text-red-400" :
                        ann.priority === "medium" ? "bg-yellow-500/20 text-yellow-400" :
                        "bg-blue-500/20 text-blue-400"
                      }`}>
                        {ann.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Memory Moderation Panel */}
          {activePanel === "memories" && (
            <div className="max-w-3xl">
              <h2 className="text-2xl font-heading font-bold mb-2 gradient-text">Moderate Memory Wall</h2>
              <p className="text-white/40 text-sm mb-6">Review and manage student messages</p>
              <div className="space-y-3">
                {memories.map((mem, i) => (
                  <motion.div
                    key={mem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass border border-white/10 rounded-xl p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm text-white">{mem.name}</span>
                          <span className="text-xs text-white/40">•</span>
                          <span className="text-xs text-white/40">{mem.branch}</span>
                          <span className="text-xs text-white/40">•</span>
                          <span className="text-xs text-white/40">{mem.rollNo}</span>
                        </div>
                        <p className="text-sm text-white/60 line-clamp-2">{mem.message}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-white/30">{mem.date}</span>
                          <span className="text-xs text-pink-400">♥ {mem.likes}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button className="glass p-1.5 rounded-lg text-emerald-400 hover:bg-emerald-500/10 transition-colors">
                          <Check size={14} />
                        </button>
                        <button className="glass p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors">
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Voting Results Panel */}
          {activePanel === "voting" && (
            <div className="max-w-3xl">
              <h2 className="text-2xl font-heading font-bold mb-2 gradient-text">Voting Results</h2>
              <p className="text-white/40 text-sm mb-6">Live results from student community voting</p>
              <div className="space-y-6">
                {votes.map((category) => {
                  const total = category.candidates.reduce((s, c) => s + c.votes, 0);
                  const winner = [...category.candidates].sort((a, b) => b.votes - a.votes)[0];
                  return (
                    <div key={category.id} className="glass border border-white/10 rounded-2xl p-6">
                      <div className="flex items-center gap-2 mb-5">
                        <span className="text-2xl">{category.emoji}</span>
                        <h3 className="font-heading font-bold text-white">{category.title}</h3>
                        <span className="ml-auto text-sm text-white/40">{total} total votes</span>
                      </div>
                      <div className="space-y-3">
                        {[...category.candidates].sort((a, b) => b.votes - a.votes).map((candidate) => {
                          const pct = total > 0 ? Math.round((candidate.votes / total) * 100) : 0;
                          const isWinner = candidate.id === winner.id;
                          return (
                            <div key={candidate.id} className={`rounded-xl p-3 ${isWinner ? "bg-yellow-500/10 border border-yellow-500/30" : "bg-white/5"}`}>
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  {isWinner && <Trophy size={14} className="text-yellow-400" />}
                                  <span className="text-sm font-medium text-white">{candidate.name}</span>
                                  <span className="text-xs text-white/40">{candidate.branch}</span>
                                </div>
                                <span className="text-sm font-bold gradient-text">{pct}%</span>
                              </div>
                              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 1, ease: "easeOut" }}
                                  className={`h-full rounded-full ${isWinner ? "bg-gradient-to-r from-yellow-500 to-orange-500" : "bg-gradient-to-r from-purple-500 to-pink-500"}`}
                                />
                              </div>
                              <p className="text-xs text-white/30 mt-1">{candidate.votes} votes</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
