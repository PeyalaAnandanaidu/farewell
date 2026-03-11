export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  category: "cultural" | "sports" | "ceremony" | "social";
  imageUrl?: string;
  coordinators?: { name: string; phone: string }[];
}

export const events: Event[] = [
  {
    id: "1",
    title: "Grand Welcome Ceremony",
    description: "An grand opening ceremony to mark the beginning of Farewell 2026 festivities with speeches and introductions.",
    date: "2026-03-20",
    time: "10:00 AM",
    venue: "Main Auditorium",
    category: "ceremony",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80",
    coordinators: [{ name: "Anand", phone: "+91 9876543210" }],
  },
  {
    id: "2",
    title: "Cultural Evening",
    description: "A vibrant showcase of talent — music, dance, drama and stand-up comedy performed by final year students.",
    date: "2026-03-21",
    time: "5:00 PM",
    venue: "Open Air Theatre",
    category: "cultural",
    imageUrl: "https://images.unsplash.com/photo-1540039155732-68c380fdbf4a?w=800&q=80",
    coordinators: [{ name: "Anand", phone: "+91 9876543210" }],
  },
  {
    id: "3",
    title: "Sports Day",
    description: "Fun sports activities including cricket, badminton, tug-of-war, and relay races for all departments.",
    date: "2026-03-22",
    time: "7:00 AM",
    venue: "College Grounds",
    category: "sports",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
    coordinators: [{ name: "Anand", phone: "+91 9876543210" }],
  },
  {
    id: "4",
    title: "Nostalgic Night",
    description: "An emotional tribute night with slideshows, videos and heartfelt messages from professors and seniors.",
    date: "2026-03-23",
    time: "7:00 PM",
    venue: "Main Auditorium",
    category: "ceremony",
    imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
    coordinators: [{ name: "Anand", phone: "+91 9876543210" }],
  },
  {
    id: "5",
    title: "DJ Night & Party",
    description: "Dance the night away at the grand farewell party with live DJ sets and spectacular light shows.",
    date: "2026-03-24",
    time: "8:00 PM",
    venue: "College Lawn",
    category: "social",
    imageUrl: "https://images.unsplash.com/photo-1574406280735-351fc1a7c5e0?w=800&q=80",
    coordinators: [{ name: "Anand", phone: "+91 9876543210" }],
  },
  {
    id: "6",
    title: "Convocation & Farewell",
    description: "The grand finale — degree distribution, farewell speeches, award ceremony and group photographs.",
    date: "2026-03-25",
    time: "9:00 AM",
    venue: "Main Auditorium",
    category: "ceremony",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    coordinators: [{ name: "Anand", phone: "+91 9876543210" }],
  },
];

export const announcements = [
  {
    id: "1",
    title: "Dress Code Announced",
    message: "The dress code for Farewell Night is Formal/Traditional wear. Students are encouraged to wear ethnic outfits.",
    date: "2026-03-10",
    priority: "high" as const,
  },
  {
    id: "2",
    title: "Photography Session",
    message: "Professional photographers will be available throughout the event. Individual and group slots are open for booking.",
    date: "2026-03-11",
    priority: "medium" as const,
  },
  {
    id: "3",
    title: "Guest Passes",
    message: "Each final year student can bring 2 guests for the Grand Farewell Night. Register at the student office.",
    date: "2026-03-12",
    priority: "medium" as const,
  },
  {
    id: "4",
    title: "Yearbook Pre-order",
    message: "Pre-order your copy of the Farewell 2026 Yearbook. Limited copies available. Price: ₹500 per copy.",
    date: "2026-03-13",
    priority: "low" as const,
  },
];
