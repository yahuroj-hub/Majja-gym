'use client';
import React from 'react';
import Image from 'next/image';
import { Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

/* ─── ANTIGRAVITY CONFIG ─────────────────────────────────────────────────────
   Replace ANTIGRAVITY_ENDPOINT with your actual Antigravity form endpoint URL.
   Example: https://api.antigravity.io/forms/YOUR_FORM_ID
   ─────────────────────────────────────────────────────────────────────────── */
const ANTIGRAVITY_ENDPOINT = '/api/contact';

type FormState = 'idle' | 'loading' | 'success' | 'error';

function ContactForm() {
  const [state, setState] = React.useState<FormState>('idle');
  const [error, setError] = React.useState('');

  const [fields, setFields] = React.useState({
    name: '',
    phone: '',
    email: '',
    interest: '',
    message: '',
  });

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState('loading');
    setError('');

    try {
      const res = await fetch(ANTIGRAVITY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fields,
          source: 'Vital Fitness Studio Website',
          submitted_at: new Date().toISOString(),
        }),
      });

      if (!res.ok) throw new Error('Submission failed');
      setState('success');
      setFields({ name: '', phone: '', email: '', interest: '', message: '' });
    } catch {
      setState('error');
      setError('Something went wrong. Please call us directly at 098406 19829.');
    }
  }

  if (state === 'success') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-6">
        <div className="w-16 h-16 bg-[#E63946]/10 rounded-full flex items-center justify-center mb-5">
          <CheckCircle size={32} className="text-[#E63946]" />
        </div>
        <h3
          className="font-display text-4xl text-[#0A0A0A] mb-3"
          style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
        >
          MESSAGE SENT!
        </h3>
        <p className="text-gray-500 text-base max-w-sm">
          We'll get back to you shortly. You can also call us at{' '}
          <a href="tel:09840619829" className="text-[#E63946] font-medium">098406 19829</a>.
        </p>
        <button
          onClick={() => setState('idle')}
          className="mt-6 text-sm text-gray-400 hover:text-[#E63946] transition-colors underline underline-offset-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
            Full Name <span className="text-[#E63946]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={fields.name}
            onChange={onChange}
            placeholder="Your name"
            className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
            Phone <span className="text-[#E63946]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={fields.phone}
            onChange={onChange}
            placeholder="Your mobile number"
            className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={fields.email}
          onChange={onChange}
          placeholder="you@email.com"
          className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition"
        />
      </div>

      <div>
        <label htmlFor="interest" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
          I'm interested in
        </label>
        <select
          id="interest"
          name="interest"
          value={fields.interest}
          onChange={onChange}
          className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition bg-white"
        >
          <option value="">Select an option</option>
          <option value="membership">Gym Membership</option>
          <option value="personal-training">Personal Training</option>
          <option value="group-classes">Group Classes</option>
          <option value="pricing">Pricing Info</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={fields.message}
          onChange={onChange}
          placeholder="Tell us how we can help..."
          className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder-gray-400 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946] transition resize-none"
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
        className="flex items-center justify-center gap-2 bg-[#E63946] hover:bg-[#c62836] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-8 py-4 rounded-full transition-colors text-sm"
      >
        {state === 'loading' ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={15} />
            Send Message
          </>
        )}
      </button>

      <p className="text-xs text-gray-400 text-center">
        We typically respond within a few hours. Or call us directly.
      </p>
    </form>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="relative bg-[#0A0A0A] py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/gym-class.png"
            alt="Contact Vital Fitness"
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
            <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">Get in Touch</span>
          </div>
          <h1
            className="font-display text-6xl md:text-8xl text-white leading-none tracking-tight"
            style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800 }}
          >
            CONTACT<br />
            <span className="text-[#E63946]">US</span>
          </h1>
        </div>
      </section>

      {/* Main grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* Left info panel */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#E63946]" />
                <span className="text-[#E63946] text-sm font-semibold uppercase tracking-widest">Details</span>
              </div>
              <h2
                className="font-display text-4xl text-[#0A0A0A] leading-none tracking-tight mb-4"
                style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
              >
                WE'D LOVE<br />TO HEAR FROM YOU
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                Walk in anytime, give us a call, or drop a message below. We'll match you with the right membership or program.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              {[
                {
                  icon: <MapPin size={18} />,
                  label: 'Address',
                  content: (
                    <address className="not-italic text-gray-600 text-sm leading-relaxed">
                      No.4/2, Paper Mills Rd,<br />
                      Chelliamman Colony, Peravallur,<br />
                      Perambur, Chennai – 600082
                    </address>
                  ),
                },
                {
                  icon: <Phone size={18} />,
                  label: 'Phone',
                  content: (
                    <a href="tel:09840619829" className="text-[#E63946] text-sm font-medium hover:underline">
                      098406 19829
                    </a>
                  ),
                },
                {
                  icon: <Clock size={18} />,
                  label: 'Hours',
                  content: <p className="text-gray-600 text-sm">Open 24 hours · 7 days a week</p>,
                },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#E63946]/10 rounded-xl flex items-center justify-center text-[#E63946] shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">{item.label}</div>
                    {item.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-gray-100 h-56">
              <iframe
                title="Vital Fitness Studio map"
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

          {/* Right form panel */}
          <div className="lg:col-span-3 bg-[#F5F5F5] rounded-2xl p-8 md:p-10">
            <h3
              className="font-display text-3xl text-[#0A0A0A] mb-8"
              style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}
            >
              SEND US A MESSAGE
            </h3>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
