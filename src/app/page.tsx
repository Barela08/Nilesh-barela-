import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Globe,
  Smartphone,
  Cpu,
  UtensilsCrossed,
  QrCode,
  Database,
  Zap,
  ShoppingBag,
  Sparkles,
  Layout,
  ShieldCheck,
  Code2,
  Search,
  CheckCircle2,
  Calendar,
  Rocket,
  MessageSquare,
} from 'lucide-react';
import { dbProjects } from '@/lib/db';
import { company } from '@/data/company';
import PortfolioGridClient from '@/components/portfolio/PortfolioGridClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'HackifyPro | Software, Website & App Development Agency in Nashik',
  description:
    'HackifyPro is an IT & software development agency in Nashik, India building fast business websites, Android & iOS apps, Restaurant QR Menu & POS software, ERP/CRM systems, e-commerce stores, and AI automation.',
  alternates: {
    canonical: company.websiteUrl,
  },
};

const AGENCY_SERVICES = [
  {
    title: 'Website Development',
    desc: 'Fast, mobile-first corporate websites and business portals built with Next.js and technical SEO foundations.',
    href: '/website-development',
    icon: Globe,
  },
  {
    title: 'Android & iOS App Development',
    desc: 'Reliable consumer and field-operations mobile apps engineered for smooth checkout, sync, and push engagement.',
    href: '/android-app-development',
    icon: Smartphone,
  },
  {
    title: 'Custom Software Development',
    desc: 'Bespoke operational platforms designed around your exact billing rules, user roles, and business workflows.',
    href: '/custom-software-development',
    icon: Cpu,
  },
  {
    title: 'Restaurant Management Systems',
    desc: 'POS billing, Kitchen Display Systems (KDS), table floor plans, inventory deduction, and GST receipts.',
    href: '/restaurant-management-software',
    icon: UtensilsCrossed,
  },
  {
    title: 'QR Menu Management Systems',
    desc: 'Contactless digital table menus with a real-time admin dashboard for instant pricing and dish updates.',
    href: '/portfolio/restaurant-qr-menu-platform',
    icon: QrCode,
  },
  {
    title: 'ERP & CRM Development',
    desc: 'Centralized multi-branch resource planning, sales pipelines, customer records, and audit reporting.',
    href: '/web-application-development',
    icon: Database,
  },
  {
    title: 'Business Automation',
    desc: 'Official WhatsApp Cloud API workflows, automated invoice dispatches, lead routing, and scheduled alerts.',
    href: '/business-automation',
    icon: Zap,
  },
  {
    title: 'E-commerce Development',
    desc: 'Zero-commission branded online stores with product catalogs, UPI/Razorpay checkout, and order management.',
    href: '/enquiry?service=E-commerce+Development',
    icon: ShoppingBag,
  },
  {
    title: 'AI-Powered Business Solutions',
    desc: 'Practical AI lead qualification, automated inquiry triage, and intelligent workflow assistants tailored to SMEs.',
    href: '/portfolio/hackifypro-ai-sales-engine',
    icon: Sparkles,
  },
  {
    title: 'Portfolio & Business Websites',
    desc: 'Clean, authoritative digital presence for founders, clinics, schools, consultants, and growing local brands.',
    href: '/enquiry?service=Portfolio+%26+Business+Websites',
    icon: Layout,
  },
];

