import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/lib/models/User';
import Service from '@/lib/models/Service';
import Testimonial from '@/lib/models/Testimonial';
import Pricing from '@/lib/models/Pricing';
import bcrypt from 'bcryptjs';

export async function POST() {
  try {
    await connectDB();

    // Check if already seeded
    const existingAdmin = await User.findOne({ email: 'yahuroj@gmail.com' });
    if (existingAdmin) {
      return NextResponse.json({ success: true, message: 'Database already seeded' });
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Admin',
      email: 'yahuroj@gmail.com',
      password: hashedPassword,
      role: 'admin',
    });

    // Create services
    await Service.insertMany([
      { name: 'Strength Training', description: 'Full range of free weights, barbells, and cable machines for progressive overload.', icon: 'Dumbbell', order: 1 },
      { name: 'Cardio Zone', description: 'High-performance treadmills, bikes, and ellipticals for endurance work.', icon: 'Zap', order: 2 },
      { name: 'Group Classes', description: 'High-energy sessions led by certified trainers to keep you motivated.', icon: 'Users', order: 3 },
      { name: 'Personal Training', description: 'One-on-one coaching with customised programs built around your goals.', icon: 'Heart', order: 4 },
      { name: 'Clean Facility', description: 'Sanitised equipment, modern changing rooms, and a maintained training floor.', icon: 'Shield', order: 5 },
      { name: '24/7 Access', description: 'Train on your schedule — early morning, late night, or anything in between.', icon: 'Clock', order: 6 },
    ]);

    // Create testimonials
    await Testimonial.insertMany([
      { name: 'Member', content: 'Great customer service and clean workout area. The equipment is always maintained and staff are super helpful.', rating: 5, role: 'Member' },
      { name: 'Regular Member', content: "Clean, modern equipment, and friendly staff. I've been coming here for months and it never disappoints.", rating: 5, role: 'Regular Member' },
      { name: 'Night Trainer', content: "Amazing place to workout. The best thing is it's 24/7 — I can train whenever I want without restrictions.", rating: 5, role: 'Night Trainer' },
    ]);

    // Create pricing plans
    await Pricing.insertMany([
      { name: 'Monthly', price: 'Ask Us', tag: 'Flexible', perks: ['Full facility access', '24/7 entry', 'Group classes', 'Locker room'], highlighted: false, order: 1 },
      { name: 'Quarterly', price: 'Best Value', tag: 'Popular', perks: ['Everything in Monthly', 'Priority class booking', '1 free PT session', 'Progress check-in'], highlighted: true, order: 2 },
      { name: 'Annual', price: 'Call Us', tag: 'Committed', perks: ['Everything in Quarterly', 'Nutrition guidance', 'Dedicated trainer', 'Guest passes (4/yr)'], highlighted: false, order: 3 },
    ]);

    return NextResponse.json({ success: true, message: 'Database seeded successfully!' });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ success: false, message: 'Failed to seed database' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const admin = await User.findOne({ email: 'yahuroj@gmail.com' });
    return NextResponse.json({ success: true, seeded: !!admin });
  } catch (error) {
    console.error('Seed check error:', error);
    return NextResponse.json({ success: false, seeded: false }, { status: 500 });
  }
}
