'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Clock, MapPin, Star, ChevronRight, Dumbbell,
  Users, Zap, Heart, Shield, ArrowRight
} from 'lucide-react';

/* ─── HERO ─── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0A0A]">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/gym-floor.png"
          alt="Vital Fitness Studio interior"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
      </div>

      {/* Red accent line */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#E63946]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full py-24">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#E63946]" />
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">
              Perambur, Chennai
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display text-6xl md:text-8xl lg:text-9xl text-white leading-none tracking-tight mb-6"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
          >
            TRAIN<br />
            <span className="text-[#E63946]">WITHOUT</span><br />
            LIMITS
          </h1>

          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
            Chennai's 24/7 fitness studio with modern equipment, expert trainers, and a community that pushes you further.
          </p>

          {/* Badges */}
          <div className="flex flex-wrap gap-4 mb-10">
            {[
              { icon: <Clock size={14} />, label: 'Open 24/7' },
              { icon: <MapPin size={14} />, label: 'Perambur' },
              { icon: <Star size={14} />, label: '4.4★ Rated' },
            ].map(b => (
              <div
                key={b.label}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 text-white text-sm"
              >
                {b.icon}
                <span>{b.label}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="flex items-center gap-2 bg-[#E63946] hover:bg-[#c62836] text-white px-8 py-4 rounded-full font-semibold text-base transition-all hover:shadow-lg hover:shadow-[#E63946]/30"
            >
              Get Started
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/about"
              className="flex items-center gap-2 border border-white/30 hover:border-white text-white px-8 py-4 rounded-full font-medium text-base transition-all"
            >
              Learn More
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <div className="w-px h-12 bg-white/20 animate-pulse" />
        <span className="text-xs uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  );
}

/* ─── STATS ─── */
function Stats() {
  const stats = [
    { value: '24/7', label: 'Always Open' },
    { value: '500+', label: 'Active Members' },
    { value: '4.4★', label: 'Google Rating' },
    { value: '3+', label: 'Years Strong' },
  ];
  return (
    <section className="bg-[#E63946]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 divide-x divide-red-500/40">
        {stats.map(s => (
          <div key={s.value} className="py-10 px-6 text-center text-white">
            <div
              className="font-display text-4xl md:text-5xl font-800 leading-none"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
            >
              {s.value}
            </div>
            <div className="text-red-100 text-sm mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── ABOUT SNIPPET ─── */
function AboutSnippet() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/gym-class.png"
                alt="Group training at Vital Fitness"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-6 bg-[#0A0A0A] text-white rounded-xl p-5 shadow-xl">
              <div
                className="font-display text-4xl font-800 text-[#E63946]"
                style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
              >
                24/7
              </div>
              <div className="text-gray-300 text-xs mt-1">No lock-out hours</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#E63946]" />
              <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">About Us</span>
            </div>
            <h2
              className="font-display text-5xl md:text-6xl text-[#0A0A0A] leading-none tracking-tight mb-6"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
            >
              MORE THAN<br />A GYM
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              Vital Fitness Studio was built for people who are serious about results. Located in the heart of Perambur, we've created a space where modern equipment meets genuine coaching — open every hour of every day.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              Whether you're just starting out or training for your next personal best, our facility and community are here to support every step.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[#E63946] font-semibold hover:gap-4 transition-all"
            >
              Our full story <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SERVICES ─── */
function Services() {
  const services = [
    { icon: <Dumbbell size={24} />, title: 'Strength Training', desc: 'Full range of free weights, barbells, and cable machines for progressive overload.' },
    { icon: <Zap size={24} />, title: 'Cardio Zone', desc: 'High-performance treadmills, bikes, and ellipticals for endurance work.' },
    { icon: <Users size={24} />, title: 'Group Classes', desc: 'High-energy sessions led by certified trainers to keep you motivated.' },
    { icon: <Heart size={24} />, title: 'Personal Training', desc: 'One-on-one coaching with customised programs built around your goals.' },
    { icon: <Shield size={24} />, title: 'Clean Facility', desc: 'Sanitised equipment, modern changing rooms, and a maintained training floor.' },
    { icon: <Clock size={24} />, title: '24/7 Access', desc: 'Train on your schedule — early morning, late night, or anything in between.' },
  ];
  return (
    <section className="py-24 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#E63946]" />
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">What We Offer</span>
            <div className="h-px w-8 bg-[#E63946]" />
          </div>
          <h2
            className="font-display text-5xl md:text-6xl text-[#0A0A0A] leading-none tracking-tight"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
          >
            SERVICES &amp; FACILITIES
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 hover:shadow-md transition-all group border border-transparent hover:border-[#E63946]/10"
            >
              <div className="w-12 h-12 bg-[#E63946]/10 rounded-xl flex items-center justify-center text-[#E63946] mb-5 group-hover:bg-[#E63946] group-hover:text-white transition-all">
                {s.icon}
              </div>
              <h3
                className="font-display text-2xl text-[#0A0A0A] mb-2"
                style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}
              >
                {s.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── GALLERY ─── */
function Gallery() {
  const imgs = [
    { src: '/images/gym-floor.png', alt: 'Strength floor' },
    { src: '/images/gym-class.png', alt: 'Training area' },
    { src: '/images/gym-wall.png', alt: 'Studio corner' },
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#E63946]" />
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">The Space</span>
            <div className="h-px w-8 bg-[#E63946]" />
          </div>
          <h2
            className="font-display text-5xl md:text-6xl text-[#0A0A0A] leading-none tracking-tight"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
          >
            INSIDE VITAL
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {imgs.map((img, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden ${i === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square'}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-[#0A0A0A]/10 hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PRICING ─── */
function Pricing() {
  const plans = [
    {
      name: 'Monthly',
      price: 'Ask Us',
      tag: 'Flexible',
      perks: ['Full facility access', '24/7 entry', 'Group classes', 'Locker room'],
      highlight: false,
    },
    {
      name: 'Quarterly',
      price: 'Best Value',
      tag: 'Popular',
      perks: ['Everything in Monthly', 'Priority class booking', '1 free PT session', 'Progress check-in'],
      highlight: true,
    },
    {
      name: 'Annual',
      price: 'Call Us',
      tag: 'Committed',
      perks: ['Everything in Quarterly', 'Nutrition guidance', 'Dedicated trainer', 'Guest passes (4/yr)'],
      highlight: false,
    },
  ];
  return (
    <section className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#E63946]" />
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">Membership</span>
            <div className="h-px w-8 bg-[#E63946]" />
          </div>
          <h2
            className="font-display text-5xl md:text-6xl text-white leading-none tracking-tight"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
          >
            SIMPLE PLANS
          </h2>
          <p className="text-gray-400 text-base mt-4">Call us for current pricing — we'll find the right plan for you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl p-8 flex flex-col ${
                p.highlight
                  ? 'bg-[#E63946] text-white'
                  : 'bg-[#1C1C1E] text-white border border-white/5'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className={`font-display text-3xl`}
                  style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
                >
                  {p.name}
                </span>
                <span
                  className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full ${
                    p.highlight ? 'bg-white/20 text-white' : 'bg-white/10 text-gray-300'
                  }`}
                >
                  {p.tag}
                </span>
              </div>
              <div
                className={`font-display text-4xl mb-6 ${p.highlight ? 'text-white' : 'text-[#E63946]'}`}
                style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
              >
                {p.price}
              </div>
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {p.perks.map(perk => (
                  <li key={perk} className={`flex items-start gap-2 text-sm ${p.highlight ? 'text-red-100' : 'text-gray-400'}`}>
                    <span className="mt-0.5 text-current">✓</span>
                    {perk}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`text-center py-3 rounded-full font-semibold text-sm transition-all ${
                  p.highlight
                    ? 'bg-white text-[#E63946] hover:bg-red-50'
                    : 'border border-white/20 text-white hover:bg-white/10'
                }`}
              >
                Enquire Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */
function Testimonials() {
  const reviews = [
    { text: "Great customer service and clean workout area. The equipment is always maintained and staff are super helpful.", author: 'Member', stars: 5 },
    { text: "Clean, modern equipment, and friendly staff. I've been coming here for months and it never disappoints.", author: 'Regular Member', stars: 5 },
    { text: "Amazing place to workout. The best thing is it's 24/7 — I can train whenever I want without restrictions.", author: 'Night Trainer', stars: 5 },
  ];
  return (
    <section className="py-24 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#E63946]" />
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">Reviews</span>
            <div className="h-px w-8 bg-[#E63946]" />
          </div>
          <h2
            className="font-display text-5xl md:text-6xl text-[#0A0A0A] leading-none tracking-tight"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
          >
            WHAT MEMBERS SAY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Star key={j} size={14} className="fill-[#E63946] text-[#E63946]" />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-5">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#E63946]/10 flex items-center justify-center text-[#E63946] text-xs font-bold">
                  {r.author[0]}
                </div>
                <span className="text-sm font-medium text-[#0A0A0A]">{r.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA STRIP ─── */
function CtaStrip() {
  return (
    <section className="py-20 bg-[#E63946]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2
            className="font-display text-4xl md:text-5xl text-white leading-tight"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
          >
            READY TO START?
          </h2>
          <p className="text-red-100 text-base mt-2">Walk in anytime — we're open 24 hours.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <a
            href="tel:09840619829"
            className="bg-white text-[#E63946] font-semibold px-8 py-4 rounded-full text-base hover:bg-red-50 transition-colors"
          >
            Call 098406 19829
          </a>
          <Link
            href="/contact"
            className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-white/10 transition-colors"
          >
            Send a Message
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── PAGE ─── */
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutSnippet />
      <Services />
      <Gallery />
      <Pricing />
      <Testimonials />
      <CtaStrip />
    </>
  );
}
