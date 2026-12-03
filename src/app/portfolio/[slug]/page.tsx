import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Calendar,
  MapPin,
  Users,
  Layers,
  Rocket,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { dbProjects } from '@/lib/db';
import { company } from '@/data/company';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = dbProjects.getBySlug(slug);
  if (!project || (project.visibility && project.visibility !== 'published')) {
    return { title: 'Project Not Found | HackifyPro' };
  }

  return {
    title: project.seoTitle || `${project.title} | HackifyPro Portfolio`,
    description: project.seoDescription || project.summary,
    alternates: {
      canonical: `${company.websiteUrl}/portfolio/${project.slug}`,
    },
    openGraph: {
      title: project.seoTitle || `${project.title} | HackifyPro`,
      description: project.seoDescription || project.summary,
      url: `${company.websiteUrl}/portfolio/${project.slug}`,
      images: [
        {
          url: project.image.startsWith('http')
            ? project.image
            : `${company.websiteUrl}${project.image}`,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = dbProjects.getBySlug(slug);

  if (!project || (project.visibility && project.visibility !== 'published')) {
    notFound();
  }

  const related = dbProjects
    .getPublished()
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  const isExternalDemo = Boolean(project.demoUrl && /^https?:\/\//i.test(project.demoUrl.trim()));

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: company.websiteUrl },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${company.websiteUrl}/portfolio` },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${company.websiteUrl}/portfolio/${project.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#080B12] text-[#E8EDF5] min-h-screen pt-32 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/portfolio"
          className="inline-flex items-center space-x-2 text-xs font-mono text-[#9AA3B8] hover:text-[#00E676] mb-8 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Main Card */}
        <div className="rounded-3xl bg-[#0F1624] border border-[#1E293B] p-6 sm:p-10 space-y-8">
          <div className="space-y-4">
            <div className="text-xs font-mono text-[#00E676] uppercase tracking-wider">
              {project.category}
              {project.projectType ? ` · ${project.projectType}` : ''}
              {project.status ? ` · ${project.status}` : ''}
            </div>

            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
              {project.title}
            </h1>

            <p className="text-base text-[#9AA3B8] leading-relaxed max-w-4xl">{project.summary}</p>

            {/* Primary Actions Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {project.trialEnabled !== false && (
                <Link
                  href={`/free-trial?project=${encodeURIComponent(project.slug)}`}
                  className="px-6 py-3 rounded-xl bg-[#00E676] text-[#080B12] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#00d66d] transition-colors inline-flex items-center space-x-2"
                >
                  <Rocket className="w-4 h-4" />
                  <span>Book a Free Trial</span>
                </Link>
              )}

              {isExternalDemo ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/40 text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#080B12] font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center space-x-2 transition-colors"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="px-5 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-[#64748B] font-mono text-xs inline-flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Live Demo Coming Soon</span>
                </span>
              )}

              <Link
                href={`/enquiry?project=${encodeURIComponent(project.title)}`}
                className="px-5 py-3 rounded-xl bg-[#080B12] border border-[#1E293B] hover:border-[#00E676] text-white font-mono text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
              >
                <span>Request Similar Project</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#00E676]" />
              </Link>

              <a
                href={`https://wa.me/917414935405?text=${encodeURIComponent(
                  `Hi HackifyPro, I would like to discuss ${project.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl text-[#00E676] hover:underline font-mono text-xs font-semibold inline-flex items-center space-x-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {project.trialEnabled !== false &&
              project.trialDuration &&
              project.trialDuration.trim().length > 0 && (
                <div className="text-xs font-mono text-[#38BDF8]">
                  Configured Trial Period: {project.trialDuration}
                </div>
              )}
          </div>

          {/* Main Showcase Visual */}
          <div className="space-y-2">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#080B12] border border-[#1E293B]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1200px) 100vw, 1100px"
                className="object-cover"
                priority
              />
              {project.isIllustrativePreview && (
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-[#080B12]/85 text-xs font-mono text-[#9AA3B8] border border-[#1E293B]">
                  Illustrative Product UI Preview
                </span>
              )}
            </div>

            {/* Gallery Strip */}
            {project.gallery && project.gallery.length > 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {project.gallery.map((img) => (
                  <div
                    key={img.id}
                    className="rounded-xl overflow-hidden bg-[#080B12] border border-[#1E293B]"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={img.url}
                        alt={img.alt || project.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    {img.caption && (
                      <div className="px-3 py-2 text-[11px] text-[#9AA3B8] border-t border-[#1E293B]">
                        {img.caption}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Metadata Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#080B12] border border-[#1E293B]">
              <div className="text-[11px] font-mono text-[#64748B] uppercase flex items-center space-x-1.5 mb-1">
                <Users className="w-3.5 h-3.5 text-[#00E676]" />
                <span>Ideal Audience</span>
              </div>
              <div className="text-sm font-semibold text-white">{project.client}</div>
            </div>
            <div className="p-4 rounded-xl bg-[#080B12] border border-[#1E293B]">
              <div className="text-[11px] font-mono text-[#64748B] uppercase flex items-center space-x-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Target Market</span>
              </div>
              <div className="text-sm font-semibold text-white">{project.market}</div>
            </div>
            <div className="p-4 rounded-xl bg-[#080B12] border border-[#1E293B]">
              <div className="text-[11px] font-mono text-[#64748B] uppercase flex items-center space-x-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#00E676]" />
                <span>Status</span>
              </div>
              <div className="text-sm font-semibold text-white">{project.status}</div>
            </div>
          </div>

          {/* Challenge, Features & Tech Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
            <div className="lg:col-span-5 space-y-6">
              {project.problemSolved && (
                <div className="p-6 rounded-2xl bg-[#080B12] border border-[#1E293B]">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#38BDF8] mb-3">
                    Business Problem Addressed
                  </h2>
                  <p className="text-sm text-[#9AA3B8] leading-relaxed">{project.problemSolved}</p>
                </div>
              )}

              <div className="p-6 rounded-2xl bg-[#080B12] border border-[#1E293B]">
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#00E676] mb-3 flex items-center space-x-2">
                  <Layers className="w-4 h-4" />
                  <span>Technology Stack</span>
                </h2>
                <div className="text-sm font-mono text-[#E8EDF5] leading-relaxed">
                  {project.techStack.join(' · ')}
                </div>
              </div>

              {project.externalUrls && project.externalUrls.length > 0 && (
                <div className="p-6 rounded-2xl bg-[#080B12] border border-[#1E293B]">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#9AA3B8] mb-3">
                    Related Capability Pages
                  </h2>
                  <div className="space-y-2">
                    {project.externalUrls.map((lnk) =>
                      lnk.url.startsWith('http') ? (
                        <a
                          key={lnk.url}
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 rounded-xl bg-[#0F1624] border border-[#1E293B] hover:border-[#00E676] text-xs font-mono text-white transition-colors"
                        >
                          <span>{lnk.label}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#00E676]" />
                        </a>
                      ) : (
                        <Link
                          key={lnk.url}
                          href={lnk.url}
                          className="flex items-center justify-between p-3 rounded-xl bg-[#0F1624] border border-[#1E293B] hover:border-[#00E676] text-xs font-mono text-white transition-colors"
                        >
                          <span>{lnk.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#00E676]" />
                        </Link>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#080B12] border border-[#1E293B]">
                <h2 className="text-lg font-heading font-bold text-white mb-5">
                  Key Features &amp; Modules
                </h2>
                <div className="space-y-3">
                  {project.mainFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start space-x-3 p-3.5 rounded-xl bg-[#0F1624] border border-[#1E293B]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00E676] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-[#E8EDF5] leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#080B12] border border-[#00E676]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-heading font-bold text-white">
                    Need a tailored version of {project.title}?
                  </h3>
                  <p className="text-xs text-[#9AA3B8] mt-1">
                    Get a clear scope estimate and customization plan from our Nashik team.
                  </p>
                </div>
                <Link
                  href={`/request-quote?project=${encodeURIComponent(project.title)}`}
                  className="px-5 py-3 rounded-xl bg-[#00E676] text-[#080B12] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#00d66d] transition-colors whitespace-nowrap text-center"
                >
                  Request Custom Quote
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-heading font-extrabold text-white">
                More Projects by HackifyPro
              </h2>
              <Link
                href="/portfolio"
                className="text-xs font-mono text-[#00E676] hover:underline flex items-center"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/portfolio/${item.slug}`}
                  className="rounded-2xl bg-[#0F1624] border border-[#1E293B] overflow-hidden hover:border-[#334155] transition-colors group flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#080B12]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-mono text-[#00E676] uppercase">
                        {item.category}
                      </div>
                      <h3 className="text-sm font-heading font-bold text-white group-hover:text-[#00E676] mt-1">
                        {item.title}
                      </h3>
                    </div>
                    <div className="mt-4 text-xs font-mono text-[#38BDF8] flex items-center">
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
