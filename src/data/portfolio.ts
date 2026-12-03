export interface ProjectGalleryImage {
  id: string;
  url: string;
  alt?: string;
  caption?: string;
  order: number;
}

export interface ProjectVideo {
  id: string;
  title: string;
  url: string;
  poster?: string;
  type: 'file' | 'youtube' | 'vimeo' | 'other';
  order: number;
  position: 'before' | 'after';
}

export interface ProjectExternalLink {
  label: string;
  url: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  client: string;
  market: string;
  problemSolved: string;
  mainFeatures: string[];
  techStack: string[];
  image: string;
  demoUrl?: string;
  hasDemo: boolean;
  status: string;

  // Extended agency & trial configuration fields
  projectType?: string;
  targetAudience?: string;
  visibility?: 'published' | 'draft' | 'archived';
  featured?: boolean;
  completionDate?: string;
  location?: string;
  gallery?: ProjectGalleryImage[];
  videos?: ProjectVideo[];
  shortDescription?: string;
  fullDescription?: string;
  githubUrl?: string;
  externalUrls?: ProjectExternalLink[];
  seoTitle?: string;
  seoDescription?: string;
  displayOrder?: number;
  viewsCount?: number;
  trialEnabled?: boolean;
  trialDuration?: string;
  isIllustrativePreview?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'proj-qr-menu',
    slug: 'restaurant-qr-menu-platform',
    title: 'Restaurant QR Menu Platform',
    category: 'Hospitality & QR Menu Systems',
    summary:
      'Contactless digital QR menu platform with a real-time admin dashboard enabling restaurants, cafes, and hotels to update dishes, pricing, availability, and table-wise orders from any browser.',
    client: 'Restaurants, Cafes, Hotels & Food Courts',
    market: 'Nashik, Maharashtra & Pan-India',
    problemSolved:
      'Paper menus require costly reprints for every price change, slow down table ordering during peak hours, and provide no live visibility into out-of-stock dishes.',
    mainFeatures: [
      'Instant table-specific QR code generation with mobile-first digital menu.',
      'Admin dashboard for real-time dish pricing, categories, and availability toggles.',
      'Veg/Non-Veg filters, chef specials, and combo add-on prompts.',
      'Optional direct table-order submission synced to kitchen or cashier screens.',
      'Fast mobile loading engineered for 4G dining environments.',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js API', 'PostgreSQL'],
    image: '/assets/preview-qr-menu.jpg',
    demoUrl: '',
    hasDemo: false,
    status: 'Production Ready — Free Trial Available',
    projectType: 'QR Menu SaaS & Admin Panel',
    targetAudience: 'Restaurants, Cafes, Lounges & QSR Outlets',
    visibility: 'published',
    featured: true,
    completionDate: '2026-11-28',
    location: 'Nashik, Maharashtra',
    displayOrder: 1,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: true,
    gallery: [
      {
        id: 'img-qrm-1',
        url: '/assets/preview-qr-menu.jpg',
        alt: 'Restaurant QR Menu Platform mobile menu and admin panel preview',
        caption: 'Illustrative UI preview: Mobile QR Menu & Admin Menu Manager',
        order: 1,
      },
      {
        id: 'img-qrm-2',
        url: '/assets/project-restaurant-pos.jpg',
        alt: 'Restaurant POS and Kitchen Order Console preview',
        caption: 'Connected POS & Kitchen Display Integration',
        order: 2,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Restaurant Software Capabilities', url: '/restaurant-management-software' },
    ],
    seoTitle: 'Restaurant QR Menu Software with Admin Dashboard | HackifyPro',
    seoDescription:
      'Contactless Restaurant QR Menu System with live admin dashboard built by HackifyPro in Nashik, India. Book a free trial or request a custom setup.',
    createdAt: '2026-11-28T09:00:00.000Z',
  },
  {
    id: 'proj-2',
    slug: 'resto-os-restaurant-management',
    title: 'RESTO OS – Restaurant Management System',
    category: 'Hospitality & POS Software',
    summary:
      'Complete restaurant management and billing suite combining table floor maps, Kitchen Order Tickets (KOT), Kitchen Display System (KDS), inventory tracking, and GST-ready billing.',
    client: 'Fine-Dining Restaurants, Cafes & Cloud Kitchens',
    market: 'Nashik, Pune & Pan-India',
    problemSolved:
      'Restaurants struggled with slow manual KOT handoffs, rush-hour billing errors, untracked raw ingredient consumption, and fragmented daily sales summaries.',
    mainFeatures: [
      'Interactive table floor plan tracking occupied, reserved, and billing states.',
      'Real-time Kitchen Display System (KDS) with KOT routing and prep timers.',
      'Integrated contactless QR menu ordering synced directly to cashier billing.',
      'Recipe-level raw material stock deduction with low-inventory alerts.',
      'GST-ready 80mm thermal billing with UPI payment splits and daily closing reports.',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js API', 'PostgreSQL', 'Tailwind CSS'],
    image: '/assets/project-restaurant-pos.jpg',
    demoUrl: '',
    hasDemo: false,
    status: 'Deployable Product — Trial Enabled',
    projectType: 'Cloud POS & Restaurant ERP',
    targetAudience: 'Restaurants, Cafes, Bakeries & Cloud Kitchens',
    visibility: 'published',
    featured: true,
    completionDate: '2026-11-05',
    location: 'Nashik, Maharashtra',
    displayOrder: 2,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: true,
    gallery: [
      {
        id: 'img-pos-1',
        url: '/assets/project-restaurant-pos.jpg',
        alt: 'RESTO OS Restaurant Management POS Terminal preview',
        caption: 'Table Floor Map, Live KOT Tickets & GST Billing Console',
        order: 1,
      },
      {
        id: 'img-pos-2',
        url: '/assets/preview-qr-menu.jpg',
        alt: 'RESTO OS QR Menu Module preview',
        caption: 'Optional QR Table Ordering Companion',
        order: 2,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Restaurant Management Software Specs', url: '/restaurant-management-software' },
    ],
    seoTitle: 'RESTO OS – Restaurant Management Software & POS | HackifyPro',
    seoDescription:
      'RESTO OS by HackifyPro: full-featured Restaurant Management System with POS billing, KOT/KDS, QR ordering, and stock management.',
    createdAt: '2026-11-05T11:30:00.000Z',
  },
  {
    id: 'proj-money-manager',
    slug: 'my-money-manager',
    title: 'My Money Manager',
    category: 'FinTech & Personal Productivity',
    summary:
      'Structured personal and small-business finance tracking application for recording daily income, categorizing expenses, monitoring monthly budgets, and exporting financial summaries.',
    client: 'Individuals, Freelancers & Small Business Owners',
    market: 'India & Global',
    problemSolved:
      'Users lacked a clean, distraction-free ledger to separate business cash flow from personal expenses and track recurring monthly obligations accurately.',
    mainFeatures: [
      'Fast income and expense entry with custom categories and payment modes.',
      'Monthly budget thresholds with visual category spending breakdowns.',
      'Multi-account wallet balance tracking (Cash, Bank, UPI, Cards).',
      'Recurring bill reminders and clean CSV/PDF statement export.',
      'Responsive web and mobile-friendly dark interface with instant search.',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    image: '/assets/preview-money-manager.jpg',
    demoUrl: '',
    hasDemo: false,
    status: 'Deployable Web & Mobile Solution',
    projectType: 'Finance & Expense Tracker App',
    targetAudience: 'Consumers, Freelancers & Micro-Enterprises',
    visibility: 'published',
    featured: true,
    completionDate: '2026-11-26',
    location: 'Nashik, Maharashtra',
    displayOrder: 3,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: true,
    gallery: [
      {
        id: 'img-mm-1',
        url: '/assets/preview-money-manager.jpg',
        alt: 'My Money Manager dashboard UI preview',
        caption: 'Illustrative UI preview: Monthly Budget, Category Breakdown & Expense Ledger',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [],
    seoTitle: 'My Money Manager – Expense & Budget Tracking App | HackifyPro',
    seoDescription:
      'My Money Manager engineered by HackifyPro: track daily expenses, monthly budgets, and cash flow with clean visual reports.',
    createdAt: '2026-11-26T10:00:00.000Z',
  },
  {
    id: 'proj-3',
    slug: 'elitedrive-car-rental-platform',
    title: 'EliteDrive – Car Rental Platform',
    category: 'Automotive & Fleet ERP',
    summary:
      'End-to-end self-drive car rental booking portal and fleet ERP integrating real-time vehicle availability, digital customer KYC verification, handover checklists, and deposit management.',
    client: 'Self-Drive Car Rental Agencies & Fleet Operators',
    market: 'Maharashtra & Pan-India',
    problemSolved:
      'Rental agencies faced double-booking conflicts, manual paper agreements, unverified license documents, and disputes over fuel/odometer status at vehicle return.',
    mainFeatures: [
      'Visual fleet availability calendar preventing overlapping vehicle bookings.',
      'Digital Driving License and Aadhaar KYC capture and verification workflow.',
      'Automated rental agreement generation with handover fuel/odometer photo logs.',
      'Security deposit ledger tracking FASTag, late return, or damage adjustments.',
      'Vehicle maintenance reminders and fleet utilization analytics.',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js API', 'Firebase', 'Tailwind CSS'],
    image: '/assets/project-car-rental.jpg',
    demoUrl: '',
    hasDemo: false,
    status: 'Deployable Platform — Trial Enabled',
    projectType: 'Automotive Booking & Fleet ERP',
    targetAudience: 'Self-Drive Operators & Car Rental Companies',
    visibility: 'published',
    featured: true,
    completionDate: '2026-11-12',
    location: 'Nashik, Maharashtra',
    displayOrder: 4,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: true,
    gallery: [
      {
        id: 'img-car-1',
        url: '/assets/project-car-rental.jpg',
        alt: 'EliteDrive Car Rental Platform Dashboard preview',
        caption: 'Fleet Availability Calendar & KYC Verification Console',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Car Rental Software Specifications', url: '/car-rental-software' },
    ],
    seoTitle: 'EliteDrive – Car Rental & Self-Drive Fleet Software | HackifyPro',
    seoDescription:
      'EliteDrive car rental software by HackifyPro featuring online vehicle booking, digital KYC, deposit management, and fleet maintenance tracking.',
    createdAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'proj-apnagaon',
    slug: 'apnagaon-village-digital-platform',
    title: 'ApnaGaon – Village Digital Platform',
    category: 'Civic Tech & Community Portals',
    summary:
      'Community digital portal connecting rural citizens, Gram Panchayats, and local service providers with verified notices, essential directories, utility updates, and grievance tracking.',
    client: 'Local Communities, Gram Panchayats & Civic Initiatives',
    market: 'Rural & Semi-Urban Maharashtra & India',
    problemSolved:
      'Village residents often missed important local notices, government scheme deadlines, and emergency service contacts due to reliance on scattered word-of-mouth updates.',
    mainFeatures: [
      'Centralized digital noticeboard for village announcements and scheme updates.',
      'Verified local directory for healthcare, agriculture suppliers, transport, and utilities.',
      'Structured citizen request and grievance submission with status tracking.',
      'Mobile-first lightweight design optimized for low-bandwidth rural networks.',
      'Role-based administrator panel for local coordinators to publish verified updates.',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    image: '/assets/preview-apnagaon.jpg',
    demoUrl: '',
    hasDemo: false,
    status: 'Community Platform — Custom Deployment',
    projectType: 'Civic Web Portal & Directory',
    targetAudience: 'Rural Communities, Gram Panchayats & NGOs',
    visibility: 'published',
    featured: true,
    completionDate: '2026-11-27',
    location: 'Maharashtra, India',
    displayOrder: 5,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: true,
    gallery: [
      {
        id: 'img-ag-1',
        url: '/assets/preview-apnagaon.jpg',
        alt: 'ApnaGaon Village Digital Platform UI preview',
        caption: 'Illustrative UI preview: Local Noticeboard, Citizen Directory & Utility Shortcuts',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [],
    seoTitle: 'ApnaGaon – Village Digital Platform & Civic Portal | HackifyPro',
    seoDescription:
      'ApnaGaon digital village platform developed by HackifyPro for community notices, service directories, and citizen support.',
    createdAt: '2026-11-27T09:00:00.000Z',
  },
  {
    id: 'proj-ai-sales',
    slug: 'hackifypro-ai-sales-engine',
    title: 'HackifyPro AI Sales Engine',
    category: 'AI & Business Automation',
    summary:
      'AI-assisted lead qualification and CRM workflow platform that organizes incoming enquiries, drafts structured follow-up sequences, and automates pipeline status routing for B2B sales teams.',
    client: 'B2B Service Companies, Agencies & Sales Teams',
    market: 'India & Global',
    problemSolved:
      'Growing service teams lost high-intent leads due to delayed manual replies, unorganized spreadsheets, and inconsistent follow-up tracking across WhatsApp and email.',
    mainFeatures: [
      'Unified lead capture pipeline with automated qualification and priority tagging.',
      'AI-assisted draft responses tailored to customer service inquiries.',
      'Official WhatsApp Business Cloud API & email follow-up workflow triggers.',
      'Kanban deal pipeline tracking from New Enquiry to Proposal Won.',
      'Role-based sales team audit trails and exportable pipeline reporting.',
    ],
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'Gemini AI API', 'WhatsApp Cloud API', 'PostgreSQL'],
    image: '/assets/preview-ai-sales.jpg',
    demoUrl: '',
    hasDemo: false,
    status: 'AI Automation Suite — Trial Enabled',
    projectType: 'AI-Powered CRM & Automation Engine',
    targetAudience: 'Sales Teams, Agencies & Growing SMEs',
    visibility: 'published',
    featured: true,
    completionDate: '2026-11-29',
    location: 'Nashik, Maharashtra',
    displayOrder: 6,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: true,
    gallery: [
      {
        id: 'img-ais-1',
        url: '/assets/preview-ai-sales.jpg',
        alt: 'HackifyPro AI Sales Engine CRM Dashboard preview',
        caption: 'Illustrative UI preview: AI Lead Qualification & Sales Pipeline Automation',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Business Automation Services', url: '/business-automation' },
    ],
    seoTitle: 'HackifyPro AI Sales Engine – CRM & Sales Automation | HackifyPro',
    seoDescription:
      'AI-powered sales pipeline and lead automation software built by HackifyPro to help businesses respond faster and manage enquiries centrally.',
    createdAt: '2026-11-29T09:00:00.000Z',
  },
  {
    id: 'proj-6',
    slug: 'business-website-solutions',
    title: 'Business Website Solutions',
    category: 'Web Development & Technical SEO',
    summary:
      'High-speed, search-engineered corporate websites and conversion platforms built with Next.js, semantic HTML, structured Schema.org data, and an integrated lead management backend.',
    client: 'SMEs, Local Businesses, Startups & Service Agencies',
    market: 'Nashik, Maharashtra & Global',
    problemSolved:
      'Small and mid-sized businesses often rely on slow template websites that fail mobile Core Web Vitals, lack technical SEO foundations, and generate few direct client leads.',
    mainFeatures: [
      'Server-rendered Next.js architecture tuned for mobile-first indexing and speed.',
      'Structured JSON-LD markup, XML sitemaps, canonical URLs, and clean metadata.',
      'Frictionless enquiry, quotation, and consultation booking forms with spam protection.',
      'Built-in Admin CMS for managing projects, media uploads, and lead follow-ups.',
      'Automated email alerts and WhatsApp direct communication workflows.',
    ],
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Node.js API'],
    image: '/assets/hackifypro-storefront.png',
    demoUrl: 'https://www.nileshbarela.site',
    hasDemo: true,
    status: 'Live Production Architecture',
    projectType: 'Agency & Corporate Web Platform',
    targetAudience: 'SMEs, Professionals & Enterprise Brands',
    visibility: 'published',
    featured: true,
    completionDate: '2026-11-22',
    location: 'Nashik, Maharashtra',
    displayOrder: 7,
    viewsCount: 0,
    trialEnabled: false,
    trialDuration: '',
    isIllustrativePreview: false,
    gallery: [
      {
        id: 'img-4',
        url: '/assets/hackifypro-storefront.png',
        alt: 'HackifyPro Business Website Solution storefront',
        caption: 'Live Production Website Architecture',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Website Development Services', url: '/website-development' },
    ],
    seoTitle: 'Professional Business Website Solutions in Nashik | HackifyPro',
    seoDescription:
      'Custom, fast, SEO-ready business websites built by HackifyPro in Nashik, India for service providers, startups, and enterprises.',
    createdAt: '2026-11-01T08:00:00.000Z',
  },
  {
    id: 'proj-school-erp',
    slug: 'school-management-website',
    title: 'School Management Website & Student Portal',
    category: 'EdTech & School ERP',
    summary:
      'Unified school website and academic administration portal handling online admission enquiries, student attendance, fee schedules, digital notices, and parent communication.',
    client: 'Schools, Coaching Institutes & Educational Trusts',
    market: 'Nashik, Maharashtra & India',
    problemSolved:
      'Schools managed admission enquiries, fee registers, timetables, and parent circulars across disconnected paper ledgers and messaging groups.',
    mainFeatures: [
      'Public school website showcasing academics, faculty, gallery, and online admission forms.',
      'Admin dashboard for student enrollment, class sections, and daily attendance tracking.',
      'Fee installment ledger with downloadable payment receipts and pending-due alerts.',
      'Digital timetable, exam schedule publishing, and parent noticeboard.',
      'Role-based access for Principal, Administrators, Teachers, and Parents.',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Node.js'],
    image: '/assets/preview-school-erp.jpg',
    demoUrl: '',
    hasDemo: false,
    status: 'Deployable Education Solution',
    projectType: 'School Website & ERP Portal',
    targetAudience: 'K-12 Schools, Junior Colleges & Coaching Academies',
    visibility: 'published',
    featured: true,
    completionDate: '2026-11-25',
    location: 'Nashik, Maharashtra',
    displayOrder: 8,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: true,
    gallery: [
      {
        id: 'img-sch-1',
        url: '/assets/preview-school-erp.jpg',
        alt: 'School Management Website and ERP dashboard preview',
        caption: 'Illustrative UI preview: Attendance, Fee Ledger & Parent Portal',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [],
    seoTitle: 'School Management Website & ERP Software | HackifyPro',
    seoDescription:
      'Complete School Management Website and ERP portal by HackifyPro for admissions, attendance, fee tracking, and parent communication.',
    createdAt: '2026-11-25T10:00:00.000Z',
  },
  {
    id: 'proj-1',
    slug: 'hospital-management-system',
    title: 'Custom Business Software – Hospital Management System (HMS)',
    category: 'Custom Business Software & ERP',
    summary:
      'Bespoke enterprise operations and clinical records software managing OPD/IPD workflows, doctor scheduling, electronic medical records, laboratory tracking, and centralized GST billing.',
    client: 'Healthcare Clinics, Nursing Homes & Multi-Specialty Practices',
    market: 'Nashik & Maharashtra, India',
    problemSolved:
      'Clinics and mid-sized enterprises struggled with paper records, slow registration queues, disconnected billing, and limited real-time operational visibility.',
    mainFeatures: [
      'Digital patient records with historical diagnosis, vitals, and prescriptions.',
      'Live doctor OPD queue token management reducing reception bottlenecks.',
      'IPD bed allocation, nursing logs, and automated room tariff calculation.',
      'Integrated pharmacy stock tracking, batch expiry alerts, and lab report uploads.',
      'Unified GST invoicing combining consultations, lab tests, and medications.',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'FastAPI (Python)', 'PostgreSQL', 'Tailwind CSS'],
    image: '/assets/hackifypro-workspace.png',
    demoUrl: '',
    hasDemo: false,
    status: 'Custom Enterprise Deployment',
    projectType: 'Custom Business ERP',
    targetAudience: 'Clinics, Hospitals & Custom Enterprise Operations',
    visibility: 'published',
    featured: true,
    completionDate: '2026-10-15',
    location: 'Nashik, Maharashtra',
    displayOrder: 9,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: false,
    gallery: [
      {
        id: 'img-1',
        url: '/assets/hackifypro-workspace.png',
        alt: 'HMS Dashboard Workspace View',
        caption: 'Doctor & OPD Queue Management Overview',
        order: 1,
      },
      {
        id: 'img-2',
        url: '/assets/hackifypro-office.png',
        alt: 'Billing & Pharmacy Module View',
        caption: 'Integrated Pharmacy & Multi-Service Billing',
        order: 2,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Hospital Management Software Specs', url: '/hospital-management-software' },
      { label: 'Custom Software Development', url: '/custom-software-development' },
    ],
    seoTitle: 'Custom Business Software & Hospital Management ERP | HackifyPro',
    seoDescription:
      'Tailored custom business software and Hospital Management System (HMS) engineered by HackifyPro in Nashik, India.',
    createdAt: '2026-10-15T10:00:00.000Z',
  },
  {
    id: 'proj-4',
    slug: 'fitpulse-gym-management',
    title: 'FitPulse Pro – Gym & Fitness Club Management SaaS',
    category: 'Custom Business Software & ERP',
    summary:
      'Cloud fitness center management software with QR attendance check-in, automated WhatsApp membership renewal reminders, trainer batch scheduling, and revenue tracking.',
    client: 'Gyms, Fitness Studios & Health Clubs',
    market: 'Maharashtra & India',
    problemSolved:
      'Fitness clubs lost recurring renewals due to manual spreadsheet tracking, missed expiry reminders, and unmonitored member access.',
    mainFeatures: [
      'Real-time QR/biometric check-in gate flagging expired or due memberships.',
      'Automated WhatsApp renewal reminders ahead of membership expiry.',
      'Flexible subscription plan builder with pause/freeze support.',
      'Trainer batch scheduling and member progress tracking.',
      'Owner revenue dashboard tracking active members, dues, and renewals.',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'WhatsApp Cloud API', 'PostgreSQL'],
    image: '/assets/project-gym-saas.jpg',
    demoUrl: '',
    hasDemo: false,
    status: 'Deployable Product — Trial Enabled',
    projectType: 'Subscription SaaS Platform',
    targetAudience: 'Gym Owners & Fitness Studios',
    visibility: 'published',
    featured: false,
    completionDate: '2026-11-16',
    location: 'Nashik, Maharashtra',
    displayOrder: 10,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: true,
    gallery: [
      {
        id: 'img-gym-1',
        url: '/assets/project-gym-saas.jpg',
        alt: 'FitPulse Pro Gym Dashboard preview',
        caption: 'Member Check-Ins, Renewal Tracking & Revenue Overview',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Gym Management Software Specs', url: '/gym-management-software' },
    ],
    createdAt: '2026-11-16T09:15:00.000Z',
  },
  {
    id: 'proj-5',
    slug: 'shopswift-android-commerce',
    title: 'ShopSwift Android – E-Commerce & Delivery App',
    category: 'Android & Mobile Apps',
    summary:
      'Branded native Android commerce and local delivery application for supermarkets, pharmacies, and distributors with UPI checkout, order tracking, and real-time web admin sync.',
    client: 'Retail Supermarkets, Pharmacies & Local Distributors',
    market: 'Nashik, Mumbai & Tier-2 Cities',
    problemSolved:
      'Local retailers paid high aggregator commissions and lacked their own branded mobile app for direct repeat neighborhood orders.',
    mainFeatures: [
      'Branded native Kotlin Android app with clean catalog browsing and search.',
      'Fast SKU lookup, smart cart checkout, and UPI payment integration.',
      'Delivery partner workflow with live order status and OTP confirmation.',
      'Push notifications for order updates and seasonal store offers.',
      'Real-time web admin panel for inventory, pricing, and dispatch control.',
    ],
    techStack: ['Kotlin', 'Android Jetpack Compose', 'Firebase', 'Next.js Admin', 'REST API'],
    image: '/assets/project-android-app.jpg',
    demoUrl: '',
    hasDemo: false,
    status: 'Custom Mobile Deployment',
    projectType: 'Native Android Application',
    targetAudience: 'Retailers, Pharmacies & E-Commerce Brands',
    visibility: 'published',
    featured: false,
    completionDate: '2026-11-18',
    location: 'Nashik, Maharashtra',
    displayOrder: 11,
    viewsCount: 0,
    trialEnabled: false,
    trialDuration: '',
    isIllustrativePreview: true,
    gallery: [
      {
        id: 'img-android-1',
        url: '/assets/project-android-app.jpg',
        alt: 'ShopSwift Android Mobile Commerce App preview',
        caption: 'Product Catalog, Checkout & Order Tracking Screens',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Android App Development Services', url: '/android-app-development' },
    ],
    createdAt: '2026-11-18T14:20:00.000Z',
  },
  {
    id: 'proj-7',
    slug: 'leadsaathi-pro',
    title: 'LeadSaathi PRO – Business Discovery & CRM Suite',
    category: 'AI & Business Automation',
    summary:
      'Prospecting and CRM workflow platform enabling agencies to organize local business outreach, manage compliant WhatsApp Business communication, and track sales stages.',
    client: 'Digital Agencies & B2B Sales Teams',
    market: 'India',
    problemSolved:
      'Agencies spent hours tracking prospects in scattered spreadsheets without structured opt-out handling or clear deal stage accountability.',
    mainFeatures: [
      'City and category-wise prospect organization for local B2B teams.',
      'Official Meta WhatsApp Business Cloud API template messaging.',
      'Built-in STOP / Opt-Out consent tracking for compliant communication.',
      'Interactive CRM deal stages from New Lead through Proposal Won.',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Meta Cloud API'],
    image: '/assets/hackifypro-office.png',
    demoUrl: '',
    hasDemo: false,
    status: 'Functional Automation System',
    projectType: 'CRM & Outreach Automation',
    targetAudience: 'Agencies & Sales Teams',
    visibility: 'published',
    featured: false,
    completionDate: '2026-10-28',
    location: 'Maharashtra, India',
    displayOrder: 12,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: false,
    gallery: [
      {
        id: 'img-3',
        url: '/assets/hackifypro-office.png',
        alt: 'LeadSaathi PRO CRM Workspace',
        caption: 'Prospect Pipeline & Outreach CRM',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Business Automation Services', url: '/business-automation' },
    ],
    createdAt: '2026-10-28T14:30:00.000Z',
  },
  {
    id: 'proj-8',
    slug: 'drivetrack-driving-school-erp',
    title: 'DriveTrack RTO – Motor Driving School ERP',
    category: 'EdTech & School ERP',
    summary:
      'Operations ERP for motor training schools managing learner admissions, LLR/DL RTO milestones, 21-day practical driving slots, instructor rosters, and fee installments.',
    client: 'Motor Driving Schools & RTO Training Centers',
    market: 'Nashik, Pune & Maharashtra',
    problemSolved:
      'Driving schools relied on paper registers for practical attendance, missed RTO test milestones, and lacked clear visibility into vehicle schedules and pending student fees.',
    mainFeatures: [
      'Student admission profiles tracking LLR/DL milestones and RTO file status.',
      'Automated 21-day practical slot scheduling by vehicle and instructor.',
      'WhatsApp reminders for daily slots, installments, and test dates.',
      'Fee receipt PDF generation and branch-wise revenue ledger.',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js API', 'Tailwind CSS', 'PostgreSQL'],
    image: '/assets/hackifypro-workspace.png',
    demoUrl: '',
    hasDemo: false,
    status: 'Deployable Vertical ERP',
    projectType: 'Vertical Operations ERP',
    targetAudience: 'Motor Driving Schools & Training Academies',
    visibility: 'published',
    featured: false,
    completionDate: '2026-11-24',
    location: 'Nashik, Maharashtra',
    displayOrder: 13,
    viewsCount: 0,
    trialEnabled: true,
    trialDuration: '',
    isIllustrativePreview: false,
    gallery: [
      {
        id: 'img-drive-1',
        url: '/assets/hackifypro-workspace.png',
        alt: 'DriveTrack RTO ERP Console',
        caption: 'Student Batching & Practical Slot Scheduler',
        order: 1,
      },
    ],
    videos: [],
    externalUrls: [
      { label: 'Driving School Software Specs', url: '/driving-school-software' },
    ],
    createdAt: '2026-11-24T12:00:00.000Z',
  },
];
