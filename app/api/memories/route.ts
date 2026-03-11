import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Memory } from '@/lib/models';

export async function GET() {
  try {
    await dbConnect();
    const memories = await Memory.find({}).sort({ createdAt: -1 });

    const formattedMemories = memories.map(m => ({
      _id: m._id,
      name: m.name,
      branch: m.branch,
      rollNo: m.rollNo,
      message: m.message,
      avatar: m.avatar,
      date: new Date(m.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    }));

    return NextResponse.json({ success: true, data: formattedMemories });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    const memory = await Memory.create(body);
    return NextResponse.json({ success: true, data: memory }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
