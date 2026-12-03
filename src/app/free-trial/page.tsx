import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Rocket, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { dbProjects } from '@/lib/db';
import FreeTrialForm from '@/components/forms/FreeTrialForm';
import { company } from '@/data/company';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Book a Free Software Trial | HackifyPro Nashik',
  description:
    'Book a hands-on free trial for HackifyPro software products including Restaurant QR Menu Platform, RESTO OS, EliteDrive Car Rental, School Management, and custom business systems.',
  alternates: {
    canonical: `${company.websiteUrl}/free-trial`,
  },
};

export default function FreeTrialPage() {
  const projects = dbProjects.getPublished();
  const trialProjects = projects.filter((p) => p.trialEnabled !== false);

  return (
    <div className="bg-[#080B12] text-[#E8EDF5] min-h-screen pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00E676]">
              Hands-On Evaluation
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-tight">
              Book a Free Trial for HackifyPro Software
            </h1>
            <p className="text-sm sm:text-base text-[#9AA3B8] leading-relaxed">
              Test our restaurant QR menu systems, POS suites, rental platforms, school portals, and business automation tools directly with your team before deciding on customization or deployment.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Direct onboarding support from the HackifyPro engineering team',
                'Guided walkthrough tailored to your business operations',
                'No credit card or long-term commitment required',
                'Optional customization estimate after evaluation',
              ].map((item) => (
                <div key={item} className="flex items-start space-x-2.5 text-sm text-[#E8EDF5]">
                  <CheckCircle2 className="w-4 h-4 text-[#00E676] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-[#0F1624] border border-[#1E293B] space-y-2">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#38BDF8] uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>Need Custom Architecture Instead?</span>
              </div>
              <p className="text-xs text-[#9AA3B8] leading-relaxed">
                If you want a bespoke website, mobile app, or enterprise ERP built from scratch, request a tailored project quotation.
              </p>
              <Link
                href="/request-quote"
                className="inline-flex items-center text-xs font-mono font-bold text-[#00E676] hover:underline pt-1"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0F1624] border border-[#1E293B] shadow-2xl">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#00E676]/10 border border-[#00E676]/30 flex items-center justify-center text-[#00E676]">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-bold text-white">Request Trial Access</h2>
                  <p className="text-xs text-[#9AA3B8]">Select a project and enter your details below.</p>
                </div>
              </div>

              <Suspense fallback={<div className="text-xs text-[#9AA3B8]">Loading trial form...</div>}>
                <FreeTrialForm
                  projects={trialProjects.map((p) => ({
                    id: p.id,
                    slug: p.slug,
                    title: p.title,
                    trialEnabled: p.trialEnabled,
                    trialDuration: p.trialDuration,
                  }))}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
