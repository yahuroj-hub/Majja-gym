'use client';
import React from 'react';
import Link from 'next/link';
import {
  User, Mail, Phone, LogOut, Shield, ArrowRight,
  Calendar, Dumbbell, MessageSquare
} from 'lucide-react';

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [user, setUser] = React.useState<UserData | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch('/api/auth/me')
      .then(res => {
        if (!res.ok) throw new Error('Not authenticated');
        return res.json();
      })
      .then(data => {
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => {
        window.location.href = '/login';
      });
  }, []);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/';
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="flex flex-col items-center gap-4">
          <span className="w-8 h-8 border-3 border-[#E63946]/20 border-t-[#E63946] rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const memberSince = new Date(user.createdAt).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <>
      {/* Welcome Header */}
      <section className="bg-[#0A0A0A] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#E63946]" />
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">
              Member Dashboard
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1
                className="font-display text-5xl md:text-7xl text-white leading-none tracking-tight"
                style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
              >
                WELCOME BACK,<br />
                <span className="text-[#E63946]">{user.name.toUpperCase()}</span>
              </h1>
              <p className="text-gray-400 text-base mt-4">
                Member since {memberSince}
              </p>
            </div>
            <div className="flex gap-3">
              {user.role === 'admin' && (
                <Link
                  href="/admin"
                  className="flex items-center gap-2 bg-[#E63946] hover:bg-[#c62836] text-white px-6 py-3 rounded-full text-sm font-semibold transition-colors"
                >
                  <Shield size={15} />
                  Admin Panel
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 border border-white/20 text-white hover:bg-white/10 px-6 py-3 rounded-full text-sm font-medium transition-colors"
              >
                <LogOut size={15} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Profile Card */}
            <div className="bg-white rounded-2xl p-7 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#E63946]/10 rounded-xl flex items-center justify-center">
                  <User size={22} className="text-[#E63946]" />
                </div>
                <h3
                  className="font-display text-2xl text-[#0A0A0A]"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}
                >
                  Profile
                </h3>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <User size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-700">{user.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-700">{user.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-700">{user.phone || 'Not provided'}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-700">Joined {memberSince}</span>
                </div>
              </div>
            </div>

            {/* Membership Status */}
            <div className="bg-white rounded-2xl p-7 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#E63946]/10 rounded-xl flex items-center justify-center">
                  <Dumbbell size={22} className="text-[#E63946]" />
                </div>
                <h3
                  className="font-display text-2xl text-[#0A0A0A]"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}
                >
                  Membership
                </h3>
              </div>
              <div className="bg-[#F5F5F5] rounded-xl p-5 text-center">
                <p className="text-gray-600 text-sm mb-4">
                  Contact us to activate or upgrade your membership plan.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c62836] text-white px-6 py-3 rounded-full text-sm font-semibold transition-colors"
                >
                  <MessageSquare size={14} />
                  Enquire Now
                </Link>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-7 border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#E63946]/10 rounded-xl flex items-center justify-center">
                  <ArrowRight size={22} className="text-[#E63946]" />
                </div>
                <h3
                  className="font-display text-2xl text-[#0A0A0A]"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}
                >
                  Quick Actions
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="flex items-center justify-between bg-[#F5F5F5] hover:bg-gray-200 rounded-xl px-5 py-3.5 text-sm font-medium text-[#0A0A0A] transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <MessageSquare size={16} className="text-[#E63946]" />
                    Send a Message
                  </span>
                  <ArrowRight size={14} className="text-gray-400 group-hover:text-[#E63946] transition-colors" />
                </Link>
                <Link
                  href="/"
                  className="flex items-center justify-between bg-[#F5F5F5] hover:bg-gray-200 rounded-xl px-5 py-3.5 text-sm font-medium text-[#0A0A0A] transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <Dumbbell size={16} className="text-[#E63946]" />
                    View Services
                  </span>
                  <ArrowRight size={14} className="text-gray-400 group-hover:text-[#E63946] transition-colors" />
                </Link>
                <a
                  href="tel:09840619829"
                  className="flex items-center justify-between bg-[#F5F5F5] hover:bg-gray-200 rounded-xl px-5 py-3.5 text-sm font-medium text-[#0A0A0A] transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <Phone size={16} className="text-[#E63946]" />
                    Call 098406 19829
                  </span>
                  <ArrowRight size={14} className="text-gray-400 group-hover:text-[#E63946] transition-colors" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
