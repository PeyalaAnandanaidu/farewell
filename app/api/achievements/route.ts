import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Achievement } from '@/lib/models';

export async function GET() {
  try {
    await dbConnect();
    const achievements = await Achievement.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: achievements });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    const achievement = await Achievement.create(body);
    return NextResponse.json({ success: true, data: achievement }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
