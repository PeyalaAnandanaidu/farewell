export interface Memory {
  id: string;
  name: string;
  branch: string;
  rollNo: string;
  message: string;
  avatar: string;
  date: string;
  likes: number;
}

export const memories: Memory[] = [
  {
    id: "1",
    name: "Arjun Sharma",
    branch: "Computer Science",
    rollNo: "CS2022001",
    message: "These four years have been the most transformative of my life. The late-night study sessions, the friendships forged, and the lessons learned will stay with me forever. Farewell, but never goodbye! 💜",
    avatar: "AS",
    date: "2026-03-10",
    likes: 24,
  },
  {
    id: "2",
    name: "Priya Nair",
    branch: "Electronics",
    rollNo: "EC2022015",
    message: "From surviving the first-year chaos to now leaving as confident engineers — what a journey! Thank you to every friend, professor, and chai-wala who was part of this story. 🎓",
    avatar: "PN",
    date: "2026-03-10",
    likes: 31,
  },
  {
    id: "3",
    name: "Rahul Verma",
    branch: "Mechanical",
    rollNo: "ME2022032",
    message: "The lab experiments we messed up, the assignments we submitted at 11:59 PM, the memes during online classes... I wouldn't trade any of it. Best years ever! ✨",
    avatar: "RV",
    date: "2026-03-11",
    likes: 18,
  },
  {
    id: "4",
    name: "Sneha Patel",
    branch: "Civil",
    rollNo: "CE2022008",
    message: "Crying is mandatory. Four years of laughter, hard work, tears, support, and memories. I will miss this place and these people more than words can say. See you all at the top! 🌟",
    avatar: "SP",
    date: "2026-03-11",
    likes: 42,
  },
  {
    id: "5",
    name: "Kiran Reddy",
    branch: "IT",
    rollNo: "IT2022019",
    message: "From debugging code at 3 AM to debugging life choices — this college shaped us. Grateful for every second. Onward and upward, batch of 2026! 🚀",
    avatar: "KR",
    date: "2026-03-12",
    likes: 27,
  },
  {
    id: "6",
    name: "Ananya Mishra",
    branch: "Computer Science",
    rollNo: "CS2022044",
    message: "The canteen food, the hostel rooms, the exam panic, the fest nights — all of it was perfect because of the amazing people around me. Forever thankful. 💕",
    avatar: "AM",
    date: "2026-03-12",
    likes: 35,
  },
];

export const achievements = [
  {
    id: "1",
    name: "Arjun Sharma",
    award: "Best Coder",
    description: "Winner of 3 national hackathons, placed in top 5 at Smart India Hackathon 2025.",
    icon: "💻",
    branch: "CS",
  },
  {
    id: "2",
    name: "Priya Nair",
    award: "Sports Champion",
    description: "State-level badminton champion, represented college in 4 inter-university tournaments.",
    icon: "🏸",
    branch: "ECE",
  },
  {
    id: "3",
    name: "Rahul Verma",
    award: "Best Cultural Performer",
    description: "Lead performer in 20+ cultural events, choreographed the award-winning farewell dance.",
    icon: "🎭",
    branch: "ME",
  },
  {
    id: "4",
    name: "Sneha Patel",
    award: "Academic Excellence",
    description: "Consistent 9.8 CGPA across 8 semesters, recipient of the Chancellor's Gold Medal.",
    icon: "🏆",
    branch: "Civil",
  },
  {
    id: "5",
    name: "Kiran Reddy",
    award: "Most Innovative",
    description: "Filed 2 patents, built an AI solution adopted by local municipal corporation.",
    icon: "💡",
    branch: "IT",
  },
  {
    id: "6",
    name: "Deepika Rao",
    award: "Social Impact",
    description: "Founded college NGO that reached 500+ underprivileged students through digital literacy programs.",
    icon: "❤️",
    branch: "CS",
  },
];
