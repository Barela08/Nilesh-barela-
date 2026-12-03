'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Rocket, Loader2, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { getVisitorId } from '@/components/shared/VisitorTracker';

export interface TrialProjectOption {
  id: string;
  slug: string;
  title: string;
  trialEnabled?: boolean;
  trialDuration?: string;
}

interface Props {
  projects: TrialProjectOption[];
  initialProjectId?: string;
  onSuccessInline?: (result: { id: string; projectTitle: string }) => void;
}

export default function FreeTrialForm({ projects, initialProjectId, onSuccessInline }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const trialProjects = projects.filter((p) => p.trialEnabled !== false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<{ id: string; projectTitle: string } | null>(null);

  const resolveInitialProject = () => {
    const queryProj = searchParams?.get('project');
    const target = initialProjectId || queryProj || '';
    const match = trialProjects.find(
      (p) => p.id === target || p.slug === target || p.title.toLowerCase() === target.toLowerCase()
    );
    return match || trialProjects[0] || null;
  };

  const firstProject = resolveInitialProject();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectId: firstProject?.id || '',
    privacyConsent: false,
    hp_website_trap: '',
  });

  useEffect(() => {
    if (initialProjectId) {
      const match = trialProjects.find(
        (p) => p.id === initialProjectId || p.slug === initialProjectId
      );
      if (match) {
        setFormData((prev) => ({ ...prev, projectId: match.id }));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialProjectId]);

  const selectedProject = trialProjects.find((p) => p.id === formData.projectId) || trialProjects[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.privacyConsent) {
      setError('Please confirm your consent to our Privacy Policy before booking a free trial.');
      return;
    }

    if (!selectedProject) {
      setError('No trial-enabled project is currently selected.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/trials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          projectId: selectedProject.id,
          projectSlug: selectedProject.slug,
          projectTitle: selectedProject.title,
          dpdpConsent: formData.privacyConsent,
          hp_website_trap: formData.hp_website_trap,
          visitorId: getVisitorId(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to book free trial.');
      }

      if (onSuccessInline) {
        const result = { id: data.id, projectTitle: data.projectTitle || selectedProject.title };
        setConfirmed(result);
        onSuccessInline(result);
        setLoading(false);
      } else {
        router.push(
          `/trial-confirmation?id=${encodeURIComponent(data.id)}&project=${encodeURIComponent(
            data.projectTitle || selectedProject.title
          )}`
        );
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (confirmed) {
    return (
      <div className="p-6 rounded-2xl bg-[#080B12] border border-[#00E676]/40 text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-[#00E676]/10 border border-[#00E676]/30 flex items-center justify-center text-[#00E676] mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-heading font-bold text-white">Free Trial Request Received</h3>
        <p className="text-sm text-[#9AA3B8]">
          Your free trial booking for <strong className="text-white">{confirmed.projectTitle}</strong> has been logged. Our team will share access details via email shortly.
        </p>
        <div className="p-3 rounded-lg bg-[#0F1624] border border-[#1E293B] text-xs font-mono text-[#38BDF8]">
          Reference ID: <strong className="text-white">{confirmed.id}</strong>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
          onChange={(e) => setFormData((prev) => ({ ...prev, hp_website_trap: e.target.value }))}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="trial-project" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
          Selected Project *
        </label>
        <select
          id="trial-project"
          name="projectId"
          required
          value={formData.projectId}
          onChange={(e) => setFormData((prev) => ({ ...prev, projectId: e.target.value }))}
          className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
        >
          {trialProjects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.title}
            </option>
          ))}
        </select>
        {selectedProject?.trialDuration && selectedProject.trialDuration.trim().length > 0 && (
          <p className="mt-1.5 text-xs font-mono text-[#38BDF8]">
            Configured Trial Access: {selectedProject.trialDuration}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="trial-name" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Your Name *
          </label>
          <input
            id="trial-name"
            type="text"
            name="name"
            required
            placeholder="Full name"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="trial-email" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
            Email Address *
          </label>
          <input
            id="trial-email"
            type="email"
            name="email"
            required
            placeholder="you@company.com"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="trial-phone" className="block text-xs font-mono text-[#9AA3B8] mb-1.5">
          Phone / WhatsApp <span className="text-[#64748B]">(Optional)</span>
        </label>
        <input
          id="trial-phone"
          type="tel"
          name="phone"
          placeholder="+91 9876543210"
          value={formData.phone}
          onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
          className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-white text-sm focus:border-[#00E676] focus:outline-none transition-colors"
        />
      </div>

      <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-[#080B12]/70 border border-[#1E293B]">
        <input
          type="checkbox"
          id="trial-consent"
          name="privacyConsent"
          required
          checked={formData.privacyConsent}
          onChange={(e) => setFormData((prev) => ({ ...prev, privacyConsent: e.target.checked }))}
          className="mt-0.5 rounded bg-[#080B12] border-[#1E293B] text-[#00E676] focus:ring-0"
        />
        <label htmlFor="trial-consent" className="text-xs text-[#9AA3B8] leading-relaxed cursor-pointer">
          I agree to the{' '}
          <Link href="/privacy-policy" className="text-[#00E676] hover:underline">
            Privacy Policy
          </Link>{' '}
          and consent to HackifyPro setting up my trial access and contacting me via email.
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
            <span>Booking Free Trial...</span>
          </>
        ) : (
          <>
            <Rocket className="w-4 h-4" />
            <span>Book Free Trial</span>
          </>
        )}
      </button>

      <div className="flex items-center justify-center space-x-2 text-[11px] text-[#64748B]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#00E676]" />
        <span>No credit card required. Instant confirmation reference.</span>
      </div>
    </form>
  );
}
