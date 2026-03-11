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

  // Admin
  isAdminAuthenticated: boolean;
  setAdminAuthenticated: (val: boolean) => void;
}

// Removed initial votes array definition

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
  // Admin Auth logic
  isAdminAuthenticated: false,
  setAdminAuthenticated: (val) => set({ isAdminAuthenticated: val }),
}));
