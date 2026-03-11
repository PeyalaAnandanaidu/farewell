"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Coins, TrendingUp, Users, CheckCircle, Search } from "lucide-react";

interface Student {
  id: string;
  name: string;
  year: string;
  section: string;
  amount: number;
  paymentMethod: string;
  foodType: string;
  verifiedBy: string | null;
}

export default function PaymentsDashboard({ isAdmin = false }: { isAdmin?: boolean }) {
  const [data, setData] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ amount: 0, paymentMethod: "", verifiedBy: "" });
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("/api/payments")
      .then((res) => res.json())
      .then((resData) => {
        setData(resData.students || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching payments:", err);
        setLoading(false);
      });
  }, []);

  const handleEditClick = (student: Student) => {
    setEditingId(student.id);
    setEditForm({
      amount: student.amount,
      paymentMethod: student.paymentMethod,
      verifiedBy: student.verifiedBy || "Admin",
    });
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;
    try {
      const res = await fetch("/api/payments", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          ...editForm,
        }),
      });
      if (res.ok) {
        const updatedStudent = await res.json();
        setData((prev) =>
          prev.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
        );
      }
    } catch (error) {
      console.error("Failed to update payment", error);
    }
    setEditingId(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-8 h-8 border-4 border-purple-500/30 border-t-purple-500 rounded-full" />
      </div>
    );
  }

  const totalCollected = data.reduce((sum, s) => sum + s.amount, 0);

  // Group by year
  const years = ["E1_ONG", "E1_RKV", "E2", "E3"];
  const yearStats = years.map((y) => {
    const students = data.filter((s) => s.year === y);
    const collected = students.reduce((sum, s) => sum + s.amount, 0);
    const target = 100000; // Mock target per year
    const percentage = Math.min((collected / target) * 100, 100);
    return { year: y, collected, percentage };
  });

  // Group by section
  const displayedStudents = selectedYear ? data.filter(s => s.year === selectedYear) : data;
  
  let currentSections = ["AIML", "A", "B", "C", "D", "E"];
  if (selectedYear === "E1_ONG" || selectedYear === "E1_RKV") {
     currentSections = ["AIML", "A", "B", "C", "D"];
  } else if (selectedYear === "E2" || selectedYear === "E3") {
     currentSections = ["A", "B", "C", "D", "E"];
  }

  const sectionStats = currentSections.map((sec) => {
    const students = displayedStudents.filter((s) => s.section === sec);
    const count = students.filter(s => s.amount > 0).length;
    const collected = students.reduce((sum, s) => sum + s.amount, 0);
    return { section: sec, count, total: students.length, collected };
  });

  const handleYearClick = (year: string) => {
    if (selectedYear === year) {
      setSelectedYear(null);
      setSelectedSection(null);
    } else {
      setSelectedYear(year);
      setSelectedSection(null);
    }
    setSearchQuery(""); // reset search when changing year
  };

  const filteredData = displayedStudents.filter(s => {
    const matchesSection = !selectedSection || s.section === selectedSection;
    const matchesSearch = !searchQuery || 
                          s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSection && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-10">
      {/* Headers */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-8 flex text-sm text-blue-200">
        <span className="font-bold mr-2">LIVE SYNC:</span>
        This dashboard is continuously fetching directly from the Live Google Sheet link. Editing is disabled here as changes must be made directly in the Google Sheet.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div className="glass border border-emerald-500/20 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-5 text-emerald-500">
            <Coins size={120} />
          </div>
          <p className="text-white/60 mb-1 text-sm">Total Money Collected</p>
          <h3 className="text-4xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
            ₹{totalCollected.toLocaleString()}
          </h3>
        </motion.div>
        <motion.div className="glass border border-blue-500/20 rounded-2xl p-6 relative overflow-hidden">
           <div className="absolute -right-4 -bottom-4 opacity-5 text-blue-500">
            <Users size={120} />
          </div>
          <p className="text-white/60 mb-1 text-sm">Total Participants</p>
          <h3 className="text-4xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">
            {data.length}
          </h3>
        </motion.div>
        <motion.div className="glass border border-purple-500/20 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-5 text-purple-500">
            <CheckCircle size={120} />
          </div>
          <p className="text-white/60 mb-1 text-sm">Completed Payments</p>
          <h3 className="text-4xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            {data.filter(s => s.amount > 0).length}
          </h3>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Year wise Jars */}
        <div className="glass border border-white/10 rounded-2xl p-6">
          <h2 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
            <TrendingUp className="text-pink-400" size={20} />
            Year-wise Collections (Jars)
          </h2>
          <div className="flex justify-around items-end h-64 border-b border-white/10 pb-4">
            {yearStats.map((stat) => (
              <div key={stat.year} className="flex flex-col items-center gap-2 h-full justify-end group">
                {/* The Jar Container */}
                <div 
                  className={`w-16 h-48 border-2 rounded-b-xl rounded-t-sm relative bg-black/40 shadow-inner transition-colors cursor-pointer ${
                    selectedYear === stat.year ? 'border-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.3)]' : 'border-white/20 group-hover:border-blue-400/50'
                  }`}
                  onClick={() => handleYearClick(stat.year)}
                >
                  {/* Background Text (Empty Jar color) */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span 
                      className="text-white/30 font-bold text-sm tracking-widest" 
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {stat.collected >= 1000 ? `${(stat.collected/1000).toFixed(1)}k` : stat.collected}
                    </span>
                  </div>

                  {/* The Liquid Container (hides overflow) */}
                  <div className="absolute inset-0 rounded-b-xl overflow-hidden pointer-events-none">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${stat.percentage}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-600 to-cyan-400 opacity-90 overflow-hidden"
                      style={{ display: stat.percentage > 0 ? "block" : "none" }}
                    >
                      {/* Bubbles effect */}
                      <div className="absolute top-0 left-0 right-0 h-1.5 bg-white/40 blur-[1px]" />
                      
                      {/* Foreground Text (Filled liquid color) perfectly aligned to background text by reverse placing in full height container */}
                      <div className="absolute bottom-0 left-0 right-0 h-48 flex items-center justify-center">
                        <span 
                          className="text-white font-bold text-sm tracking-widest" 
                          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                          {stat.collected >= 1000 ? `${(stat.collected/1000).toFixed(1)}k` : stat.collected}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Jar glare */}
                  <div className="absolute top-1 bottom-1 left-2 w-1.5 bg-white/10 rounded-full blur-[2px] pointer-events-none" />
                </div>
                <div className="text-center">
                  <p className={`font-bold transition-colors ${selectedYear === stat.year ? 'text-pink-400' : 'text-white'}`}>
                    {stat.year.replace("_", " ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Stats */}
        <div className="glass border border-white/10 rounded-2xl p-6">
          <h2 className="font-heading font-bold text-xl mb-6">Section Overview</h2>
          <div className="space-y-4">
            {sectionStats.map((stat) => {
               const pct = stat.total > 0 ? (stat.count / stat.total) * 100 : 0;
               return (
                <div 
                  key={stat.section} 
                  className={`p-2 rounded-xl transition-colors cursor-pointer ${selectedSection === stat.section ? 'bg-white/10 border border-white/20' : 'hover:bg-white/5 border border-transparent'}`}
                  onClick={() => setSelectedSection(selectedSection === stat.section ? null : stat.section)}
                >
                  <div className="flex justify-between mb-1 text-sm">
                    <span className={`font-medium ${selectedSection === stat.section ? 'text-pink-400' : 'text-white/80'}`}>
                      Section {stat.section}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 font-medium">₹{stat.collected.toLocaleString()}</span>
                      <span className="text-white/50">{stat.count} / {stat.total || 0} Paid</span>
                    </div>
                  </div>
                  <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    />
                  </div>
                </div>
               );
            })}
          </div>
        </div>
      </div>

      {/* Dataset Table */}
      {(selectedYear || selectedSection) && (
        <div className="glass border border-white/10 rounded-2xl overflow-hidden mt-8">
          <div className="p-6 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-heading font-bold text-xl">
                {selectedYear ? `Year ${selectedYear}` : 'All Years'} {selectedSection ? `- Section ${selectedSection}` : ''} Records
              </h2>
              <p className="text-sm text-white/40">Showing {filteredData.length} students.</p>
            </div>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Search ID or Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass border border-white/20 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-white/40 outline-none focus:border-purple-500/60 w-full md:w-64"
              />
            </div>
          </div>
          <div className="overflow-x-auto p-0">
            <table className="w-full text-left text-sm text-white/70">
              <thead className="bg-white/5 text-white bg-clip-padding backdrop-filter backdrop-blur-sm">
              <tr>
                <th className="px-6 py-4 font-medium">ID Number</th>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Class</th>
                <th className="px-6 py-4 font-medium">Food</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredData.map((student) => (
                <tr key={student.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-white font-medium">{student.id}</span>
                  </td>
                  <td className="px-6 py-4">{student.name}</td>
                  <td className="px-6 py-4">
                    <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-xs">{student.year}-{student.section}</span>
                  </td>
                  <td className="px-6 py-4">
                    {student.foodType}
                  </td>
                  <td className="px-6 py-4 text-white">₹{student.amount}</td>
                  <td className="px-6 py-4">
                     <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                       student.amount > 0 ? "bg-emerald-500/20 text-emerald-400" : "bg-yellow-500/20 text-yellow-500"
                     }`}>
                       {student.amount > 0 ? 'Paid' : 'Pending'} ({student.paymentMethod})
                     </span>
                  </td>
                </tr>
              ))}
            </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