const FEATURED_PRODUCTS = [
  {
    name: 'Restaurant QR Menu Platform',
    category: 'Hospitality SaaS',
    desc: 'Instant QR table menus backed by an easy-to-use admin dashboard for updating prices, specials, and table orders.',
    href: '/portfolio/restaurant-qr-menu-platform',
    trialHref: '/free-trial?project=restaurant-qr-menu-platform',
  },
  {
    name: 'RESTO OS – Restaurant POS',
    category: 'POS & KDS Suite',
    desc: 'Table management, Kitchen Order Tickets (KOT), stock tracking, and GST billing engineered for cafes and restaurants.',
    href: '/restaurant-management-software',
    trialHref: '/free-trial?project=resto-os-restaurant-management',
  },
  {
    name: 'EliteDrive Car Rental ERP',
    category: 'Fleet Management',
    desc: 'Self-drive booking availability matrix, digital KYC workflow, handover logs, and deposit accounting.',
    href: '/car-rental-software',
    trialHref: '/free-trial?project=elitedrive-car-rental-platform',
  },
  {
    name: 'Hospital Management System',
    category: 'Healthcare ERP',
    desc: 'OPD token queues, IPD bed allocation, digital prescriptions, lab reports, and pharmacy GST invoicing.',
    href: '/hospital-management-software',
    trialHref: '/free-trial?project=hospital-management-system',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Direct Engineering Accountability',
    desc: 'Work directly with the software engineers building your system—no layers of miscommunication or outsourced guesswork.',
    icon: Code2,
  },
  {
    title: 'Technical SEO & Mobile-First Core',
    desc: 'Every website ships with semantic HTML, structured Schema.org data, clean canonicals, XML sitemaps, and responsive speed.',
    icon: Search,
  },
  {
    title: 'Security-First Architecture',
    desc: 'Parameterized data validation, encrypted authentication, role-based admin controls, and DPDP-compliant consent workflows.',
    icon: ShieldCheck,
  },
  {
    title: 'Full Code & Data Ownership',
    desc: 'Clear milestone pricing, clean maintainable TypeScript/Next.js codebases, and zero vendor lock-in on custom builds.',
    icon: CheckCircle2,
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Scope',
    desc: 'We map your operational goals, user workflows, and required integrations into a clear milestone plan.',
  },
  {
    step: '02',
    title: 'UI/UX & System Architecture',
    desc: 'Clean responsive interfaces, database schemas, and security boundaries are designed before heavy coding begins.',
  },
  {
    step: '03',
    title: 'Iterative Development & QA',
    desc: 'Production engineering across frontend, APIs, and admin dashboards with desktop and mobile testing at every milestone.',
  },
  {
    step: '04',
    title: 'Launch, SEO & Ongoing Support',
    desc: 'Domain/SSL deployment, Google Search Console readiness, team onboarding, and optional maintenance retainers.',
  },
];

const HOMEPAGE_FAQS = [
  {
    question: 'What software development services does HackifyPro provide in Nashik and across India?',
    answer:
      'HackifyPro provides full-stack Website Development, Android & iOS App Development, Custom Software, Restaurant Management & QR Menu Systems, ERP & CRM Development, E-commerce stores, and AI-powered Business Automation for clients in Nashik, Maharashtra, and across India.',
  },
  {
    question: 'Can I test HackifyPro software products like the Restaurant QR Menu or RESTO OS before purchasing?',
    answer:
      'Yes. You can book a free software trial directly from our portfolio or Free Trial page. Select the product you want to evaluate, submit your name and email, and our engineering team will coordinate your trial walkthrough and access.',
  },
  {
    question: 'How long does it take to build a custom business website or web application?',
    answer:
      'A custom business website typically takes 1 to 2 weeks depending on page count and content readiness. Custom web applications, mobile apps, and ERP platforms are delivered in structured weekly milestones tailored to project scope.',
  },
  {
    question: 'Are HackifyPro websites optimized for Google Search and mobile devices?',
    answer:
      'Yes. Every website is built with mobile-first responsiveness, clean semantic headings, unique meta titles and descriptions, canonical tags, XML sitemaps, robots.txt, and valid Schema.org structured data to create a strong technical SEO foundation.',
  },
  {
    question: 'Do we own the source code and data for custom software projects?',
    answer:
      'Yes. For bespoke websites, mobile apps, and custom software commissioned through HackifyPro, you retain full ownership of your domain, database, and custom application deliverables upon milestone completion.',
  },
  {
    question: 'Do you work only with clients in Nashik or also remotely?',
    answer:
      'While our engineering base is in Nashik, Maharashtra, we serve businesses across Pune, Mumbai, pan-India, and international markets via structured video calls, WhatsApp updates, and staging previews.',
  },
];

