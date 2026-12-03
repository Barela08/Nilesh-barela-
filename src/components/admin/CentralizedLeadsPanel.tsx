'use client';

import React, { useMemo, useState } from 'react';
import {
  Search,
  Download,
  RefreshCw,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Trash2,
  Eye,
  X,
  Save,
  Rocket,
  Calendar,
  FileText,
  Mail,
} from 'lucide-react';
import type { Appointment, Enquiry, QuoteRequest, TrialBooking } from '@/lib/db';

export type UnifiedLeadType = 'enquiry' | 'appointment' | 'quote' | 'trial';

interface UnifiedLead {
  id: string;
  type: UnifiedLeadType;
  name: string;
  email: string;
  phone?: string;
  topic: string;
  summary: string;
  status: string;
  notes?: string;
  createdAt: string;
  extra?: string;
}

interface LeadMetrics {
  totalLeads: number;
  totalAppointments: number;
  totalEnquiries: number;
  totalQuotes: number;
  totalTrials: number;
  pendingAppointments: number;
  newEnquiries: number;
  newQuotes: number;
  newTrials: number;
  contactedLeads: number;
  convertedCustomers: number;
}

interface Props {
  enquiries: Enquiry[];
  appointments: Appointment[];
  quotes: QuoteRequest[];
  trials: TrialBooking[];
  metrics: LeadMetrics;
  initialSubTab?: 'all' | UnifiedLeadType;
  onRefresh: () => void;
  onUpdateLead: (
    type: UnifiedLeadType,
    id: string,
    updates: { status?: string; notes?: string }
  ) => Promise<void>;
  onDeleteLead: (type: UnifiedLeadType, id: string) => Promise<void>;
}

const STATUS_OPTIONS: Record<UnifiedLeadType, string[]> = {
  enquiry: ['new', 'pending', 'contacted', 'qualified', 'converted', 'rejected', 'archived'],
  appointment: ['new', 'pending', 'contacted', 'scheduled', 'converted', 'completed', 'rejected', 'archived'],
  quote: ['new', 'pending', 'contacted', 'estimating', 'proposal_sent', 'converted', 'accepted', 'rejected', 'archived'],
  trial: ['new', 'pending', 'contacted', 'approved', 'rejected', 'completed'],
};

const TYPE_LABEL: Record<UnifiedLeadType, string> = {
  enquiry: 'Enquiry',
  appointment: 'Appointment',
  quote: 'Quotation',
  trial: 'Free Trial',
};

