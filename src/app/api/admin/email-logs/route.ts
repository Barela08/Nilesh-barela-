import { NextRequest, NextResponse } from 'next/server';
import { dbEmailLogs } from '@/lib/db';
import { authenticateAdminRequest } from '@/lib/security';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const auth = authenticateAdminRequest(req);
    if (!auth.authenticated) {
      return NextResponse.json(
        { error: auth.error || 'Unauthorized. Admin session required.' },
        { status: auth.status || 401 }
      );
    }

    const logs = dbEmailLogs.getAll(250);
    const smtpConfigured = Boolean(process.env.SMTP_PASS);
    const configuredRecipients = Array.from(
      new Set(
        [
          process.env.ADMIN_EMAIL || '',
          process.env.BUSINESS_EMAIL || 'hackifypro@gmail.com',
          process.env.FOUNDER_EMAIL || 'barelanilesh483@gmail.com',
        ]
          .map((e) => e.trim())
          .filter(Boolean)
      )
    );

    return NextResponse.json({
      success: true,
      smtpConfigured,
      configuredRecipients,
      logs,
      stats: {
        total: logs.length,
        sent: logs.filter((l) => l.status === 'sent').length,
        failed: logs.filter((l) => l.status === 'failed').length,
        skipped: logs.filter((l) => l.status === 'skipped_unconfigured').length,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch email notification logs' }, { status: 500 });
  }
}
