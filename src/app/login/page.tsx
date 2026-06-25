'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LogIn } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [state, setState] = React.useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = React.useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState('loading');
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Redirect based on role
      if (data.user?.role === 'admin') {
        window.location.href = '/admin';
      } else {
        window.location.href = '/dashboard';
      }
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
              Welcome Back
            </span>
          </div>
          <h1
            className="font-display text-6xl md:text-8xl text-white leading-none tracking-tight"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
          >
            MEMBER<br />
            <span className="text-[#E63946]">LOGIN</span>
          </h1>
        </div>
      </section>

      {/* Login Form */}
      <section className="py-24 bg-white">
        <div className="max-w-md mx-auto px-6">
          <div className="bg-[#F5F5F5] rounded-2xl p-8 md:p-10">
            <h2
              className="font-display text-3xl text-[#0A0A0A] mb-8 text-center"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
            >
              SIGN IN TO YOUR ACCOUNT
            </h2>

            <form onSubmit={onSubmit} className="flex flex-col gap-5">
              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
                  Email <span className="text-[#E63946]">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition bg-white"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
                  Password <span className="text-[#E63946]">*</span>
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Your password"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition bg-white"
                />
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
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn size={15} />
                    Sign In
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-[#E63946] font-semibold hover:underline">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