export default function CentralizedLeadsPanel({
  enquiries,
  appointments,
  quotes,
  trials,
  metrics,
  initialSubTab = 'all',
  onRefresh,
  onUpdateLead,
  onDeleteLead,
}: Props) {
  const [subTab, setSubTab] = useState<'all' | UnifiedLeadType>(initialSubTab);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [dateRange, setDateRange] = useState<'all' | 'today' | '7d' | '30d'>('all');
  const [selectedLead, setSelectedLead] = useState<UnifiedLead | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);

  const unifiedLeads = useMemo<UnifiedLead[]>(() => {
    const list: UnifiedLead[] = [
      ...enquiries.map((e) => ({
        id: e.id,
        type: 'enquiry' as const,
        name: e.name,
        email: e.email,
        phone: e.phone,
        topic: e.interestedService,
        summary: e.message,
        status: e.status,
        notes: e.notes,
        createdAt: e.createdAt,
      })),
      ...appointments.map((a) => ({
        id: a.id,
        type: 'appointment' as const,
        name: a.fullName,
        email: a.email,
        phone: a.phone,
        topic: a.serviceRequired,
        summary: a.projectDescription,
        status: a.status,
        notes: a.notes,
        createdAt: a.createdAt,
        extra: `${a.preferredDate} · ${a.preferredTime}`,
      })),
      ...quotes.map((q) => ({
        id: q.id,
        type: 'quote' as const,
        name: q.name,
        email: q.email,
        phone: q.phone,
        topic: q.requiredService,
        summary: q.additionalRequirements || q.projectScope,
        status: q.status,
        notes: q.notes,
        createdAt: q.createdAt,
      })),
      ...trials.map((t) => ({
        id: t.id,
        type: 'trial' as const,
        name: t.name,
        email: t.email,
        phone: t.phone,
        topic: t.projectTitle,
        summary: t.trialDuration ? `Configured Trial: ${t.trialDuration}` : 'Free Trial Access Request',
        status: t.status,
        notes: t.notes,
        createdAt: t.createdAt,
      })),
    ];

    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [enquiries, appointments, quotes, trials]);

  const uniqueTopics = useMemo(() => {
    return Array.from(new Set(unifiedLeads.map((l) => l.topic).filter(Boolean))).sort();
  }, [unifiedLeads]);

  const filteredLeads = useMemo(() => {
    const now = Date.now();
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    return unifiedLeads.filter((lead) => {
      if (subTab !== 'all' && lead.type !== subTab) return false;
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (serviceFilter !== 'all' && lead.topic !== serviceFilter) return false;

      if (dateRange !== 'all') {
        const ts = new Date(lead.createdAt).getTime();
        if (dateRange === 'today' && ts < todayStart.getTime()) return false;
        if (dateRange === '7d' && ts < now - 7 * 24 * 60 * 60 * 1000) return false;
        if (dateRange === '30d' && ts < now - 30 * 24 * 60 * 60 * 1000) return false;
      }

      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${lead.name} ${lead.email} ${lead.phone || ''} ${lead.topic} ${lead.id} ${lead.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [unifiedLeads, subTab, statusFilter, serviceFilter, dateRange, search]);

  const handleQuickStatus = async (lead: UnifiedLead, nextStatus: string) => {
    setSavingId(lead.id);
    try {
      await onUpdateLead(lead.type, lead.id, { status: nextStatus });
      if (selectedLead?.id === lead.id) {
        setSelectedLead({ ...selectedLead, status: nextStatus });
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    setSavingId(selectedLead.id);
    try {
      await onUpdateLead(selectedLead.type, selectedLead.id, { notes: notesDraft });
      setSelectedLead({ ...selectedLead, notes: notesDraft });
    } finally {
      setSavingId(null);
    }
  };

  const statusTone = (status: string) => {
    const s = status.toLowerCase();
    if (['converted', 'approved', 'accepted', 'completed'].includes(s)) {
      return 'text-[#00E676] bg-[#00E676]/10 border-[#00E676]/30';
    }
    if (['contacted', 'qualified', 'scheduled', 'proposal_sent', 'estimating'].includes(s)) {
      return 'text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/30';
    }
    if (['rejected', 'declined', 'cancelled', 'archived'].includes(s)) {
      return 'text-red-400 bg-red-500/10 border-red-500/30';
    }
    return 'text-amber-300 bg-amber-500/10 border-amber-500/30';
  };

  return (
    <div className="space-y-6">
      {/* KPI Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: 'Total Leads', value: metrics.totalLeads, color: 'text-white' },
          { label: 'New Enquiries', value: metrics.newEnquiries, color: 'text-[#00E676]' },
          { label: 'Pending Appts', value: metrics.pendingAppointments, color: 'text-[#38BDF8]' },
          { label: 'Quote Requests', value: metrics.totalQuotes, color: 'text-amber-300' },
          { label: 'Trial Bookings', value: metrics.totalTrials, color: 'text-[#00E676]' },
          { label: 'Contacted', value: metrics.contactedLeads, color: 'text-[#38BDF8]' },
          { label: 'Converted', value: metrics.convertedCustomers, color: 'text-[#00E676]' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="p-4 rounded-xl bg-[#0F1624] border border-[#1E293B]"
          >
            <div className="text-[11px] font-mono text-[#64748B] uppercase">{kpi.label}</div>
            <div className={`text-2xl font-heading font-extrabold mt-1 tabular-nums ${kpi.color}`}>
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      {/* Category Sub-Tabs & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E293B] pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: `All (${unifiedLeads.length})` },
            { id: 'enquiry', label: `Enquiries (${enquiries.length})` },
            { id: 'appointment', label: `Appointments (${appointments.length})` },
            { id: 'quote', label: `Quotations (${quotes.length})` },
            { id: 'trial', label: `Free Trials (${trials.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id as 'all' | UnifiedLeadType)}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-colors ${
                subTab === tab.id
                  ? 'bg-[#00E676] text-[#080B12] font-bold'
                  : 'bg-[#0F1624] border border-[#1E293B] text-[#9AA3B8] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRefresh}
            className="px-3 py-2 rounded-lg bg-[#0F1624] border border-[#1E293B] hover:border-[#38BDF8] text-xs font-mono text-[#E8EDF5] inline-flex items-center space-x-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          <a
            href={`/api/admin/export?type=${subTab}`}
            className="px-3.5 py-2 rounded-lg bg-[#00E676]/10 border border-[#00E676]/40 hover:bg-[#00E676] hover:text-[#080B12] text-xs font-mono font-bold text-[#00E676] inline-flex items-center space-x-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </a>
        </div>
      </div>

      {/* Filters Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search name, email, ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#0F1624] border border-[#1E293B] text-xs text-white focus:border-[#00E676] focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-[#0F1624] border border-[#1E293B] text-xs text-white focus:border-[#00E676] focus:outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="pending">Pending</option>
          <option value="contacted">Contacted</option>
          <option value="approved">Approved</option>
          <option value="converted">Converted</option>
          <option value="completed">Completed</option>
          <option value="rejected">Rejected</option>
          <option value="archived">Archived</option>
        </select>

        <select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-[#0F1624] border border-[#1E293B] text-xs text-white focus:border-[#00E676] focus:outline-none"
        >
          <option value="all">All Services &amp; Projects</option>
          {uniqueTopics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>

        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value as 'all' | 'today' | '7d' | '30d')}
          className="px-3 py-2.5 rounded-xl bg-[#0F1624] border border-[#1E293B] text-xs text-white focus:border-[#00E676] focus:outline-none"
        >
          <option value="all">All Dates</option>
          <option value="today">Today</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
        </select>
      </div>

      {/* Leads Table */}
      <div className="rounded-2xl bg-[#0F1624] border border-[#1E293B] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E293B] bg-[#080B12] text-[11px] font-mono uppercase text-[#64748B]">
                <th className="py-3.5 px-4">Type &amp; Ref</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Service / Project</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Submitted</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B] text-xs">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#64748B] font-mono">
                    No matching submissions found.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr key={`${lead.type}-${lead.id}`} className="hover:bg-[#141D30]/60 transition-colors">
                    <td className="py-3.5 px-4 align-top">
                      <div className="flex items-center space-x-1.5 font-mono font-bold text-white">
                        {lead.type === 'trial' && <Rocket className="w-3.5 h-3.5 text-[#00E676]" />}
                        {lead.type === 'appointment' && <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />}
                        {lead.type === 'quote' && <FileText className="w-3.5 h-3.5 text-amber-300" />}
                        {lead.type === 'enquiry' && <Mail className="w-3.5 h-3.5 text-[#00E676]" />}
                        <span>{TYPE_LABEL[lead.type]}</span>
                      </div>
                      <div className="text-[10px] font-mono text-[#64748B] mt-0.5">{lead.id}</div>
                    </td>

                    <td className="py-3.5 px-4 align-top">
                      <div className="font-semibold text-white">{lead.name}</div>
                      <div className="text-[#38BDF8] font-mono text-[11px]">{lead.email}</div>
                      {lead.phone && (
                        <div className="text-[#9AA3B8] font-mono text-[11px]">{lead.phone}</div>
                      )}
                    </td>

                    <td className="py-3.5 px-4 align-top max-w-xs">
                      <div className="font-medium text-white">{lead.topic}</div>
                      {lead.extra && (
                        <div className="text-[11px] font-mono text-[#00E676] mt-0.5">{lead.extra}</div>
                      )}
                      <div className="text-[#9AA3B8] line-clamp-2 mt-0.5">{lead.summary}</div>
                    </td>

                    <td className="py-3.5 px-4 align-top">
                      <select
                        disabled={savingId === lead.id}
                        value={lead.status}
                        onChange={(e) => handleQuickStatus(lead, e.target.value)}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-semibold uppercase focus:outline-none ${statusTone(
                          lead.status
                        )}`}
                      >
                        {STATUS_OPTIONS[lead.type].map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0F1624] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-3.5 px-4 align-top font-mono text-[11px] text-[#9AA3B8] whitespace-nowrap">
                      {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                      <div className="text-[10px] text-[#64748B]">
                        {new Date(lead.createdAt).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 align-top">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          title="View Details & Notes"
                          onClick={() => {
                            setSelectedLead(lead);
                            setNotesDraft(lead.notes || '');
                          }}
                          className="p-1.5 rounded-lg bg-[#080B12] border border-[#1E293B] text-[#E8EDF5] hover:border-[#38BDF8]"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Mark Contacted"
                          disabled={savingId === lead.id}
                          onClick={() => handleQuickStatus(lead, 'contacted')}
                          className="p-1.5 rounded-lg bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#080B12]"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          title={lead.type === 'trial' ? 'Approve Trial' : 'Mark Converted'}
                          disabled={savingId === lead.id}
                          onClick={() =>
                            handleQuickStatus(lead, lead.type === 'trial' ? 'approved' : 'converted')
                          }
                          className="p-1.5 rounded-lg bg-[#00E676]/10 border border-[#00E676]/30 text-[#00E676] hover:bg-[#00E676] hover:text-[#080B12]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Reject"
                          disabled={savingId === lead.id}
                          onClick={() => handleQuickStatus(lead, 'rejected')}
                          className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Delete Record"
                          onClick={() => onDeleteLead(lead.type, lead.id)}
                          className="p-1.5 rounded-lg bg-[#080B12] border border-[#1E293B] text-[#64748B] hover:text-red-400 hover:border-red-500/40"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Detail & Internal Notes Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl rounded-2xl bg-[#0F1624] border border-[#1E293B] p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#1E293B] pb-4">
              <div>
                <div className="text-xs font-mono text-[#00E676] uppercase">
                  {TYPE_LABEL[selectedLead.type]} · {selectedLead.id}
                </div>
                <h3 className="text-xl font-heading font-bold text-white mt-1">
                  {selectedLead.name}
                </h3>
                <div className="text-xs font-mono text-[#38BDF8]">{selectedLead.email}</div>
                {selectedLead.phone && (
                  <div className="text-xs font-mono text-[#9AA3B8]">{selectedLead.phone}</div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="p-1.5 rounded-lg text-[#9AA3B8] hover:text-white hover:bg-[#1E293B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <div className="text-[11px] font-mono text-[#64748B] uppercase">Service / Project</div>
                <div className="text-white font-semibold mt-0.5">{selectedLead.topic}</div>
              </div>
              {selectedLead.extra && (
                <div>
                  <div className="text-[11px] font-mono text-[#64748B] uppercase">Schedule</div>
                  <div className="text-[#00E676] font-mono text-xs mt-0.5">{selectedLead.extra}</div>
                </div>
              )}
              <div>
                <div className="text-[11px] font-mono text-[#64748B] uppercase">Submitted Message</div>
                <div className="p-3.5 rounded-xl bg-[#080B12] border border-[#1E293B] text-xs text-[#E8EDF5] whitespace-pre-wrap mt-1">
                  {selectedLead.summary}
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-mono text-[#64748B] uppercase mb-1">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Add call notes, trial access credentials sent, or follow-up dates..."
                  className="w-full p-3 rounded-xl bg-[#080B12] border border-[#1E293B] text-xs text-white focus:border-[#00E676] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#1E293B]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickStatus(selectedLead, 'contacted')}
                  className="px-3 py-2 rounded-lg bg-[#38BDF8]/15 text-[#38BDF8] text-xs font-mono font-bold"
                >
                  Mark Contacted
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleQuickStatus(
                      selectedLead,
                      selectedLead.type === 'trial' ? 'approved' : 'converted'
                    )
                  }
                  className="px-3 py-2 rounded-lg bg-[#00E676]/15 text-[#00E676] text-xs font-mono font-bold"
                >
                  {selectedLead.type === 'trial' ? 'Approve Trial' : 'Mark Converted'}
                </button>
              </div>
              <button
                type="button"
                disabled={savingId === selectedLead.id}
                onClick={handleSaveNotes}
                className="px-4 py-2 rounded-lg bg-[#00E676] text-[#080B12] text-xs font-mono font-bold inline-flex items-center space-x-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Notes</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
