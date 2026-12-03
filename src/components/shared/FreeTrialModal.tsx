'use client';

import React, { useEffect } from 'react';
import { X, Rocket } from 'lucide-react';
import FreeTrialForm, { TrialProjectOption } from '@/components/forms/FreeTrialForm';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  projects: TrialProjectOption[];
  selectedProjectId?: string;
}

export default function FreeTrialModal({ isOpen, onClose, projects, selectedProjectId }: Props) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#05070C]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="free-trial-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#0F1624] border border-[#1E293B] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-lg text-[#9AA3B8] hover:text-white hover:bg-[#1E293B]/60 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#00E676]/10 border border-[#00E676]/30 flex items-center justify-center text-[#00E676]">
            <Rocket className="w-5 h-5" />
          </div>
          <div>
            <h2 id="free-trial-modal-title" className="text-xl font-heading font-extrabold text-white">
              Book a Free Trial
            </h2>
            <p className="text-xs text-[#9AA3B8]">
              Evaluate HackifyPro software hands-on before committing.
            </p>
          </div>
        </div>

        <FreeTrialForm
          projects={projects}
          initialProjectId={selectedProjectId}
          onSuccessInline={() => {}}
        />
      </div>
    </div>
  );
}
