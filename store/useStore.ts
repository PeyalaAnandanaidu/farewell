import { create } from "zustand";
import { Memory, memories as initialMemories } from "@/data/memories";
import { announcements as initialAnnouncements } from "@/data/events";
import { events as initialEvents, Event } from "@/data/events";
import { galleryImages, GalleryImage } from "@/data/gallery";

export interface VoteCategory {
  id: string;
  title: string;
  emoji: string;
  candidates: { id: string; name: string; branch: string; votes: number }[];
}

interface FarewellStore {
  // Memories
  memories: Memory[];
  addMemory: (memory: Omit<Memory, "id" | "date" | "likes">) => void;
  likeMemory: (id: string) => void;

  // Events
  events: Event[];
  addEvent: (event: Omit<Event, "id">) => void;

  // Announcements
  announcements: typeof initialAnnouncements;
  addAnnouncement: (announcement: Omit<(typeof initialAnnouncements)[0], "id" | "date">) => void;

  // Gallery
  gallery: GalleryImage[];
  addPhoto: (photo: Omit<GalleryImage, "id">) => void;

  // Voting
  votes: VoteCategory[];
  castVote: (categoryId: string, candidateId: string) => void;
  votedCategories: string[];

  // Admin
  isAdminAuthenticated: boolean;
  setAdminAuthenticated: (val: boolean) => void;
}

const initialVotes: VoteCategory[] = [
  {
    id: "best-friend",
    title: "Best Friend",
    emoji: "💜",
    candidates: [
      { id: "1", name: "Arjun Sharma", branch: "CS", votes: 47 },
      { id: "2", name: "Priya Nair", branch: "ECE", votes: 52 },
      { id: "3", name: "Sneha Patel", branch: "Civil", votes: 38 },
      { id: "4", name: "Rahul Verma", branch: "ME", votes: 29 },
    ],
  },
  {
    id: "best-smile",
    title: "Best Smile",
    emoji: "😊",
    candidates: [
      { id: "1", name: "Ananya Mishra", branch: "CS", votes: 61 },
      { id: "2", name: "Kiran Reddy", branch: "IT", votes: 44 },
      { id: "3", name: "Deepika Rao", branch: "CS", votes: 55 },
      { id: "4", name: "Arun Kumar", branch: "ME", votes: 33 },
    ],
  },
  {
    id: "most-talented",
    title: "Most Talented",
    emoji: "⭐",
    candidates: [
      { id: "1", name: "Rahul Verma", branch: "ME", votes: 58 },
      { id: "2", name: "Sneha Patel", branch: "Civil", votes: 67 },
      { id: "3", name: "Arjun Sharma", branch: "CS", votes: 43 },
      { id: "4", name: "Priya Nair", branch: "ECE", votes: 39 },
    ],
  },
];

export const useFarewellStore = create<FarewellStore>((set) => ({
  memories: initialMemories,
  addMemory: (memory) =>
    set((state) => ({
      memories: [
        {
          ...memory,
          id: Date.now().toString(),
          date: new Date().toISOString().split("T")[0],
          likes: 0,
        },
        ...state.memories,
      ],
    })),
  likeMemory: (id) =>
    set((state) => ({
      memories: state.memories.map((m) =>
        m.id === id ? { ...m, likes: m.likes + 1 } : m
      ),
    })),

  events: initialEvents,
  addEvent: (event) =>
    set((state) => ({
      events: [...state.events, { ...event, id: Date.now().toString() }],
    })),

  announcements: initialAnnouncements,
  addAnnouncement: (announcement) =>
    set((state) => ({
      announcements: [
        {
          ...announcement,
          id: Date.now().toString(),
          date: new Date().toISOString().split("T")[0],
        },
        ...state.announcements,
      ],
    })),

  gallery: galleryImages,
  addPhoto: (photo) =>
    set((state) => ({
      gallery: [{ ...photo, id: Date.now().toString() }, ...state.gallery],
    })),

  votes: initialVotes,
  votedCategories: [],
  castVote: (categoryId, candidateId) =>
    set((state) => {
      if (state.votedCategories.includes(categoryId)) return state;
      return {
        votedCategories: [...state.votedCategories, categoryId],
        votes: state.votes.map((cat) =>
          cat.id === categoryId
            ? {
                ...cat,
                candidates: cat.candidates.map((c) =>
                  c.id === candidateId ? { ...c, votes: c.votes + 1 } : c
                ),
              }
            : cat
        ),
      };
    }),

  isAdminAuthenticated: false,
  setAdminAuthenticated: (val) => set({ isAdminAuthenticated: val }),
}));