export default function HomePage() {
  const allProjects = dbProjects.getPublished();
  const featuredProjects = allProjects.filter((p) => p.featured !== false);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOMEPAGE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="bg-[#080B12] text-[#E8EDF5]">
      {/* Visible-only FAQPage Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. AGENCY HERO SECTION */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 border-b border-[#1E293B] tech-grid-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="text-xs font-mono font-semibold uppercase tracking-widest text-[#00E676]">
                Nashik, India · IT &amp; Software Development Agency
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-heading font-extrabold text-white tracking-tight leading-[1.08]">
                Websites, Mobile Apps &amp; Custom Software Built to Scale Your Business.
              </h1>

              <p className="text-base sm:text-lg text-[#9AA3B8] leading-relaxed max-w-2xl">
                HackifyPro is a full-stack software development agency in Nashik partnering with ambitious businesses across India. From high-speed corporate websites and Android apps to Restaurant QR Menu platforms, ERP/CRM systems, and AI business automation—we engineer software that runs reliably in production.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/enquiry"
                  className="px-6 py-3.5 rounded-xl bg-[#00E676] text-[#080B12] font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#00d66d] transition-colors inline-flex items-center space-x-2"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#portfolio"
                  className="px-6 py-3.5 rounded-xl bg-[#0F1624] border border-[#1E293B] hover:border-[#38BDF8] text-white font-mono font-semibold text-xs uppercase tracking-wider transition-colors inline-flex items-center space-x-2"
                >
                  <span>Explore Our Projects</span>
                </a>

                <Link
                  href="/appointment"
                  className="px-5 py-3.5 rounded-xl text-[#38BDF8] hover:text-white font-mono font-semibold text-xs uppercase tracking-wider transition-colors inline-flex items-center space-x-1.5"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Free Consultation</span>
                </Link>
              </div>

              {/* Clean Engineering Facts Row (Zero fabricated stats) */}
              <div className="pt-6 border-t border-[#1E293B]/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#9AA3B8]">
                <span>Full-Stack Web &amp; Mobile Engineering</span>
                <span className="text-[#334155]">·</span>
                <span>Nashik &amp; Pan-India Delivery</span>
                <span className="text-[#334155]">·</span>
                <span>Direct Founder-Led Architecture</span>
              </div>
            </div>

            {/* Right Showcase Frame */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0F1624] border border-[#1E293B] p-4 space-y-4 shadow-2xl">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#080B12] border border-[#1E293B]">
                  <Image
                    src="/assets/preview-qr-menu.jpg"
                    alt="HackifyPro Restaurant QR Menu & Admin Platform illustrative preview"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-[#080B12]/85 text-[10px] font-mono text-[#9AA3B8] border border-[#1E293B]">
                    Illustrative Product Preview
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#080B12] border border-[#1E293B]">
                    <div className="text-[11px] font-mono text-[#00E676] uppercase">Web &amp; SaaS</div>
                    <div className="text-sm font-heading font-bold text-white mt-1">
                      Next.js &amp; Custom ERP
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#080B12] border border-[#1E293B]">
                    <div className="text-[11px] font-mono text-[#38BDF8] uppercase">Try Hands-On</div>
                    <Link
                      href="/free-trial"
                      className="text-sm font-heading font-bold text-white hover:text-[#00E676] transition-colors mt-1 inline-flex items-center space-x-1"
                    >
                      <span>Book Free Trial</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AGENCY INTRODUCTION & CORE SERVICES */}
      <section className="py-20 lg:py-24 border-b border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#00E676]">
                Our Agency Services
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
                End-to-End Software &amp; Digital Engineering
              </h2>
              <p className="text-sm sm:text-base text-[#9AA3B8]">
                Whether you need a high-converting business website in Nashik, a native Android app, or a complete operational platform, HackifyPro builds clean systems tailored to your business model.
              </p>
            </div>

            <Link
              href="/services"
              className="text-xs font-mono font-bold text-[#38BDF8] hover:text-white inline-flex items-center space-x-1.5 whitespace-nowrap"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {AGENCY_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.title}
                  href={srv.href}
                  className="p-6 rounded-2xl bg-[#0F1624] border border-[#1E293B] hover:border-[#00E676]/50 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#080B12] border border-[#1E293B] flex items-center justify-center text-[#00E676] mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-heading font-bold text-white group-hover:text-[#00E676] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-[#9AA3B8] leading-relaxed mt-2">{srv.desc}</p>
                  </div>
                  <div className="mt-5 text-xs font-mono text-[#38BDF8] inline-flex items-center space-x-1">
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED SOFTWARE PRODUCTS */}
      <section className="py-20 lg:py-24 border-b border-[#1E293B] bg-[#0B101B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#38BDF8]">
                Deployable Software Products
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
                Ready-to-Deploy Industry Solutions
              </h2>
              <p className="text-sm sm:text-base text-[#9AA3B8]">
                Launch faster with our customizable software suites built for restaurants, car rentals, hospitals, gyms, and schools—each available for hands-on free trial evaluation.
              </p>
            </div>

            <Link
              href="/products"
              className="text-xs font-mono font-bold text-[#00E676] hover:underline inline-flex items-center space-x-1.5 whitespace-nowrap"
            >
              <span>View All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_PRODUCTS.map((prod) => (
              <div
                key={prod.name}
                className="p-6 rounded-2xl bg-[#0F1624] border border-[#1E293B] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono text-[#38BDF8] uppercase tracking-wider">
                    {prod.category}
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white">{prod.name}</h3>
                  <p className="text-sm text-[#9AA3B8] leading-relaxed">{prod.desc}</p>
                </div>

                <div className="pt-3 border-t border-[#1E293B] flex items-center justify-between gap-2 text-xs font-mono">
                  <Link
                    href={prod.trialHref}
                    className="text-[#00E676] font-bold hover:underline inline-flex items-center space-x-1"
                  >
                    <Rocket className="w-3.5 h-3.5" />
                    <span>Book Free Trial</span>
                  </Link>
                  <Link href={prod.href} className="text-[#9AA3B8] hover:text-white">
                    Specs &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DYNAMIC PROJECTS PORTFOLIO & LIVE DEMO SHOWCASE */}
      <section id="portfolio" className="py-20 lg:py-24 border-b border-[#1E293B] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#00E676]">
                Projects Portfolio &amp; Live Demos
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
                Software Systems &amp; Platforms We Engineer
              </h2>
              <p className="text-sm sm:text-base text-[#9AA3B8]">
                Explore our multi-industry portfolio spanning Restaurant QR Menus, RESTO OS, FinTech, Fleet ERP, Civic Platforms, AI Sales Automation, and Education Portals. Book a free trial directly on eligible projects.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="px-4 py-2.5 rounded-xl bg-[#0F1624] border border-[#1E293B] hover:border-[#00E676] text-xs font-mono font-bold text-white inline-flex items-center space-x-2 whitespace-nowrap transition-colors"
            >
              <span>View All {allProjects.length} Projects</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00E676]" />
            </Link>
          </div>

          <PortfolioGridClient projects={featuredProjects} maxVisible={9} showCategoryFilter={true} />
        </div>
      </section>

      {/* 5. WHY CHOOSE HACKIFYPRO & DEVELOPMENT PROCESS */}
      <section className="py-20 lg:py-24 border-b border-[#1E293B] bg-[#0B101B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Why Choose Us */}
          <div>
            <div className="max-w-2xl space-y-2 mb-12">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#00E676]">
                Why Choose HackifyPro
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
                Built Like an Engineering Partner, Not a Template Shop
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-6 rounded-2xl bg-[#0F1624] border border-[#1E293B] space-y-3"
                  >
                    <Icon className="w-5 h-5 text-[#00E676]" />
                    <h3 className="text-base font-heading font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-[#9AA3B8] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Development Process */}
          <div>
            <div className="max-w-2xl space-y-2 mb-12">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#38BDF8]">
                Our Development Process
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
                Clear Milestones From First Call to Launch
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-[#080B12] border border-[#1E293B] space-y-3"
                >
                  <div className="text-2xl font-mono font-extrabold text-[#00E676]">{item.step}</div>
                  <h3 className="text-base font-heading font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-[#9AA3B8] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. HONEST CLIENT TRUST & VERIFIED WALKTHROUGHS (Zero Fabricated Testimonials) */}
      <section className="py-20 border-b border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0F1624] border border-[#1E293B] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#38BDF8]">
                Verified Work Over Fabricated Reviews
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                Evaluate Our Engineering Quality Firsthand
              </h2>
              <p className="text-sm sm:text-base text-[#9AA3B8] leading-relaxed">
                HackifyPro does not publish fabricated reviews or inflated client counts. Instead, we invite prospective partners to book a live walkthrough with founder Nilesh Barela, inspect our code quality and architecture, or test our software products through a free trial before starting an engagement.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/free-trial"
                className="py-3 px-5 rounded-xl bg-[#00E676] text-[#080B12] font-mono font-bold text-xs uppercase tracking-wider text-center hover:bg-[#00d66d] transition-colors"
              >
                Book a Free Software Trial
              </Link>
              <Link
                href="/nilesh-barela"
                className="py-3 px-5 rounded-xl bg-[#080B12] border border-[#1E293B] hover:border-[#38BDF8] text-white font-mono font-semibold text-xs uppercase tracking-wider text-center transition-colors"
              >
                Meet Founder Nilesh Barela
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS (Matches FAQPage JSON-LD 1-to-1) */}
      <section className="py-20 lg:py-24 border-b border-[#1E293B] bg-[#0B101B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#00E676]">
              Frequently Asked Questions
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white">
              Answers Before We Start Building
            </h2>
          </div>

          <div className="space-y-4">
            {HOMEPAGE_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-[#0F1624] border border-[#1E293B] p-6"
              >
                <summary className="list-none cursor-pointer flex items-center justify-between gap-4 text-base font-heading font-bold text-white">
                  <span>{faq.question}</span>
                  <span className="text-[#00E676] font-mono text-lg flex-shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-[#9AA3B8] leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT ENQUIRY CTA */}
      <section className="py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0F1624] border border-[#1E293B] p-8 sm:p-14 text-center space-y-6">
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#00E676]">
              Ready to Build?
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white max-w-2xl mx-auto leading-tight">
              Let&apos;s Scope Your Website, Mobile App, or Custom Software Platform
            </h2>
            <p className="text-sm sm:text-base text-[#9AA3B8] max-w-2xl mx-auto leading-relaxed">
              Share your requirements in under a minute. We will respond with an honest architecture recommendation, realistic timeline, and transparent quotation.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href="/enquiry"
                className="px-6 py-3.5 rounded-xl bg-[#00E676] text-[#080B12] font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#00d66d] transition-colors inline-flex items-center space-x-2"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/appointment"
                className="px-6 py-3.5 rounded-xl bg-[#080B12] border border-[#1E293B] hover:border-[#38BDF8] text-white font-mono font-semibold text-xs uppercase tracking-wider transition-colors inline-flex items-center space-x-2"
              >
                <Calendar className="w-4 h-4 text-[#38BDF8]" />
                <span>Book a Free Consultation</span>
              </Link>
              <a
                href={company.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#080B12] border border-[#1E293B] hover:border-[#00E676] text-[#00E676] font-mono font-semibold text-xs uppercase tracking-wider transition-colors inline-flex items-center space-x-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
