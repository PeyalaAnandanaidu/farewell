import mongoose, { Schema, Document, Model } from 'mongoose';

// --- Event Model ---
export interface IEvent extends Document {
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  category: string;
  imageUrl?: string;
  coordinators: { name: string; phone: string }[];
}

const EventSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  venue: { type: String, required: true },
  category: { type: String, default: 'ceremony' },
  imageUrl: { type: String, default: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80' },
  coordinators: [
    {
      name: { type: String },
      phone: { type: String },
    }
  ],
}, { timestamps: true });

export const Event = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);

// --- Announcement Model ---
export interface IAnnouncement extends Document {
  title: string;
  message: string;
  priority: string;
}

const AnnouncementSchema: Schema = new Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  priority: { type: String, default: 'medium' },
}, { timestamps: true });

export const Announcement = mongoose.models.Announcement || mongoose.model<IAnnouncement>('Announcement', AnnouncementSchema);

// --- Photo Model (Gallery) ---
export interface IPhoto extends Document {
  imageUrl: string;
  uploadedBy?: string;
  description?: string;
}

const PhotoSchema: Schema = new Schema({
  imageUrl: { type: String, required: true },
  uploadedBy: { type: String, default: 'Admin' },
  description: { type: String, default: '' },
}, { timestamps: true });

export const Photo = mongoose.models.Photo || mongoose.model<IPhoto>('Photo', PhotoSchema);

// --- Coordinator Model ---
export interface ICoordinator extends Document {
  name: string;
  idNumber: string;
  phone: string;
  description: string;
  category: string;
  photoUrl: string;
}

const CoordinatorSchema: Schema = new Schema({
  name: { type: String, required: true },
  idNumber: { type: String, required: true },
  phone: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  photoUrl: { type: String, required: true }, // Image storage URL or link
}, { timestamps: true });

export const Coordinator = mongoose.models.Coordinator || mongoose.model<ICoordinator>('Coordinator', CoordinatorSchema);

// --- Memory Model (Memory Wall) ---
export interface IMemory extends Document {
  name: string;
  branch: string;
  rollNo: string;
  message: string;
  avatar: string;
}

const MemorySchema: Schema = new Schema({
  name: { type: String, required: true },
  branch: { type: String, default: '' },
  rollNo: { type: String, default: '' },
  message: { type: String, required: true },
  avatar: { type: String, default: 'AA' },
}, { timestamps: true });

export const Memory = mongoose.models.Memory || mongoose.model<IMemory>('Memory', MemorySchema);

// --- Achievement Model ---
export interface IAchievement extends Document {
  title: string;
  description: string;
  studentName: string;
  imageUrl: string;
}

const AchievementSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  studentName: { type: String, required: true },
  imageUrl: { type: String, required: true },
}, { timestamps: true });

export const Achievement = mongoose.models.Achievement || mongoose.model<IAchievement>('Achievement', AchievementSchema);
