'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Mail, RefreshCw, CheckCircle2, AlertTriangle, XCircle, Send } from 'lucide-react';
import type { EmailNotificationLog } from '@/lib/db';

interface EmailLogsResponse {
  smtpConfigured: boolean;
  configuredRecipients: string[];
  logs: EmailNotificationLog[];
  stats: {
    total: number;
    sent: number;
    failed: number;
    skipped: number;
  };
}

export default function EmailLogsPanel() {
  const [data, setData] = useState<EmailLogsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [testing, setTesting] = useState(false);
  const [testNotice, setTestNotice] = useState<string>('');

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/email-logs');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleTestEmail = async () => {
    setTesting(true);
    setTestNotice('');
    try {
      const res = await fetch('/api/admin/test-email', { method: 'POST' });
      const json = await res.json();
      setTestNotice(json.message || json.error || 'Test email request completed.');
      await fetchLogs();
    } catch {
      setTestNotice('Failed to run test email request.');
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* SMTP Status Banner */}
      <div className="p-5 rounded-2xl bg-[#0F1624] border border-[#1E293B] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4 text-[#00E676]" />
            <h3 className="text-base font-heading font-bold text-white">
              Email Notification Delivery &amp; SMTP Status
            </h3>
          </div>
          <p className="text-xs text-[#9AA3B8]">
            Recipients:{' '}
            <span className="font-mono text-[#E8EDF5]">
              {data?.configuredRecipients?.join(', ') || 'Loading...'}
            </span>
          </p>
          {data && !data.smtpConfigured && (
            <p className="text-xs text-amber-300 font-mono">
              SMTP_PASS is not configured in server environment variables. Leads are still safely saved to database and logged below as skipped_unconfigured.
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchLogs}
            className="px-3.5 py-2 rounded-lg bg-[#080B12] border border-[#1E293B] text-xs font-mono text-white hover:border-[#38BDF8] inline-flex items-center space-x-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            disabled={testing}
            onClick={handleTestEmail}
            className="px-4 py-2 rounded-lg bg-[#00E676] text-[#080B12] text-xs font-mono font-bold hover:bg-[#00d66d] inline-flex items-center space-x-1.5 disabled:opacity-60"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{testing ? 'Sending...' : 'Send Test Email'}</span>
          </button>
        </div>
      </div>

      {testNotice && (
        <div className="p-3.5 rounded-xl bg-[#0F1624] border border-[#38BDF8]/40 text-xs font-mono text-[#38BDF8]">
          {testNotice}
        </div>
      )}

      {/* Delivery Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0F1624] border border-[#1E293B]">
          <div className="text-[11px] font-mono text-[#64748B] uppercase">Total Logged</div>
          <div className="text-2xl font-heading font-extrabold text-white mt-1 tabular-nums">
            {data?.stats.total ?? 0}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1624] border border-[#1E293B]">
          <div className="text-[11px] font-mono text-[#64748B] uppercase">Delivered (Sent)</div>
          <div className="text-2xl font-heading font-extrabold text-[#00E676] mt-1 tabular-nums">
            {data?.stats.sent ?? 0}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1624] border border-[#1E293B]">
          <div className="text-[11px] font-mono text-[#64748B] uppercase">Skipped (No SMTP)</div>
          <div className="text-2xl font-heading font-extrabold text-amber-300 mt-1 tabular-nums">
            {data?.stats.skipped ?? 0}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[#0F1624] border border-[#1E293B]">
          <div className="text-[11px] font-mono text-[#64748B] uppercase">Failed</div>
          <div className="text-2xl font-heading font-extrabold text-red-400 mt-1 tabular-nums">
            {data?.stats.failed ?? 0}
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="rounded-2xl bg-[#0F1624] border border-[#1E293B] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E293B] bg-[#080B12] text-[11px] font-mono uppercase text-[#64748B]">
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Type &amp; Ref</th>
                <th className="py-3.5 px-4">Subject &amp; Recipient</th>
                <th className="py-3.5 px-4">Attempts</th>
                <th className="py-3.5 px-4">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B] text-xs">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-[#64748B] font-mono">
                    Loading email notification logs...
                  </td>
                </tr>
              ) : !data?.logs?.length ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-[#64748B] font-mono">
                    No email notifications have been triggered yet.
                  </td>
                </tr>
              ) : (
                data.logs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#141D30]/50">
                    <td className="py-3.5 px-4 align-top">
                      {log.status === 'sent' ? (
                        <span className="inline-flex items-center space-x-1 text-[#00E676] font-mono font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>SENT</span>
                        </span>
                      ) : log.status === 'skipped_unconfigured' ? (
                        <span className="inline-flex items-center space-x-1 text-amber-300 font-mono font-bold">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>SKIPPED</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 text-red-400 font-mono font-bold">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>FAILED</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono">
                      <div className="text-white font-semibold">{log.submissionType}</div>
                      <div className="text-[10px] text-[#64748B]">{log.submissionId}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-md">
                      <div className="text-white font-medium">{log.subject}</div>
                      <div className="text-[11px] font-mono text-[#38BDF8] truncate">
                        To: {log.recipient}
                      </div>
                      {log.error && (
                        <div className="text-[11px] text-amber-300/90 mt-1">{log.error}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono text-[#9AA3B8]">
                      {log.attempts}
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono text-[11px] text-[#9AA3B8] whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
