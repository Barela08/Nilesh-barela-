'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, ArrowUpRight, MessageSquare } from 'lucide-react';
import { company } from '@/data/company';
import { servicesData } from '@/data/services';
import { productsData } from '@/data/products';

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/5659')) {
    return null;
  }

  return (
    <footer className="bg-[#05070C] border-t border-[#1E293B] text-[#9AA3B8] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1E293B]">
          {/* Agency Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center space-x-2.5">
              <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-[#1E293B] bg-[#0F1624]">
                <Image
                  src="/assets/hackifypro-icon.png"
                  alt="HackifyPro"
                  fill
                  sizes="36px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <div className="font-heading font-extrabold text-lg text-white leading-tight">
                  Hackify<span className="text-[#00E676]">Pro</span>
                </div>
                <div className="text-[11px] font-mono text-[#64748B]">
                  IT &amp; Software Development Agency
                </div>
              </div>
            </Link>

            <p className="text-sm text-[#9AA3B8] leading-relaxed">
              Full-stack software development agency based in Nashik, Maharashtra, India. Engineering business websites, mobile apps, Restaurant QR Menu &amp; POS platforms, ERP/CRM systems, and AI workflow automation.
            </p>

            <div className="space-y-2 pt-1 text-xs font-mono">
              <a
                href={`mailto:${company.contact.email}`}
                className="flex items-center space-x-2 text-[#E8EDF5] hover:text-[#00E676] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#00E676]" />
                <span>{company.contact.email}</span>
              </a>
              <a
                href={`tel:${company.contact.phoneRaw}`}
                className="flex items-center space-x-2 text-[#E8EDF5] hover:text-[#00E676] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{company.contact.phone}</span>
              </a>
              <div className="flex items-center space-x-2 text-[#9AA3B8]">
                <MapPin className="w-3.5 h-3.5 text-[#00E676]" />
                <span>Nashik, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Agency Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Agency Services
            </h3>
            <ul className="space-y-2 text-sm">
              {servicesData.map((srv) => (
                <li key={srv.slug}>
                  <Link href={srv.path} className="hover:text-[#00E676] transition-colors">
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Software Products */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Software Products
            </h3>
            <ul className="space-y-2 text-sm">
              {productsData.map((prod) => (
                <li key={prod.slug}>
                  <Link href={prod.path} className="hover:text-[#38BDF8] transition-colors">
                    {prod.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/free-trial" className="text-[#00E676] hover:underline font-medium">
                  Book a Free Software Trial
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Actions & Company */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/portfolio" className="hover:text-[#00E676] transition-colors">
                  Projects Portfolio
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#00E676] transition-colors">
                  About Agency
                </Link>
              </li>
              <li>
                <Link href="/nilesh-barela" className="hover:text-[#00E676] transition-colors">
                  Founder Profile
                </Link>
              </li>
              <li>
                <Link href="/appointment" className="hover:text-[#00E676] transition-colors">
                  Book Consultation
                </Link>
              </li>
              <li>
                <Link href="/request-quote" className="hover:text-[#00E676] transition-colors">
                  Request Quote
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#00E676] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#00E676] transition-colors">
                  Technical Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            &copy; {currentYear} HackifyPro. Software &amp; Web Development Agency in Nashik, India.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookies
            </Link>
            <a
              href={company.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 text-[#00E676] hover:underline"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
