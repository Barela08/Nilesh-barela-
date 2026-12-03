'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Send, Loader2, AlertCircle, ShieldCheck } from 'lucide-react';
import { getVisitorId } from '@/components/shared/VisitorTracker';

const AGENCY_SERVICES = [
  'Website Development',
  'Android & iOS App Development',
  'Custom Software Development',
  'Restaurant Management Systems',
  'QR Menu Management Systems',
  'ERP & CRM Development',
  'Business Automation',
  'E-commerce Development',
  'AI-Powered Business Solutions',
  'Portfolio & Business Websites',
];

export default function EnquiryForm({ defaultService }: { defaultService?: string } = {}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const initialService =
    (defaultService &&
      AGENCY_SERVICES.find((s) =>
        s.toLowerCase().includes(defaultService.replace(/-/g, ' ').toLowerCase())
      )) ||
    'Website Development';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interestedService: initialService,
    message: '',
    privacyConsent: false,
    hp_website_trap: '',
  });

  useEffect(() => {
    const projectParam = searchParams.get('project');
    const serviceParam = searchParams.get('service');

    if (projectParam) {
      setFormData((prev) => ({
        ...prev,
        interestedService: prev.interestedService,
        message: prev.message || `I would like to request a similar project to: ${projectParam}.`,
      }));
    }
    if (serviceParam) {
      const matched = AGENCY_SERVICES.find(
        (s) => s.toLowerCase().includes(serviceParam.toLowerCase().replace(/-/g, ' '))
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, interestedService: matched }));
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
      setError('Please confirm your consent to our Privacy Policy before submitting.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          interestedService: formData.interestedService,
          message: formData.message,
          dpdpConsent: formData.privacyConsent,
          hp_website_trap: formData.hp_website_trap,
          visitorId: getVisitorId(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry.');
      }

      router.push(`/enquiry-confirmation?id=${encodeURIComponent(data.id)}`);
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
          <label htmlFor="enq-name" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            name="name"
            required
            placeholder="Your full name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="enq-email" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Email Address *
          </label>
          <input
            id="enq-email"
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
          <label htmlFor="enq-service" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Service Required *
          </label>
          <select
            id="enq-service"
            name="interestedService"
            required
            value={formData.interestedService}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
          >
            {AGENCY_SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Phone / WhatsApp <span className="text-[#64748B]">(Optional)</span>
          </label>
          <input
            id="enq-phone"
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
        <label htmlFor="enq-message" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
          Short Project Description *
        </label>
        <textarea
          id="enq-message"
          name="message"
          required
          rows={4}
          placeholder="Tell us what you want to build, key features needed, or any questions..."
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors resize-none"
        />
      </div>

      <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-[#080B12]/70 border border-[#1E293B]">
        <input
          type="checkbox"
          id="enq-consent"
          name="privacyConsent"
          required
          checked={formData.privacyConsent}
          onChange={handleChange}
          className="mt-0.5 rounded bg-[#080B12] border-[#1E293B] text-[#00E676] focus:ring-0"
        />
        <label htmlFor="enq-consent" className="text-xs text-[#9AA3B8] leading-relaxed cursor-pointer">
          I agree to the{' '}
          <Link href="/privacy-policy" className="text-[#00E676] hover:underline">
            Privacy Policy
          </Link>{' '}
          and consent to HackifyPro contacting me regarding this enquiry.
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
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send Project Enquiry</span>
          </>
        )}
      </button>

      <div className="flex items-center justify-center space-x-2 text-[11px] text-[#64748B]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#00E676]" />
        <span>Fast response from the HackifyPro engineering team. No spam.</span>
      </div>
    </form>
  );
}
