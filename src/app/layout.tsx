import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GoogleTag from '@/components/shared/GoogleTag';
import FirebaseAnalytics from '@/components/shared/FirebaseAnalytics';
import VisitorTracker from '@/components/shared/VisitorTracker';
import WhatsAppFloating from '@/components/shared/WhatsAppFloating';
import DPDPConsentBanner from '@/components/shared/DPDPConsentBanner';
import { company } from '@/data/company';

export const metadata: Metadata = {
  metadataBase: new URL(company.websiteUrl),
  title: 'HackifyPro | Software, Website & App Development Agency in Nashik',
  description:
    'HackifyPro is an IT & software development company in Nashik, India building business websites, Android & iOS apps, Restaurant QR Menu & POS systems, ERP/CRM software, e-commerce stores, and AI business automation.',
  keywords: [
    'HackifyPro',
    'Software Development Company in Nashik',
    'Web Development Company in Nashik',
    'Website Development Agency Nashik',
    'IT Company in Nashik',
    'App Development Company in Nashik',
    'Custom Software Development Company',
    'Website Development Services India',
    'Android App Development Company India',
    'Restaurant Management Software',
    'QR Menu Software',
    'Restaurant QR Menu System',
    'ERP Software Development',
    'CRM Software Development',
    'Business Automation Services',
    'Freelance Web Developer Nashik',
    'Affordable Website Development in Nashik',
    'Restaurant QR Menu with Admin Dashboard',
    'Custom Software for Small Businesses',
  ],
  authors: [{ name: 'HackifyPro', url: company.websiteUrl }],
  creator: 'HackifyPro',
  publisher: 'HackifyPro',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '1N0vSqkiyjlA4M87-QM_g8S56wPyp8Gh3UY_Mi0QDH4',
    other: {
      'google-site-verification': [
        '1N0vSqkiyjlA4M87-QM_g8S56wPyp8Gh3UY_Mi0QDH4',
        'googledbca3e63ac5f841c',
        'dbca3e63ac5f841c',
      ],
      'msvalidate.01': 'googledbca3e63ac5f841c',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: company.websiteUrl,
    siteName: 'HackifyPro',
    title: 'HackifyPro | IT & Software Development Agency in Nashik, India',
    description:
      'Custom websites, Android & iOS apps, Restaurant QR Menu & POS software, ERP/CRM systems, and AI business automation engineered by HackifyPro.',
    images: [
      {
        url: `${company.websiteUrl}/assets/hackifypro-og.png`,
        width: 1200,
        height: 630,
        alt: 'HackifyPro - Software, Website & App Development Agency in Nashik',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@NileshBarela6',
    creator: '@NileshBarela6',
    title: 'HackifyPro | Software, Website & App Development Agency',
    description:
      'Engineering custom websites, mobile apps, Restaurant QR Menu systems, ERP/CRM platforms, and business automation from Nashik, India.',
    images: [`${company.websiteUrl}/assets/hackifypro-og.png`],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${company.websiteUrl}/#org`,
    name: 'HackifyPro',
    legalName: 'HackifyPro',
    url: company.websiteUrl,
    logo: `${company.websiteUrl}/assets/hackifypro-logo.png`,
    description: company.description,
    founder: {
      '@type': 'Person',
      '@id': `${company.websiteUrl}/nilesh-barela#person`,
      name: 'Nilesh Barela',
      jobTitle: 'Founder & Lead Software Engineer',
      url: `${company.websiteUrl}/nilesh-barela`,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: company.localSeo.city,
      addressRegion: company.localSeo.state,
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: company.contact.phone,
      contactType: 'customer service',
      email: company.contact.email,
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
    sameAs: [
      company.founder.socials.linkedin,
      company.founder.socials.companyInstagram,
      company.founder.socials.x,
    ],
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${company.websiteUrl}/#website`,
    url: company.websiteUrl,
    name: 'HackifyPro',
    description: company.primaryPositioning,
    publisher: {
      '@id': `${company.websiteUrl}/#org`,
    },
  };

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${company.websiteUrl}/#localbusiness`,
    name: 'HackifyPro – IT & Software Development Agency',
    url: company.websiteUrl,
    logo: `${company.websiteUrl}/assets/hackifypro-logo.png`,
    image: `${company.websiteUrl}/assets/hackifypro-og.png`,
    telephone: company.contact.phone,
    email: company.contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: company.localSeo.city,
      addressRegion: company.localSeo.state,
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Nashik' },
      { '@type': 'AdministrativeArea', name: 'Maharashtra' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Website Development',
      'Android and iOS App Development',
      'Custom Software Development',
      'Restaurant Management Systems',
      'QR Menu Management Systems',
      'ERP and CRM Development',
      'Business Automation',
      'E-commerce Development',
      'AI-Powered Business Solutions',
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <meta name="google-site-verification" content="1N0vSqkiyjlA4M87-QM_g8S56wPyp8Gh3UY_Mi0QDH4" />
        <meta name="google-site-verification" content="googledbca3e63ac5f841c" />
        <meta name="msvalidate.01" content="googledbca3e63ac5f841c" />
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Nashik" />
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="HackifyPro LLM Context" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="bg-[#080B12] text-[#E8EDF5] min-h-screen flex flex-col antialiased font-body">
        <GoogleTag />
        <FirebaseAnalytics />
        <VisitorTracker />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppFloating />
        <DPDPConsentBanner />
      </body>
    </html>
  );
}
