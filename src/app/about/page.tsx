import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'About – Vital Fitness Studio',
  description: 'Learn about Vital Fitness Studio in Perambur, Chennai — our story, facilities, and the team behind it.',
};

function PageHeader() {
  return (
    <section className="relative bg-[#0A0A0A] py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/gym-floor.png"
          alt="Vital Fitness interior"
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
          <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">Our Story</span>
        </div>
        <h1
          className="font-display text-6xl md:text-8xl text-white leading-none tracking-tight"
          style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
        >
          ABOUT VITAL<br />
          <span className="text-[#E63946]">FITNESS</span>
        </h1>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2
            className="font-display text-5xl text-[#0A0A0A] leading-none tracking-tight mb-6"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
          >
            BUILT FOR RESULTS,<br />OPEN FOR EVERYONE
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            Vital Fitness Studio was founded with one vision: give Chennai a gym that combines serious equipment with a genuinely welcoming atmosphere. No intimidation, no locked hours — just a clean, well-maintained space where anyone can make real progress.
          </p>
          <p className="text-gray-600 text-base leading-relaxed mb-4">
            Located on Paper Mills Road in Perambur, we serve members from across Chennai's north side — from beginners taking their first steps to seasoned athletes maintaining peak condition.
          </p>
          <p className="text-gray-600 text-base leading-relaxed mb-8">
            Our 24/7 model means your workout fits your life, not the other way around. Early riser or night owl — the doors are always open.
          </p>
          <ul className="flex flex-col gap-3">
            {[
              'Modern, well-maintained equipment',
              'Clean locker rooms and training floor',
              'Experienced, approachable trainers',
              'Welcoming community of members',
              'Flexible membership options',
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                <CheckCircle2 size={16} className="text-[#E63946] mt-0.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden">
            <Image
              src="/images/gym-class.png"
              alt="Training floor at Vital Fitness"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-[#E63946] text-white rounded-xl p-6 shadow-xl">
            <div
              className="font-display text-5xl font-800 leading-none"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
            >
              500+
            </div>
            <div className="text-red-100 text-sm mt-1">Active Members</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FacilityGrid() {
  return (
    <section className="py-24 bg-[#F5F5F5]">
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
            OUR FACILITY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative rounded-2xl overflow-hidden aspect-square">
            <Image
              src="/images/gym-floor.png"
              alt="Strength floor"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
              sizes="33vw"
            />
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-square">
            <Image
              src="/images/gym-class.png"
              alt="Group training area"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
              sizes="33vw"
            />
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-square">
            <Image
              src="/images/gym-wall.png"
              alt="Studio interior"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
              sizes="33vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#E63946]" />
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">Find Us</span>
          </div>
          <h2
            className="font-display text-5xl text-[#0A0A0A] leading-none tracking-tight mb-8"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
          >
            COME VISIT
          </h2>
          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#E63946]/10 rounded-xl flex items-center justify-center text-[#E63946] shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <div className="font-semibold text-[#0A0A0A] text-sm mb-0.5">Address</div>
                <address className="not-italic text-gray-600 text-sm leading-relaxed">
                  No.4/2, Paper Mills Rd,<br />
                  Chelliamman Colony, Peravallur,<br />
                  Perambur, Chennai – 600082
                </address>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#E63946]/10 rounded-xl flex items-center justify-center text-[#E63946] shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <div className="font-semibold text-[#0A0A0A] text-sm mb-0.5">Phone</div>
                <a href="tel:09840619829" className="text-[#E63946] text-sm hover:underline">098406 19829</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#E63946]/10 rounded-xl flex items-center justify-center text-[#E63946] shrink-0">
                <Clock size={18} />
              </div>
              <div>
                <div className="font-semibold text-[#0A0A0A] text-sm mb-0.5">Hours</div>
                <p className="text-gray-600 text-sm">Open 24 hours · 7 days a week</p>
              </div>
            </div>
          </div>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c62836] text-white px-8 py-4 rounded-full font-semibold text-sm transition-colors"
          >
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>

        {/* Map embed */}
        <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm aspect-[4/3] lg:aspect-auto lg:h-[420px]">
          <iframe
            title="Vital Fitness Studio location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.2635939!2d80.2383!3d13.1120!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265c52b63d8e3%3A0x2d0fbc34de281db6!2sVital%20Fitness%20Studio!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader />
      <Story />
      <FacilityGrid />
      <Location />

      {/* Join CTA */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#E63946]" />
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">
              Join Us
            </span>
            <div className="h-px w-8 bg-[#E63946]" />
          </div>
          <h2
            className="font-display text-5xl md:text-7xl text-white leading-none tracking-tight mb-6"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
          >
            READY TO START YOUR<br />
            <span className="text-[#E63946]">FITNESS JOURNEY?</span>
          </h2>
          <p className="text-gray-400 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Create your free account today and take the first step. Browse our memberships,
            book a tour, or connect with a trainer — all from your personal dashboard.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c62836] text-white px-8 py-4 rounded-full font-semibold text-sm transition-colors"
            >
              Create Free Account <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-full font-semibold text-sm transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
