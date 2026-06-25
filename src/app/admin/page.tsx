'use client';
import React from 'react';
import {
  Shield, Database, MessageSquare, Users, Dumbbell,
  Star, LogOut, ArrowRight, Phone, Mail, Clock
} from 'lucide-react';

interface ContactItem {
  _id: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
  status: string;
  createdAt: string;
}

interface MemberItem {
  _id: string;
  userId: { name: string; email: string; phone: string } | null;
  plan: string;
  status: string;
  startDate: string;
  endDate: string;
  createdAt: string;
}

interface ServiceItem {
  _id: string;
  name: string;
  description: string;
  icon: string;
  order: number;
}

interface TestimonialItem {
  _id: string;
  name: string;
  content: string;
  rating: number;
  role: string;
  createdAt: string;
}

type Tab = 'contacts' | 'members' | 'services' | 'testimonials';

export default function AdminPage() {
  const [loading, setLoading] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<Tab>('contacts');
  const [seedMsg, setSeedMsg] = React.useState('');
  const [seeding, setSeeding] = React.useState(false);
  const [seeded, setSeeded] = React.useState(false);

  const [contacts, setContacts] = React.useState<ContactItem[]>([]);
  const [members, setMembers] = React.useState<MemberItem[]>([]);
  const [services, setServices] = React.useState<ServiceItem[]>([]);
  const [testimonials, setTestimonials] = React.useState<TestimonialItem[]>([]);

  // Auth check
  React.useEffect(() => {
    fetch('/api/auth/me')
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => {
        if (data.user?.role !== 'admin') {
          window.location.href = '/dashboard';
          return;
        }
        setLoading(false);
      })
      .catch(() => {
        window.location.href = '/login';
      });

    // Check seed status
    fetch('/api/seed')
      .then(r => r.json())
      .then(d => setSeeded(d.seeded))
      .catch(() => {});
  }, []);

  // Fetch data when tab changes
  React.useEffect(() => {
    if (loading) return;
    if (activeTab === 'contacts') {
      fetch('/api/contact').then(r => r.json()).then(d => setContacts(d.contacts || [])).catch(() => {});
    } else if (activeTab === 'members') {
      fetch('/api/members').then(r => r.json()).then(d => setMembers(d.members || [])).catch(() => {});
    } else if (activeTab === 'services') {
      fetch('/api/services').then(r => r.json()).then(d => setServices(d.services || [])).catch(() => {});
    } else if (activeTab === 'testimonials') {
      fetch('/api/testimonials').then(r => r.json()).then(d => setTestimonials(d.testimonials || [])).catch(() => {});
    }
  }, [activeTab, loading]);

  async function handleSeed() {
    setSeeding(true);
    setSeedMsg('');
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      setSeedMsg(data.message || 'Done!');
      setSeeded(true);
      // Refresh current tab
      setActiveTab(prev => prev);
    } catch {
      setSeedMsg('Failed to seed database');
    }
    setSeeding(false);
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/';
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="flex flex-col items-center gap-4">
          <span className="w-8 h-8 border-3 border-[#E63946]/20 border-t-[#E63946] rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'contacts', label: 'Contacts', icon: <MessageSquare size={16} /> },
    { key: 'members', label: 'Members', icon: <Users size={16} /> },
    { key: 'services', label: 'Services', icon: <Dumbbell size={16} /> },
    { key: 'testimonials', label: 'Reviews', icon: <Star size={16} /> },
  ];

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  const statusColors: Record<string, string> = {
    new: 'bg-red-100 text-red-700',
    read: 'bg-yellow-100 text-yellow-700',
    replied: 'bg-green-100 text-green-700',
    active: 'bg-green-100 text-green-700',
    expired: 'bg-gray-100 text-gray-700',
    trial: 'bg-blue-100 text-blue-700',
  };

  return (
    <>
      {/* Header */}
      <section className="bg-[#0A0A0A] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#E63946]" />
                <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">
                  Admin Panel
                </span>
              </div>
              <h1
                className="font-display text-5xl md:text-7xl text-white leading-none tracking-tight"
                style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
              >
                MANAGE <span className="text-[#E63946]">VITAL</span>
              </h1>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSeed}
                disabled={seeding || seeded}
                className="flex items-center gap-2 bg-[#1C1C1E] hover:bg-[#2C2C2E] disabled:opacity-50 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors border border-white/10"
              >
                <Database size={14} />
                {seeded ? 'Seeded ✓' : seeding ? 'Seeding...' : 'Seed Database'}
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 border border-white/20 text-white hover:bg-white/10 px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
              >
                <LogOut size={14} />
                Logout
              </button>
            </div>
          </div>
          {seedMsg && (
            <p className="mt-4 text-sm text-green-400">{seedMsg}</p>
          )}
        </div>
      </section>

      {/* Tabs & Content */}
      <section className="py-8 bg-[#F5F5F5] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Tab Buttons */}
          <div className="flex flex-wrap gap-2 mb-8">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  activeTab === t.key
                    ? 'bg-[#E63946] text-white'
                    : 'bg-white text-[#0A0A0A] hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>

          {/* Contacts Tab */}
          {activeTab === 'contacts' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contacts.length === 0 ? (
                <div className="col-span-full bg-white rounded-2xl p-10 text-center">
                  <MessageSquare size={40} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500">No contact submissions yet</p>
                </div>
              ) : contacts.map(c => (
                <div key={c._id} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-[#0A0A0A]">{c.name}</h4>
                    <span className={`text-xs font-semibold uppercase px-2.5 py-1 rounded-full ${statusColors[c.status] || 'bg-gray-100 text-gray-600'}`}>
                      {c.status}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5 text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-2"><Phone size={13} /> {c.phone}</span>
                    {c.email && <span className="flex items-center gap-2"><Mail size={13} /> {c.email}</span>}
                    {c.interest && <span className="flex items-center gap-2"><ArrowRight size={13} /> {c.interest}</span>}
                  </div>
                  {c.message && <p className="text-sm text-gray-500 bg-[#F5F5F5] rounded-xl px-4 py-3 mb-3">{c.message}</p>}
                  <p className="text-xs text-gray-400 flex items-center gap-1"><Clock size={12} /> {formatDate(c.createdAt)}</p>
                </div>
              ))}
            </div>
          )}

          {/* Members Tab */}
          {activeTab === 'members' && (
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {members.length === 0 ? (
                <div className="p-10 text-center">
                  <Users size={40} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500">No membership records yet</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-[#F5F5F5] text-left">
                      <tr>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-widest text-gray-500">Name</th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-widest text-gray-500">Email</th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-widest text-gray-500">Plan</th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-widest text-gray-500">Status</th>
                        <th className="px-6 py-3 text-xs font-semibold uppercase tracking-widest text-gray-500">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {members.map(m => (
                        <tr key={m._id} className="hover:bg-[#F5F5F5] transition-colors">
                          <td className="px-6 py-4 font-medium">{m.userId?.name || 'N/A'}</td>
                          <td className="px-6 py-4 text-gray-600">{m.userId?.email || 'N/A'}</td>
                          <td className="px-6 py-4 capitalize">{m.plan}</td>
                          <td className="px-6 py-4">
                            <span className={`text-xs font-semibold uppercase px-2.5 py-1 rounded-full ${statusColors[m.status] || ''}`}>{m.status}</span>
                          </td>
                          <td className="px-6 py-4 text-gray-500">{formatDate(m.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Services Tab */}
          {activeTab === 'services' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.length === 0 ? (
                <div className="col-span-full bg-white rounded-2xl p-10 text-center">
                  <Dumbbell size={40} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500">No services yet — click &quot;Seed Database&quot; to populate</p>
                </div>
              ) : services.map(s => (
                <div key={s._id} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 bg-[#E63946]/10 rounded-xl flex items-center justify-center text-[#E63946] mb-4">
                    <Dumbbell size={20} />
                  </div>
                  <h4
                    className="font-display text-xl text-[#0A0A0A] mb-2"
                    style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}
                  >
                    {s.name}
                  </h4>
                  <p className="text-sm text-gray-500">{s.description}</p>
                  <p className="text-xs text-gray-400 mt-3">Icon: {s.icon} · Order: {s.order}</p>
                </div>
              ))}
            </div>
          )}

          {/* Testimonials Tab */}
          {activeTab === 'testimonials' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {testimonials.length === 0 ? (
                <div className="col-span-full bg-white rounded-2xl p-10 text-center">
                  <Star size={40} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500">No testimonials yet — click &quot;Seed Database&quot; to populate</p>
                </div>
              ) : testimonials.map(t => (
                <div key={t._id} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-[#E63946] text-[#E63946]" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">&ldquo;{t.content}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#E63946]/10 flex items-center justify-center text-[#E63946] text-xs font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <span className="text-sm font-medium text-[#0A0A0A]">{t.name}</span>
                      <p className="text-xs text-gray-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
