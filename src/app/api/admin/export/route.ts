import { NextRequest, NextResponse } from 'next/server';
import { dbAppointments, dbEnquiries, dbQuotes, dbTrials } from '@/lib/db';
import { authenticateAdminRequest, sanitizeCsvCell } from '@/lib/security';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const auth = authenticateAdminRequest(req, 'export_data');
    if (!auth.authenticated) {
      return NextResponse.json(
        { error: auth.error || 'Unauthorized. Admin session required.' },
        { status: auth.status || 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const filterType = (searchParams.get('type') || 'all').toLowerCase();

    const appointments = dbAppointments.getAll();
    const enquiries = dbEnquiries.getAll();
    const quotes = dbQuotes.getAll();
    const trials = dbTrials.getAll();

    const rows: string[] = [];
    rows.push(
      [
        'Type',
        'Reference ID',
        'Name',
        'Email',
        'Phone',
        'Service / Project',
        'Details',
        'Status',
        'Internal Notes',
        'Date Submitted',
      ].join(',')
    );

    if (filterType === 'all' || filterType === 'appointment' || filterType === 'appointments') {
      for (const a of appointments) {
        rows.push(
          [
            sanitizeCsvCell('Appointment'),
            sanitizeCsvCell(a.id),
            sanitizeCsvCell(a.fullName),
            sanitizeCsvCell(a.email),
            sanitizeCsvCell(a.phone || ''),
            sanitizeCsvCell(a.serviceRequired),
            sanitizeCsvCell(`${a.preferredDate} ${a.preferredTime} — ${a.projectDescription}`),
            sanitizeCsvCell(a.status),
            sanitizeCsvCell(a.notes || ''),
            sanitizeCsvCell(a.createdAt),
          ].join(',')
        );
      }
    }

    if (filterType === 'all' || filterType === 'enquiry' || filterType === 'enquiries') {
      for (const e of enquiries) {
        rows.push(
          [
            sanitizeCsvCell('Enquiry'),
            sanitizeCsvCell(e.id),
            sanitizeCsvCell(e.name),
            sanitizeCsvCell(e.email),
            sanitizeCsvCell(e.phone || ''),
            sanitizeCsvCell(e.interestedService),
            sanitizeCsvCell(e.message),
            sanitizeCsvCell(e.status),
            sanitizeCsvCell(e.notes || ''),
            sanitizeCsvCell(e.createdAt),
          ].join(',')
        );
      }
    }

    if (filterType === 'all' || filterType === 'quote' || filterType === 'quotes') {
      for (const q of quotes) {
        rows.push(
          [
            sanitizeCsvCell('Quote'),
            sanitizeCsvCell(q.id),
            sanitizeCsvCell(q.name),
            sanitizeCsvCell(q.email),
            sanitizeCsvCell(q.phone || ''),
            sanitizeCsvCell(q.requiredService),
            sanitizeCsvCell(q.additionalRequirements || q.projectScope),
            sanitizeCsvCell(q.status),
            sanitizeCsvCell(q.notes || ''),
            sanitizeCsvCell(q.createdAt),
          ].join(',')
        );
      }
    }

    if (filterType === 'all' || filterType === 'trial' || filterType === 'trials') {
      for (const t of trials) {
        rows.push(
          [
            sanitizeCsvCell('Free Trial'),
            sanitizeCsvCell(t.id),
            sanitizeCsvCell(t.name),
            sanitizeCsvCell(t.email),
            sanitizeCsvCell(t.phone || ''),
            sanitizeCsvCell(t.projectTitle),
            sanitizeCsvCell(t.trialDuration ? `Trial Duration: ${t.trialDuration}` : 'Free Trial Request'),
            sanitizeCsvCell(t.status),
            sanitizeCsvCell(t.notes || ''),
            sanitizeCsvCell(t.createdAt),
          ].join(',')
        );
      }
    }

    const csvContent = rows.join('\r\n');

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="hackifypro-leads-${filterType}-${new Date().toISOString().split('T')[0]}.csv"`,
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to export CSV' }, { status: 500 });
  }
}
