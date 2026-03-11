"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard, Plus, Images, Bell, Shield, Trophy,
  LogOut, ChevronRight, Trash2, Check, X, Upload, Eye, Coins, Users
} from "lucide-react";
import PaymentsDashboard from "@/components/PaymentsDashboard";

const sidebarItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "events", label: "Add Event", icon: Plus },
  { id: "announcements", label: "Announcements", icon: Bell },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "coordinators", label: "Coordinators", icon: Users },
  { id: "photos", label: "Gallery", icon: Images },
  { id: "payments", label: "Payments", icon: Coins },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activePanel, setActivePanel] = useState("overview");
  
  // Data states
  const [events, setEvents] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [coordinators, setCoordinators] = useState<any[]>([]);
  const [photos, setPhotos] = useState<any[]>([]);
  
  // Form states
  const [eventForm, setEventForm] = useState({ title: "", description: "", date: "", time: "", venue: "", category: "ceremony", imageUrl: "", coordinators: [{ name: "", phone: "" }] });
  const [announcementForm, setAnnouncementForm] = useState({ title: "", message: "", priority: "medium" });
  const [achievementForm, setAchievementForm] = useState({ title: "", description: "", studentName: "", imageUrl: "" });
  const [coordinatorForm, setCoordinatorForm] = useState({ name: "", idNumber: "", phone: "", description: "", category: "core", photoUrl: "" });
  const [photoForm, setPhotoForm] = useState({ imageUrl: "", description: "" });
  
  const [isUploading, setIsUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    if (!e.target.files || !e.target.files[0]) return;
    setIsUploading(true);
    try {
      const formData = new FormData();
      const file = e.target.files[0];
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        callback(data.url);
        showSuccess("Image uploaded successfully!");
      } else {
        alert("Upload failed");
      }
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const fetchData = async () => {
    try {
      const [evRes, annRes, coordRes, photoRes, achRes] = await Promise.all([
        fetch('/api/events').then(r => r.json()),
        fetch('/api/announcements').then(r => r.json()),
        fetch('/api/coordinators').then(r => r.json()),
        fetch('/api/photos').then(r => r.json()),
        fetch('/api/achievements').then(r => r.json()),
      ]);
      if (evRes.success) setEvents(evRes.data);
      if (annRes.success) setAnnouncements(annRes.data);
      if (coordRes.success) setCoordinators(coordRes.data);
      if (photoRes.success) setPhotos(photoRes.data);
      if (achRes.success) setAchievements(achRes.data);
    } catch(err) {
      console.error("Failed fetching data", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventForm)
      });
      if (res.ok) {
        setEventForm({ title: "", description: "", date: "", time: "", venue: "", category: "ceremony", imageUrl: "", coordinators: [{ name: "", phone: "" }] });
        showSuccess("Event added successfully!");
        fetchData();
      }
    } catch(error) {
      console.error(error);
    }
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/announcements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(announcementForm)
      });
      if (res.ok) {
        setAnnouncementForm({ title: "", message: "", priority: "medium" });
        showSuccess("Announcement posted!");
        fetchData();
      }
    } catch(error) {
      console.error(error);
    }
  };

  const handleAddCoordinator = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/coordinators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(coordinatorForm)
      });
      if (res.ok) {
        setCoordinatorForm({ name: "", idNumber: "", phone: "", description: "", category: "core", photoUrl: "" });
        showSuccess("Coordinator added!");
        fetchData();
      }
    } catch(error) {
      console.error(error);
    }
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoForm.imageUrl) return alert("Please upload an image first.");
    try {
      const res = await fetch('/api/photos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(photoForm)
      });
      if (res.ok) {
        setPhotoForm({ imageUrl: "", description: "" });
        showSuccess("Photo added to gallery!");
        fetchData();
      }
    } catch(error) {
      console.error(error);
    }
  };

  const handleAddAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!achievementForm.imageUrl) return alert("Please upload an image first.");
    try {
      const res = await fetch('/api/achievements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(achievementForm)
      });
      if (res.ok) {
        setAchievementForm({ title: "", description: "", studentName: "", imageUrl: "" });
        showSuccess("Achievement added!");
        fetchData();
      }
    } catch(error) {
      console.error(error);
    }
  };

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
                  { label: "Coordinators", value: coordinators.length, icon: "🎓", color: "from-cyan-500 to-blue-600" },
                  { label: "Payments", value: "Live", icon: "💰", color: "from-emerald-500 to-teal-600" },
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
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Event Image *</label>
                    {eventForm.imageUrl ? (
                      <div className="relative w-full h-12 rounded-xl overflow-hidden border border-white/10 group">
                        <img src={eventForm.imageUrl} className="w-full h-full object-cover" alt="preview" />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <button type="button" onClick={() => setEventForm({...eventForm, imageUrl: ""})} className="text-xs text-red-400 font-medium">Clear</button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full glass border border-dashed border-white/20 rounded-xl px-4 py-2 text-center hover:border-purple-500/60 transition-colors h-12 flex items-center justify-center overflow-hidden">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, (url) => setEventForm({...eventForm, imageUrl: url}))}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <span className="text-white/50 text-sm">{isUploading ? 'Uploading...' : 'Upload Image'}</span>
                      </div>
                    )}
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
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 resize-none bg-black/20"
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
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-purple-500/60 bg-black/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Time *</label>
                    <input
                      value={eventForm.time}
                      onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                      placeholder="5:00 PM"
                      required
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Category</label>
                    <select
                      value={eventForm.category}
                      onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-purple-500/60 bg-black/20"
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
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs text-white/50">Event Coordinators</label>
                    <button 
                      type="button" 
                      onClick={() => setEventForm({ ...eventForm, coordinators: [...eventForm.coordinators, { name: "", phone: "" }] })}
                      className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1"
                    >
                      <Plus size={12} /> Add Coordinator
                    </button>
                  </div>
                  <div className="space-y-3">
                    {eventForm.coordinators.map((coord, idx) => (
                      <div key={idx} className="flex gap-3">
                        <input
                          value={coord.name}
                          onChange={(e) => {
                            const newCoords = [...eventForm.coordinators];
                            newCoords[idx].name = e.target.value;
                            setEventForm({ ...eventForm, coordinators: newCoords });
                          }}
                          placeholder="Name"
                          required
                          className="flex-1 glass border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                        />
                        <input
                          value={coord.phone}
                          onChange={(e) => {
                            const newCoords = [...eventForm.coordinators];
                            newCoords[idx].phone = e.target.value;
                            setEventForm({ ...eventForm, coordinators: newCoords });
                          }}
                          placeholder="Phone Number"
                          required
                          className="flex-1 glass border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                        />
                        {eventForm.coordinators.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const newCoords = eventForm.coordinators.filter((_, i) => i !== idx);
                              setEventForm({ ...eventForm, coordinators: newCoords });
                            }}
                            className="p-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors shrink-0"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Plus size={16} />
                  Add Event
                </button>
              </form>
              
              <div className="mt-6">
                <h3 className="font-heading font-bold mb-3 text-white/70 text-sm uppercase tracking-wide">Added Events ({events.length})</h3>
                <div className="space-y-2">
                  {events.map((ev: any) => (
                    <div key={ev._id} className="glass border border-white/10 rounded-xl px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-white/10">
                           <img src={ev.imageUrl || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80"} alt="" className="w-full h-full object-cover" />
                        </div>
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

          {/* Coordinators Panel */}
          {activePanel === "coordinators" && (
            <div className="max-w-2xl">
              <h2 className="text-2xl font-heading font-bold mb-6 gradient-text">Add Coordinators</h2>
              <form onSubmit={handleAddCoordinator} className="glass border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Name *</label>
                    <input
                      value={coordinatorForm.name}
                      onChange={(e) => setCoordinatorForm({ ...coordinatorForm, name: e.target.value })}
                      required
                      placeholder="Student Name"
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">ID Number *</label>
                    <input
                      value={coordinatorForm.idNumber}
                      onChange={(e) => setCoordinatorForm({ ...coordinatorForm, idNumber: e.target.value })}
                      required
                      placeholder="e.g. Rxxx"
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Phone Number *</label>
                    <input
                      value={coordinatorForm.phone}
                      onChange={(e) => setCoordinatorForm({ ...coordinatorForm, phone: e.target.value })}
                      required
                      placeholder="+91..."
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Category</label>
                    <select
                      value={coordinatorForm.category}
                      onChange={(e) => setCoordinatorForm({ ...coordinatorForm, category: e.target.value })}
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-purple-500/60 bg-black/20"
                    >
                      <option value="core" className="bg-gray-900">Core Member</option>
                      <option value="volunteer" className="bg-gray-900">Volunteer</option>
                      <option value="finance" className="bg-gray-900">Finance Team</option>
                      <option value="events" className="bg-gray-900">Events Team</option>
                    </select>
                  </div>
                </div>

                <div>
                   <label className="block text-xs text-white/50 mb-1.5">Coordinator Photo *</label>
                   {coordinatorForm.photoUrl ? (
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 group mb-2">
                        <img src={coordinatorForm.photoUrl} className="w-full h-full object-cover" alt="preview" />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <button type="button" onClick={() => setCoordinatorForm({...coordinatorForm, photoUrl: ""})} className="p-1.5 bg-red-500 rounded-full text-white"><X size={12}/></button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full glass border border-dashed border-white/20 rounded-xl px-4 py-3 text-center hover:border-purple-500/60 transition-colors flex items-center justify-center gap-2 overflow-hidden cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, (url) => setCoordinatorForm({...coordinatorForm, photoUrl: url}))}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <Upload size={16} className="text-white/50" />
                        <span className="text-white/50 text-sm">{isUploading ? 'Uploading...' : 'Upload Photo'}</span>
                      </div>
                    )}
                </div>

                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Short Description *</label>
                  <textarea
                    value={coordinatorForm.description}
                    onChange={(e) => setCoordinatorForm({ ...coordinatorForm, description: e.target.value })}
                    required
                    rows={2}
                    placeholder="Role description..."
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 resize-none bg-black/20"
                  />
                </div>
                
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Upload size={16} />
                  Upload Coordinator
                </button>
              </form>

              <div className="mt-6">
                <h3 className="font-heading font-bold mb-3 text-white/70 text-sm uppercase tracking-wide">Existing Coordinators ({coordinators.length})</h3>
                <div className="space-y-2">
                  {coordinators.map((c: any) => (
                    <div key={c._id} className="glass border border-white/10 rounded-xl px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={c.photoUrl} alt="" className="w-10 h-10 rounded-full object-cover border border-white/20"/>
                        <div>
                          <p className="text-sm font-medium text-white">{c.name} ({c.idNumber})</p>
                          <p className="text-xs text-white/40">{c.category} • {c.phone}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Gallery Photos Panel */}
          {activePanel === "photos" && (
            <div className="max-w-4xl">
              <h2 className="text-2xl font-heading font-bold mb-6 gradient-text">Gallery Uploads</h2>
              
              <form onSubmit={handleAddPhoto} className="glass border border-white/10 rounded-2xl p-6 space-y-4 mb-8">
                <div>
                   <label className="block text-xs text-white/50 mb-1.5">Upload Photo *</label>
                   {photoForm.imageUrl ? (
                     <div className="relative w-48 h-48 rounded-xl overflow-hidden border border-white/10 mb-2">
                       <img src={photoForm.imageUrl} alt="preview" className="w-full h-full object-cover" />
                       <button type="button" onClick={() => setPhotoForm({...photoForm, imageUrl: ""})} className="absolute top-2 right-2 bg-red-500 p-1.5 rounded-full text-white"><X size={14}/></button>
                     </div>
                   ) : (
                     <div className="relative w-full glass border-2 border-dashed border-white/20 rounded-xl px-4 py-8 text-center hover:border-purple-500/60 transition-colors cursor-pointer">
                       <input
                         type="file"
                         accept="image/*"
                         onChange={(e) => handleFileUpload(e, (url) => setPhotoForm({ ...photoForm, imageUrl: url }))}
                         className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                       />
                       <Upload size={32} className="mx-auto text-white/40 mb-3" />
                       <p className="text-sm text-white/70">{isUploading ? "Uploading..." : "Click or drag to upload image"}</p>
                     </div>
                   )}
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Description (Optional)</label>
                  <input
                    value={photoForm.description}
                    onChange={(e) => setPhotoForm({ ...photoForm, description: e.target.value })}
                    placeholder="Describe the photo..."
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                  />
                </div>
                <button type="submit" disabled={!photoForm.imageUrl || isUploading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
                  <Images size={16} />
                  Post Photo
                </button>
              </form>

              <h3 className="font-heading font-bold mb-4 text-white/70 text-sm uppercase tracking-wide">Gallery Feed ({photos.length})</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {photos.map((photo: any) => (
                  <div key={photo._id} className="relative group rounded-xl overflow-hidden border border-white/10 aspect-square">
                    <img src={photo.imageUrl} alt={photo.description} className="w-full h-full object-cover" />
                    {photo.description && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-8">
                        <p className="text-xs text-white truncate">{photo.description}</p>
                      </div>
                    )}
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
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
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
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 resize-none bg-black/20"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Priority</label>
                  <select
                    value={announcementForm.priority}
                    onChange={(e) => setAnnouncementForm({ ...announcementForm, priority: e.target.value })}
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-purple-500/60 bg-black/20 bg-transparent"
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
                {announcements.map((ann: any) => (
                  <div key={ann._id} className="glass border border-white/10 rounded-xl px-4 py-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-white">{ann.title}</p>
                      <p className="text-xs text-white/40 mt-0.5">{ann.message}</p>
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

          {/* Achievements Panel */}
          {activePanel === "achievements" && (
            <div className="max-w-3xl">
              <h2 className="text-2xl font-heading font-bold mb-6 gradient-text">Add Achievement</h2>
              <form onSubmit={handleAddAchievement} className="glass border border-white/10 rounded-2xl p-6 space-y-4 mb-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Achievement Title *</label>
                    <input
                      value={achievementForm.title}
                      onChange={(e) => setAchievementForm({ ...achievementForm, title: e.target.value })}
                      required
                      placeholder="e.g. 1st Prize in Hackathon"
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Student Name *</label>
                    <input
                      value={achievementForm.studentName}
                      onChange={(e) => setAchievementForm({ ...achievementForm, studentName: e.target.value })}
                      required
                      placeholder="Name of the achiever"
                      className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 bg-black/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Upload Image *</label>
                   {achievementForm.imageUrl ? (
                      <div className="relative w-full h-24 rounded-xl overflow-hidden border border-white/10 group mb-2">
                        <img src={achievementForm.imageUrl} className="w-full h-full object-cover" alt="preview" />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <button type="button" onClick={() => setAchievementForm({...achievementForm, imageUrl: ""})} className="p-1.5 bg-red-500 rounded-full text-white"><X size={12}/></button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full glass border border-dashed border-white/20 rounded-xl px-4 py-4 text-center hover:border-purple-500/60 transition-colors flex items-center justify-center gap-2 overflow-hidden cursor-pointer h-24">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, (url) => setAchievementForm({...achievementForm, imageUrl: url}))}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <Upload size={16} className="text-white/50" />
                        <span className="text-white/50 text-sm">{isUploading ? 'Uploading...' : 'Upload Image'}</span>
                      </div>
                    )}
                </div>

                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Description *</label>
                  <textarea
                    value={achievementForm.description}
                    onChange={(e) => setAchievementForm({ ...achievementForm, description: e.target.value })}
                    required
                    rows={3}
                    placeholder="Short description of the achievement..."
                    className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-purple-500/60 resize-none bg-black/20"
                  />
                </div>
                
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Trophy size={16} />
                  Post Achievement
                </button>
              </form>

              <div className="space-y-4">
                <h3 className="font-heading font-bold mb-3 text-white/70 text-sm uppercase tracking-wide">Recent Achievements ({achievements.length})</h3>
                {achievements.map((ach: any) => (
                  <div key={ach._id} className="glass border border-white/10 rounded-xl p-4 flex gap-4">
                    <img src={ach.imageUrl} alt="" className="w-24 h-24 rounded-lg object-cover border border-white/10 shrink-0"/>
                    <div>
                      <h4 className="font-medium text-white mb-1">{ach.title}</h4>
                      <p className="text-xs text-purple-400 mb-2">by {ach.studentName}</p>
                      <p className="text-xs text-white/60 line-clamp-2">{ach.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Payments Panel */}
          {activePanel === "payments" && (
            <div className="max-w-6xl">
              <h2 className="text-2xl font-heading font-bold mb-2 gradient-text">Payments Management</h2>
              <p className="text-white/40 text-sm mb-6">Track and verify student contributions</p>
              <PaymentsDashboard isAdmin={true} />
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
}
