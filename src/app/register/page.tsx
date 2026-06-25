'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { UserPlus, CheckCircle } from 'lucide-react';

export default function RegisterPage() {
  const [fields, setFields] = React.useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
  });
  const [state, setState] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = React.useState('');

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState('loading');
    setError('');

    if (fields.password.length < 6) {
      setState('error');
      setError('Password must be at least 6 characters');
      return;
    }

    if (fields.password !== fields.confirmPassword) {
      setState('error');
      setError('Passwords do not match');
      return;
    }

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          phone: fields.phone,
          password: fields.password,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');

      setState('success');
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 2500);
    } catch (err) {
      setState('error');
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  return (
    <>
      {/* Hero Header */}
      <section className="relative bg-[#0A0A0A] py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gym-floor.png"
            alt="Vital Fitness Studio"
            fill
            priority
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 to-[#0A0A0A]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#E63946]" />
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">
              Join Us
            </span>
          </div>
          <h1
            className="font-display text-6xl md:text-8xl text-white leading-none tracking-tight"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
          >
            CREATE<br />
            <span className="text-[#E63946]">ACCOUNT</span>
          </h1>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-24 bg-white">
        <div className="max-w-lg mx-auto px-6">
          <div className="bg-[#F5F5F5] rounded-2xl p-8 md:p-10">
            {state === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center py-8">
                <div className="w-16 h-16 bg-[#E63946]/10 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle size={32} className="text-[#E63946]" />
                </div>
                <h3
                  className="font-display text-4xl text-[#0A0A0A] mb-3"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
                >
                  REGISTRATION SUCCESSFUL!
                </h3>
                <p className="text-gray-500 text-base max-w-sm">
                  A confirmation email has been sent to your email address. Redirecting to your dashboard...
                </p>
                <div className="mt-4">
                  <span className="w-5 h-5 border-2 border-[#E63946]/30 border-t-[#E63946] rounded-full animate-spin inline-block" />
                </div>
              </div>
            ) : (
              <>
                <h2
                  className="font-display text-3xl text-[#0A0A0A] mb-8 text-center"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
                >
                  START YOUR FITNESS JOURNEY
                </h2>

                <form onSubmit={onSubmit} className="flex flex-col gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
                      Full Name <span className="text-[#E63946]">*</span>
                    </label>
                    <input
                      id="name" name="name" type="text" required
                      value={fields.name} onChange={onChange}
                      placeholder="Your full name"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
                        Email <span className="text-[#E63946]">*</span>
                      </label>
                      <input
                        id="email" name="email" type="email" required
                        value={fields.email} onChange={onChange}
                        placeholder="you@email.com"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
                        Phone
                      </label>
                      <input
                        id="phone" name="phone" type="tel"
                        value={fields.phone} onChange={onChange}
                        placeholder="Your mobile number"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
                        Password <span className="text-[#E63946]">*</span>
                      </label>
                      <input
                        id="password" name="password" type="password" required
                        value={fields.password} onChange={onChange}
                        placeholder="Min. 6 characters"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="confirmPassword" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
                        Confirm Password <span className="text-[#E63946]">*</span>
                      </label>
                      <input
                        id="confirmPassword" name="confirmPassword" type="password" required
                        value={fields.confirmPassword} onChange={onChange}
                        placeholder="Repeat password"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition bg-white"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={state === 'loading'}
                    className="flex items-center justify-center gap-2 bg-[#E63946] hover:bg-[#c62836] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-8 py-4 rounded-full transition-colors text-sm w-full"
                  >
                    {state === 'loading' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        <UserPlus size={15} />
                        Create Account
                      </>
                    )}
                  </button>
                </form>

                <p className="text-center text-sm text-gray-500 mt-6">
                  Already have an account?{' '}
                  <Link href="/login" className="text-[#E63946] font-semibold hover:underline">
                    Login here
                  </Link>
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
