export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "campus" | "events" | "sports" | "cultural" | "friends";
  year: string;
}

// Using Unsplash images for demo purposes (all free to use)
export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
    alt: "Graduation ceremony",
    category: "events",
    year: "2025",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80",
    alt: "Campus friends",
    category: "friends",
    year: "2024",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=600&q=80",
    alt: "Cultural performance",
    category: "cultural",
    year: "2024",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
    alt: "Sports day",
    category: "sports",
    year: "2025",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80",
    alt: "College friends",
    category: "friends",
    year: "2023",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
    alt: "Classroom memories",
    category: "campus",
    year: "2023",
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&q=80",
    alt: "Group study",
    category: "campus",
    year: "2024",
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1504691342899-4d92b50853e1?w=600&q=80",
    alt: "College fest",
    category: "cultural",
    year: "2025",
  },
  {
    id: "9",
    src: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=600&q=80",
    alt: "Friends hangout",
    category: "friends",
    year: "2025",
  },
];
