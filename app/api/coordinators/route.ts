import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Coordinator } from '@/lib/models';

export async function GET() {
  try {
    await dbConnect();
    const coordinators = await Coordinator.find({}).sort({ createdAt: 1 });
    return NextResponse.json({ success: true, data: coordinators });
  } catch (error) {
    console.error("Failed to fetch coordinators:", error);
    return NextResponse.json({ success: false, error: 'Failed to fetch coordinators' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await dbConnect();
    const newCoordinator = await Coordinator.create(body);
    return NextResponse.json({ success: true, data: newCoordinator }, { status: 201 });
  } catch (error) {
    console.error("Failed to create coordinator:", error);
    return NextResponse.json({ success: false, error: 'Failed to create coordinator' }, { status: 500 });
  }
}
