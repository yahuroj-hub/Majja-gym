import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Pricing from '@/lib/models/Pricing';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const plans = await Pricing.find().sort({ order: 1 });
    return NextResponse.json({ success: true, plans });
  } catch (error) {
    console.error('Get pricing error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    const decoded = verifyToken(token);
    if (!decoded || typeof decoded === 'string' || decoded.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await connectDB();
    const body = await request.json();
    const plan = await Pricing.create(body);
    return NextResponse.json({ success: true, plan }, { status: 201 });
  } catch (error) {
    console.error('Create pricing error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
