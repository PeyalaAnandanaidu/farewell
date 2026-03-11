import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Photo } from '@/lib/models';

export async function GET() {
  try {
    await dbConnect();
    const photos = await Photo.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: photos });
  } catch (error) {
    console.error("Failed to fetch photos:", error);
    return NextResponse.json({ success: false, error: 'Failed to fetch photos' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await dbConnect();
    const newPhoto = await Photo.create(body);
    return NextResponse.json({ success: true, data: newPhoto }, { status: 201 });
  } catch (error) {
    console.error("Failed to add photo:", error);
    return NextResponse.json({ success: false, error: 'Failed to add photo' }, { status: 500 });
  }
}
