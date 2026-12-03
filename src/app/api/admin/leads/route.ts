import { NextRequest, NextResponse } from 'next/server';
import { dbAppointments, dbEnquiries, dbQuotes, dbTrials, dbAdminActivity } from '@/lib/db';
import { authenticateAdminRequest, verifyAdminSessionToken, cleanText } from '@/lib/security';
import { isContactedStatus, isConvertedStatus, isPendingStatus, isValidLeadStatus } from '@/lib/validation';

export const dynamic = 'force-dynamic';

function getAdminEmail(req: NextRequest): string {
  const authHeader = req.headers.get('authorization');
  const token = authHeader?.replace('Bearer ', '') || req.cookies.get('hp_admin_auth')?.value;
  if (token) {
    const verified = verifyAdminSessionToken(token);
    if (verified.valid && verified.email) return verified.email;
  }
  return 'admin@hackifypro.com';
}

export async function GET(req: NextRequest) {
  try {
    const auth = authenticateAdminRequest(req);
    if (!auth.authenticated) {
      return NextResponse.json(
        { error: auth.error || 'Unauthorized. Admin session required.' },
        { status: auth.status || 401 }
      );
    }

    const appointments = dbAppointments.getAll();
    const enquiries = dbEnquiries.getAll();
    const quotes = dbQuotes.getAll();
    const trials = dbTrials.getAll();

    const allStatuses = [
      ...appointments.map((a) => a.status),
      ...enquiries.map((e) => e.status),
      ...quotes.map((q) => q.status),
      ...trials.map((t) => t.status),
    ];

    return NextResponse.json({
      success: true,
      data: {
        appointments,
        enquiries,
        quotes,
        trials,
        metrics: {
          totalLeads: appointments.length + enquiries.length + quotes.length + trials.length,
          totalAppointments: appointments.length,
          totalEnquiries: enquiries.length,
          totalQuotes: quotes.length,
          totalTrials: trials.length,
          newAppointments: appointments.filter((a) => isPendingStatus(a.status)).length,
          pendingAppointments: appointments.filter((a) => isPendingStatus(a.status)).length,
          newEnquiries: enquiries.filter((e) => isPendingStatus(e.status)).length,
          newQuotes: quotes.filter((q) => isPendingStatus(q.status)).length,
          newTrials: trials.filter((t) => isPendingStatus(t.status)).length,
          contactedLeads: allStatuses.filter((s) => isContactedStatus(s)).length,
          convertedCustomers: allStatuses.filter((s) => isConvertedStatus(s)).length,
        },
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const auth = authenticateAdminRequest(req, 'manage_leads');
    if (!auth.authenticated) {
      return NextResponse.json(
        { error: auth.error || 'Unauthorized. Admin session required.' },
        { status: auth.status || 401 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const type = cleanText(body.type, 20).toLowerCase() as 'appointment' | 'enquiry' | 'quote' | 'trial';
    const id = cleanText(body.id, 60);

    if (!['appointment', 'enquiry', 'quote', 'trial'].includes(type) || !id) {
      return NextResponse.json({ error: 'Valid type and id are required' }, { status: 400 });
    }

    const updates: Record<string, unknown> = {};
    if (body.status !== undefined) {
      const status = cleanText(body.status, 30).toLowerCase();
      if (!isValidLeadStatus(type, status)) {
        return NextResponse.json({ error: `Invalid status "${status}" for ${type}` }, { status: 400 });
      }
      updates.status = status;
    }
    if (body.notes !== undefined) updates.notes = cleanText(body.notes, 1500);
    if (body.priority !== undefined && ['low', 'medium', 'high'].includes(body.priority)) {
      updates.priority = body.priority;
    }
    if (body.followUpDate !== undefined) updates.followUpDate = cleanText(body.followUpDate, 50);
    if (body.meetingLink !== undefined) updates.meetingLink = cleanText(body.meetingLink, 300);
    if (body.isRead !== undefined) updates.isRead = Boolean(body.isRead);
    if (body.isSpam !== undefined) updates.isSpam = Boolean(body.isSpam);

    let updated = null;
    if (type === 'appointment') {
      updated = dbAppointments.updateDetails(id, updates);
    } else if (type === 'enquiry') {
      updated = dbEnquiries.updateDetails(id, updates);
    } else if (type === 'quote') {
      updated = dbQuotes.updateDetails(id, updates);
    } else if (type === 'trial') {
      updated = dbTrials.updateDetails(id, updates);
    }

    if (!updated) {
      return NextResponse.json({ error: 'Record not found' }, { status: 404 });
    }

    dbAdminActivity.log({
      action: 'UPDATE_LEAD',
      targetType: 'lead',
      targetId: id,
      description: `Updated ${type} ${id}: status=${String(updates.status || 'unchanged')}`,
      adminEmail: getAdminEmail(req),
    });

    return NextResponse.json({ success: true, record: updated });
  } catch {
    return NextResponse.json({ error: 'Failed to update record' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const auth = authenticateAdminRequest(req, 'delete_leads');
    if (!auth.authenticated) {
      return NextResponse.json(
        { error: auth.error || 'Unauthorized. Admin session required.' },
        { status: auth.status || 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const type = (searchParams.get('type') || '').toLowerCase();
    const id = searchParams.get('id');

    if (!type || !id) {
      return NextResponse.json({ error: 'Type and ID are required' }, { status: 400 });
    }

    let deleted = false;
    if (type === 'appointment') {
      deleted = dbAppointments.delete(id);
    } else if (type === 'enquiry') {
      deleted = dbEnquiries.delete(id);
    } else if (type === 'quote') {
      deleted = dbQuotes.delete(id);
    } else if (type === 'trial') {
      deleted = dbTrials.delete(id);
    }

    if (!deleted) {
      return NextResponse.json({ error: 'Record not found or already deleted' }, { status: 404 });
    }

    dbAdminActivity.log({
      action: 'DELETE_LEAD',
      targetType: 'lead',
      targetId: id,
      description: `Deleted ${type} record: ${id}`,
      adminEmail: getAdminEmail(req),
    });

    return NextResponse.json({ success: true, message: `${type} deleted successfully` });
  } catch {
    return NextResponse.json({ error: 'Failed to delete lead record' }, { status: 500 });
  }
}
