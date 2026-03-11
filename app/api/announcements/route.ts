import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Announcement } from '@/lib/models';

export async function GET() {
  try {
    await dbConnect();
    const announcements = await Announcement.find({}).sort({ createdAt: -1 }); // Newest first
    return NextResponse.json({ success: true, data: announcements });
  } catch (error) {
    console.error("Failed to fetch announcements:", error);
    return NextResponse.json({ success: false, error: 'Failed to fetch announcements' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await dbConnect();
    const newAnnouncement = await Announcement.create(body);
    return NextResponse.json({ success: true, data: newAnnouncement }, { status: 201 });
  } catch (error) {
    console.error("Failed to create announcement:", error);
    return NextResponse.json({ success: false, error: 'Failed to create announcement' }, { status: 500 });
  }
}
