'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Rocket,
  CheckCircle2,
  Clock,
  Layers,
} from 'lucide-react';
import type { PortfolioProject } from '@/data/portfolio';
import FreeTrialModal from '@/components/shared/FreeTrialModal';

interface Props {
  projects: PortfolioProject[];
  maxVisible?: number;
  showCategoryFilter?: boolean;
}

export default function PortfolioGridClient({
  projects,
  maxVisible,
  showCategoryFilter = true,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [activeTrialProjectId, setActiveTrialProjectId] = useState<string | undefined>(undefined);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === selectedCategory);
    return maxVisible ? base.slice(0, maxVisible) : base;
  }, [projects, selectedCategory, maxVisible]);

  const trialEnabledOptions = useMemo(
    () =>
      projects
        .filter((p) => p.trialEnabled !== false)
        .map((p) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
          trialEnabled: p.trialEnabled,
          trialDuration: p.trialDuration,
        })),
    [projects]
  );

  const openTrialForProject = (projectId: string) => {
    setActiveTrialProjectId(projectId);
    setTrialModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Category Filter Bar */}
      {showCategoryFilter && categories.length > 2 && (
        <div
          className="flex flex-wrap items-center gap-2 border-b border-[#1E293B] pb-4"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-colors ${
                  active
                    ? 'bg-[#00E676] text-[#080B12] font-bold'
                    : 'bg-[#0F1624] text-[#9AA3B8] border border-[#1E293B] hover:text-white hover:border-[#334155]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => {
          const hasExternalDemo = Boolean(
            project.demoUrl && /^https?:\/\//i.test(project.demoUrl.trim())
          );

          return (
            <article
              key={project.id}
              className="rounded-2xl bg-[#0F1624] border border-[#1E293B] hover:border-[#334155] transition-colors flex flex-col overflow-hidden group"
            >
              {/* Screenshot Container */}
              <Link
                href={`/portfolio/${project.slug}`}
                className="relative aspect-[16/10] w-full bg-[#080B12] overflow-hidden block border-b border-[#1E293B]"
              >
                <Image
                  src={project.image || '/assets/hackifypro-workspace.png'}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                {project.isIllustrativePreview && (
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-[#080B12]/85 text-[10px] font-mono text-[#9AA3B8] border border-[#1E293B]">
                    Illustrative UI Preview
                  </span>
                )}
              </Link>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  {/* Clean typographic metadata (Zero-pill discipline) */}
                  <div className="text-[11px] font-mono text-[#00E676] tracking-wide uppercase">
                    {project.category}
                  </div>

                  <h3 className="text-lg font-heading font-bold text-white leading-snug">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="hover:text-[#00E676] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-[#9AA3B8] leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Top 3 Features */}
                  <ul className="space-y-1.5 pt-1">
                    {project.mainFeatures.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="text-xs text-[#CBD5E1] flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00E676] flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Inline Line */}
                  <div className="pt-2 border-t border-[#1E293B]/70 flex items-center space-x-1.5 text-[11px] font-mono text-[#64748B]">
                    <Layers className="w-3 h-3 text-[#38BDF8] flex-shrink-0" />
                    <span className="truncate">{project.techStack.slice(0, 4).join(' · ')}</span>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="pt-2 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {hasExternalDemo ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[115px] py-2.5 px-3 rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/40 text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#080B12] font-mono text-xs font-bold inline-flex items-center justify-center space-x-1.5 transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="flex-1 min-w-[115px] py-2.5 px-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-[#64748B] font-mono text-[11px] inline-flex items-center justify-center space-x-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Demo Coming Soon</span>
                      </span>
                    )}

                    {project.trialEnabled !== false && (
                      <button
                        type="button"
                        onClick={() => openTrialForProject(project.id)}
                        className="flex-1 min-w-[125px] py-2.5 px-3 rounded-xl bg-[#00E676] text-[#080B12] hover:bg-[#00d66d] font-mono text-xs font-bold inline-flex items-center justify-center space-x-1.5 transition-colors"
                      >
                        <Rocket className="w-3.5 h-3.5" />
                        <span>Book Free Trial</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs font-mono">
                    <Link
                      href={`/enquiry?project=${encodeURIComponent(project.title)}`}
                      className="text-[#9AA3B8] hover:text-[#00E676] transition-colors"
                    >
                      Request Similar Project
                    </Link>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="text-[#38BDF8] hover:underline inline-flex items-center space-x-1"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Free Trial Modal */}
      <FreeTrialModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
        projects={trialEnabledOptions}
        selectedProjectId={activeTrialProjectId}
      />
    </div>
  );
}
