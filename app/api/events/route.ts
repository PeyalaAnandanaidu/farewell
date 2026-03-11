import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Event } from '@/lib/models';

export async function GET() {
  try {
    await dbConnect();
    const events = await Event.find({}).sort({ date: 1, time: 1 }); // Sort by upcoming
    return NextResponse.json({ success: true, data: events });
  } catch (error) {
    console.error("Failed to fetch events:", error);
    return NextResponse.json({ success: false, error: 'Failed to fetch events' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await dbConnect();
    const newEvent = await Event.create(body);
    return NextResponse.json({ success: true, data: newEvent }, { status: 201 });
  } catch (error) {
    console.error("Failed to create event:", error);
    return NextResponse.json({ success: false, error: 'Failed to create event' }, { status: 500 });
  }
}
