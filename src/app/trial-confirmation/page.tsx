import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, MessageSquare } from 'lucide-react';
import ConversionTracker from '@/components/shared/ConversionTracker';
import { company } from '@/data/company';

export const metadata: Metadata = {
  title: 'Free Trial Request Confirmed | HackifyPro',
  description: 'Your free trial request has been registered with the HackifyPro engineering team.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function TrialConfirmationPage() {
  return (
    <div className="min-h-screen bg-[#080B12] text-[#E8EDF5] pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-xl w-full bg-[#0F1624] border border-[#1E293B] rounded-2xl p-8 shadow-2xl">
        <div className="w-14 h-14 rounded-2xl bg-[#00E676]/10 border border-[#00E676]/30 flex items-center justify-center text-[#00E676] mb-6">
          <CheckCircle2 className="w-7 h-7" />
        </div>

        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00E676]">
          Trial Booking Confirmed
        </span>

        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mt-2 mb-3">
          Your Free Trial Request is Confirmed
        </h1>

        <p className="text-sm text-[#9AA3B8] leading-relaxed mb-6">
          Thank you for requesting a software trial with HackifyPro. Our engineering team has received your booking and will send your trial access details and onboarding steps to your email shortly.
        </p>

        <Suspense fallback={<div className="text-xs text-[#9AA3B8]">Loading confirmation details...</div>}>
          <ConversionTracker type="trial" title="Free trial request" />
        </Suspense>

        <div className="mt-8 pt-6 border-t border-[#1E293B] space-y-4">
          <div className="text-xs text-[#9AA3B8] flex items-center justify-between">
            <span>Prefer faster onboarding?</span>
            <a
              href={company.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00E676] hover:underline flex items-center font-mono"
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1" />
              Message on WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <Link
              href="/portfolio"
              className="w-full py-3 rounded-xl border border-[#1E293B] text-center text-xs font-mono text-white hover:bg-[#141D30] transition-colors"
            >
              Explore More Projects
            </Link>
            <Link
              href="/"
              className="w-full py-3 rounded-xl bg-[#00E676] text-[#080B12] text-center text-xs font-mono font-bold hover:opacity-90 transition-opacity flex items-center justify-center space-x-1"
            >
              <span>Return Home</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
