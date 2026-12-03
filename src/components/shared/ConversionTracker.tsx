'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { trackSubmissionEvent, SubmissionEventType } from '@/lib/analytics';

interface Props {
  type: SubmissionEventType;
  title: string;
}

export default function ConversionTracker({ type, title }: Props) {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const project = searchParams.get('project');

  useEffect(() => {
    if (id) {
      trackSubmissionEvent(type, id);
    }
  }, [type, id]);

  return (
    <div className="mt-4 p-4 rounded-xl bg-[#080B12] border border-[#1E293B] text-xs font-mono text-[#9AA3B8] space-y-1.5">
      <div className="flex items-center space-x-2">
        <CheckCircle2 className="w-4 h-4 text-[#00E676] flex-shrink-0" />
        <span>
          Reference ID: <strong className="text-white">{id || 'Recorded'}</strong>
        </span>
      </div>
      {project && (
        <div className="text-[11px] text-[#38BDF8] pl-6">
          Selected Project: <strong className="text-white">{project}</strong>
        </div>
      )}
      <div className="text-[11px] text-[#64748B] pl-6">
        {title} logged securely in HackifyPro CRM.
      </div>
    </div>
  );
}
