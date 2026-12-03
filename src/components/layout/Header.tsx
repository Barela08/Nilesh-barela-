'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { servicesData } from '@/data/services';
import { productsData } from '@/data/products';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/5659')) {
    return null;
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#080B12]/95 backdrop-blur-md border-b border-[#1E293B] h-16'
          : 'bg-[#080B12]/80 backdrop-blur-sm border-b border-transparent h-18 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-6">
        {/* Zone 1: Brand Mark */}
        <Link href="/" className="flex items-center space-x-2.5 flex-shrink-0 group">
          <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-[#1E293B] bg-[#0F1624] flex-shrink-0">
            <Image
              src="/assets/hackifypro-icon.png"
              alt="HackifyPro Logo"
              fill
              sizes="36px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          <span className="font-heading font-extrabold text-lg tracking-tight text-white">
            Hackify<span className="text-[#00E676]">Pro</span>
          </span>
        </Link>

        {/* Zone 2: Concise Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1" aria-label="Primary Navigation">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className={`flex items-center space-x-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                pathname === '/services'
                  ? 'text-[#00E676]'
                  : 'text-[#E8EDF5] hover:text-[#00E676]'
              }`}
            >
              <span>Services</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </Link>

            {servicesOpen && (
              <div className="absolute top-full left-0 w-72 pt-2">
                <div className="bg-[#0F1624] border border-[#1E293B] rounded-xl shadow-2xl p-2 grid grid-cols-1 gap-0.5">
                  {servicesData.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={srv.path}
                      className="px-3 py-2.5 rounded-lg hover:bg-[#141D30] transition-colors block"
                    >
                      <div className="text-sm font-semibold text-white">{srv.title}</div>
                      <div className="text-xs text-[#9AA3B8] line-clamp-1 mt-0.5">{srv.shortDesc}</div>
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="mt-1 pt-2 px-3 py-2 text-xs font-mono text-[#00E676] hover:underline border-t border-[#1E293B] flex items-center justify-between"
                  >
                    <span>View All Agency Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <Link
              href="/products"
              className={`flex items-center space-x-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                pathname === '/products'
                  ? 'text-[#00E676]'
                  : 'text-[#E8EDF5] hover:text-[#00E676]'
              }`}
            >
              <span>Products</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </Link>

            {productsOpen && (
              <div className="absolute top-full left-0 w-80 pt-2">
                <div className="bg-[#0F1624] border border-[#1E293B] rounded-xl shadow-2xl p-2 grid grid-cols-1 gap-0.5">
                  {productsData.map((prod) => (
                    <Link
                      key={prod.slug}
                      href={prod.path}
                      className="px-3 py-2.5 rounded-lg hover:bg-[#141D30] transition-colors block"
                    >
                      <div className="text-sm font-semibold text-white">{prod.title}</div>
                      <div className="text-xs text-[#9AA3B8] line-clamp-1 mt-0.5">{prod.tagline}</div>
                    </Link>
                  ))}
                  <Link
                    href="/free-trial"
                    className="mt-1 pt-2 px-3 py-2 text-xs font-mono text-[#00E676] hover:underline border-t border-[#1E293B] flex items-center justify-between"
                  >
                    <span>Book a Free Software Trial</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/portfolio"
            className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
              pathname?.startsWith('/portfolio')
                ? 'text-[#00E676]'
                : 'text-[#E8EDF5] hover:text-[#00E676]'
            }`}
          >
            Portfolio
          </Link>

          <Link
            href="/about"
            className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
              pathname === '/about'
                ? 'text-[#00E676]'
                : 'text-[#E8EDF5] hover:text-[#00E676]'
            }`}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
              pathname === '/contact'
                ? 'text-[#00E676]'
                : 'text-[#E8EDF5] hover:text-[#00E676]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Zone 3: Primary CTA & Mobile Trigger */}
        <div className="flex items-center space-x-3">
          <Link
            href="/enquiry"
            className="hidden lg:inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#00E676] text-[#080B12] font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#00d66d] transition-colors whitespace-nowrap"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg text-[#E8EDF5] hover:bg-[#1E293B] transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#0F1624] border-b border-[#1E293B] shadow-2xl max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {[
              { href: '/', label: 'Home' },
              { href: '/services', label: 'Agency Services' },
              { href: '/products', label: 'Software Products' },
              { href: '/portfolio', label: 'Projects Portfolio' },
              { href: '/free-trial', label: 'Book a Free Trial' },
              { href: '/about', label: 'About HackifyPro' },
              { href: '/nilesh-barela', label: 'Founder Profile' },
              { href: '/faq', label: 'FAQs' },
              { href: '/contact', label: 'Contact Us' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  pathname === item.href
                    ? 'bg-[#00E676]/10 text-[#00E676]'
                    : 'text-[#E8EDF5] hover:bg-[#141D30]'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-4 mt-3 border-t border-[#1E293B] grid grid-cols-1 gap-2.5">
              <Link
                href="/enquiry"
                className="w-full py-3 rounded-xl bg-[#00E676] text-[#080B12] font-mono font-bold text-xs uppercase tracking-wider text-center"
              >
                Start Your Project
              </Link>
              <Link
                href="/appointment"
                className="w-full py-3 rounded-xl border border-[#1E293B] bg-[#080B12] text-white font-mono font-semibold text-xs uppercase tracking-wider text-center"
              >
                Book a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
