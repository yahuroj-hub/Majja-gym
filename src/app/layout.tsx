'use client';
import './globals.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, LogIn, User as UserIcon } from 'lucide-react';

function Navbar() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const [user, setUser] = useState<{name: string; email: string; role: string} | null>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (data?.user) setUser(data.user); })
      .catch(() => {});
  }, []);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-[#E63946] rounded-sm flex items-center justify-center">
            <span className="text-white font-display font-800 text-lg leading-none" style={{fontFamily:'Barlow Condensed,sans-serif',fontWeight:800}}>V</span>
          </div>
          <span className="font-display font-700 text-xl tracking-tight text-[#0A0A0A]" style={{fontFamily:'Barlow Condensed,sans-serif',fontWeight:700}}>
            VITAL FITNESS
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${
                pathname === l.href
                  ? 'text-[#E63946]'
                  : 'text-[#0A0A0A] hover:text-[#E63946]'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="tel:09840619829"
          className="hidden md:flex items-center gap-2 bg-[#E63946] hover:bg-[#c62836] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
        >
          <Phone size={14} />
          Call Now
        </a>

        {user ? (
          <Link
            href={user.role === 'admin' ? '/admin' : '/dashboard'}
            className="hidden md:flex items-center gap-2 border border-[#E63946] text-[#E63946] hover:bg-[#E63946] hover:text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
          >
            <UserIcon size={14} />
            {user.role === 'admin' ? 'Admin' : 'Dashboard'}
          </Link>
        ) : (
          <Link
            href="/login"
            className="hidden md:flex items-center gap-2 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
          >
            <LogIn size={14} />
            Login
          </Link>
        )}

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-base font-medium ${
                pathname === l.href ? 'text-[#E63946]' : 'text-[#0A0A0A]'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:09840619829"
            className="flex items-center gap-2 bg-[#E63946] text-white px-5 py-2.5 rounded-full text-sm font-medium w-max"
          >
            <Phone size={14} />
            098406 19829
          </a>
          {user ? (
            <Link
              href={user.role === 'admin' ? '/admin' : '/dashboard'}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 border border-[#E63946] text-[#E63946] px-5 py-2.5 rounded-full text-sm font-medium w-max"
            >
              <UserIcon size={14} />
              {user.role === 'admin' ? 'Admin Panel' : 'Dashboard'}
            </Link>
          ) : (
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 border border-[#0A0A0A] text-[#0A0A0A] px-5 py-2.5 rounded-full text-sm font-medium w-max"
            >
              <LogIn size={14} />
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#E63946] rounded-sm flex items-center justify-center">
                <span className="text-white font-display text-lg font-bold">V</span>
              </div>
              <span className="font-display font-700 text-xl tracking-tight" style={{fontFamily:'Barlow Condensed,sans-serif',fontWeight:700}}>
                VITAL FITNESS STUDIO
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Chennai's premier 24/7 fitness studio in Perambur, equipped with modern machines and a welcoming community.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[['/', 'Home'], ['/about', 'About'], ['/contact', 'Contact Us'], ['/login', 'Login'], ['/register', 'Register']].map(([href, label]) => (
                <Link key={href} href={href} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">Find Us</h4>
            <address className="not-italic text-gray-400 text-sm leading-relaxed">
              No.4/2, Paper Mills Rd,<br />
              Chelliamman Colony, Peravallur,<br />
              Perambur, Chennai – 600082
            </address>
            <a href="tel:09840619829" className="mt-3 inline-block text-[#E63946] text-sm font-medium hover:underline">
              098406 19829
            </a>
            <p className="mt-2 text-gray-500 text-xs">Open 24 hours · 7 days a week</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Vital Fitness Studio. All rights reserved.</p>
          <a
            href="https://www.facebook.com/61564919845030"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Vital Fitness Studio – 24/7 Gym in Perambur, Chennai</title>
        <meta name="description" content="Vital Fitness Studio – Chennai's modern 24/7 gym in Perambur with premium equipment, group classes, and personal training." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
