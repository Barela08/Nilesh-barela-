'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Clock, CheckCircle2, Loader2, AlertCircle, ShieldCheck } from 'lucide-react';
import { getVisitorId } from '@/components/shared/VisitorTracker';

const TIME_SLOTS = [
  '10:00 AM IST',
  '11:00 AM IST',
  '12:00 PM IST',
  '02:00 PM IST',
  '03:30 PM IST',
  '05:00 PM IST',
  '06:30 PM IST',
];

const MEETING_PURPOSES = [
  'Website Development Consultation',
  'Android & iOS App Discovery',
  'Restaurant Management & QR Menu Demo',
  'Custom Software / ERP & CRM Architecture',
  'Business Automation & AI Workflows',
  'E-commerce Development',
  'General Technical Consultation',
];

export default function AppointmentForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceRequired: 'Website Development Consultation',
    preferredDate: '',
    preferredTime: '11:00 AM IST',
    projectDescription: '',
    privacyConsent: false,
    hp_website_trap: '',
  });

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    const projectParam = searchParams.get('project');

    if (projectParam) {
      setFormData((prev) => ({
        ...prev,
        projectDescription: prev.projectDescription || `Consultation regarding ${projectParam}`,
      }));
    } else if (serviceParam) {
      const normalized = serviceParam.replace(/-/g, ' ');
      const matched = MEETING_PURPOSES.find((p) =>
        p.toLowerCase().includes(normalized.toLowerCase().split(' ')[0])
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, serviceRequired: matched }));
      }
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.privacyConsent) {
      setError('Please confirm your consent to our Privacy Policy before booking.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone || undefined,
          serviceRequired: formData.serviceRequired,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          projectDescription: formData.projectDescription,
          dpdpConsent: formData.privacyConsent,
          hp_website_trap: formData.hp_website_trap,
          visitorId: getVisitorId(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to schedule appointment.');
      }

      router.push(`/appointment-confirmation?id=${encodeURIComponent(data.id)}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="hp_website_trap"
          value={formData.hp_website_trap}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="apt-name" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Your Name *
          </label>
          <input
            id="apt-name"
            type="text"
            name="fullName"
            required
            placeholder="Full name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="apt-email" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Email Address *
          </label>
          <input
            id="apt-email"
            type="email"
            name="email"
            required
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="apt-date" className="block text-xs font-mono text-[#9AA3B8] mb-1.5 flex items-center space-x-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#00E676]" />
            <span>Preferred Date *</span>
          </label>
          <input
            id="apt-date"
            type="date"
            name="preferredDate"
            min={today}
            required
            value={formData.preferredDate}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors [color-scheme:dark]"
          />
        </div>
        <div>
          <label htmlFor="apt-time" className="block text-xs font-mono text-[#9AA3B8] mb-1.5 flex items-center space-x-1.5">
            <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Preferred Time *</span>
          </label>
          <select
            id="apt-time"
            name="preferredTime"
            required
            value={formData.preferredTime}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="apt-purpose" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Consultation Topic *
          </label>
          <select
            id="apt-purpose"
            name="serviceRequired"
            required
            value={formData.serviceRequired}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
          >
            {MEETING_PURPOSES.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="apt-phone" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Phone / WhatsApp <span className="text-[#64748B]">(Optional)</span>
          </label>
          <input
            id="apt-phone"
            type="tel"
            name="phone"
            placeholder="+91 9876543210"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="apt-desc" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
          Purpose of Meeting *
        </label>
        <textarea
          id="apt-desc"
          name="projectDescription"
          required
          rows={3}
          placeholder="Briefly share what you would like to discuss during our call..."
          value={formData.projectDescription}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors resize-none"
        />
      </div>

      <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-[#080B12]/70 border border-[#1E293B]">
        <input
          type="checkbox"
          id="apt-consent"
          name="privacyConsent"
          required
          checked={formData.privacyConsent}
          onChange={handleChange}
          className="mt-0.5 rounded bg-[#080B12] border-[#1E293B] text-[#00E676] focus:ring-0"
        />
        <label htmlFor="apt-consent" className="text-xs text-[#9AA3B8] leading-relaxed cursor-pointer">
          I agree to the{' '}
          <Link href="/privacy-policy" className="text-[#00E676] hover:underline">
            Privacy Policy
          </Link>{' '}
          and consent to HackifyPro scheduling and contacting me about this consultation.
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 px-6 rounded-xl bg-[#00E676] text-[#080B12] font-mono font-bold text-sm uppercase tracking-wider hover:bg-[#00d66d] transition-colors flex items-center justify-center space-x-2 disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Confirming Slot...</span>
          </>
        ) : (
          <>
            <CheckCircle2 className="w-4 h-4" />
            <span>Book Free Consultation</span>
          </>
        )}
      </button>

      <div className="flex items-center justify-center space-x-2 text-[11px] text-[#64748B]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#00E676]" />
        <span>Zero obligation technical discovery call with HackifyPro.</span>
      </div>
    </form>
  );
}
