import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Rocket } from 'lucide-react';
import { dbProjects } from '@/lib/db';
import { company } from '@/data/company';
import PortfolioGridClient from '@/components/portfolio/PortfolioGridClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Software & Web Projects Portfolio | HackifyPro Nashik',
  description:
    'Explore HackifyPro software products and client platforms: Restaurant QR Menu Platform, RESTO OS, My Money Manager, EliteDrive Car Rental, ApnaGaon, AI Sales Engine, School ERP, and custom business software.',
  alternates: {
    canonical: `${company.websiteUrl}/portfolio`,
  },
};

export default function PortfolioPage() {
  const portfolioProjects = dbProjects.getPublished();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: company.websiteUrl },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${company.websiteUrl}/portfolio` },
    ],
  };

  return (
    <div className="bg-[#080B12] text-[#E8EDF5] min-h-screen pt-32 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#1E293B] pb-10">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#00E676]">
              Dynamic Agency Portfolio
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              Software Products &amp; Engineering Portfolio
            </h1>
            <p className="text-base text-[#9AA3B8] leading-relaxed">
              Browse our deployable software platforms and custom web/mobile architectures. Launch live previews where available, book a free software trial, or request a similar platform tailored to your business.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/free-trial"
              className="px-5 py-3 rounded-xl bg-[#00E676] text-[#080B12] font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#00d66d] transition-colors inline-flex items-center space-x-2"
            >
              <Rocket className="w-4 h-4" />
              <span>Book a Free Trial</span>
            </Link>
            <Link
              href="/enquiry"
              className="px-5 py-3 rounded-xl bg-[#0F1624] border border-[#1E293B] hover:border-[#38BDF8] text-white font-mono font-semibold text-xs uppercase tracking-wider transition-colors inline-flex items-center space-x-2"
            >
              <span>Start Custom Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <PortfolioGridClient projects={portfolioProjects} showCategoryFilter={true} />
      </div>
    </div>
  );
}
