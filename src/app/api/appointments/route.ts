import { NextRequest, NextResponse } from 'next/server';
import { dbAppointments } from '@/lib/db';
import { checkRateLimit, checkDuplicateSubmission } from '@/lib/rateLimit';
import { notifyNewLead } from '@/lib/notifications';
import { getClientIp, cleanText, sanitizeHtml } from '@/lib/security';
import { validateAppointmentPayload } from '@/lib/validation';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    const rateCheck = checkRateLimit(ip, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes before submitting again.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid submission data.' }, { status: 400 });
    }

    if (body.hp_website_trap || body.b_url) {
      return NextResponse.json({ error: 'Bot activity detected.' }, { status: 400 });
    }

    const validation = validateAppointmentPayload(body as Record<string, unknown>);
    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        { error: validation.error || 'Please fill in all required appointment fields.' },
        { status: 400 }
      );
    }

    const input = validation.data;

    const hash = `${input.email}_${input.preferredDate}_${input.preferredTime}`;
    if (checkDuplicateSubmission(ip, hash, 60 * 1000)) {
      return NextResponse.json(
        { error: 'A duplicate appointment request was already received. Please check your confirmation.' },
        { status: 409 }
      );
    }

    const appointment = dbAppointments.create({
      fullName: sanitizeHtml(input.fullName),
      email: input.email,
      phone: input.phone ? sanitizeHtml(input.phone) : undefined,
      companyName: input.companyName ? sanitizeHtml(input.companyName) : undefined,
      serviceRequired: sanitizeHtml(input.serviceRequired),
      preferredDate: sanitizeHtml(input.preferredDate),
      preferredTime: sanitizeHtml(input.preferredTime),
      projectBudget: input.projectBudget ? sanitizeHtml(input.projectBudget) : undefined,
      projectDescription: sanitizeHtml(input.projectDescription),
      visitorId: body.visitorId ? cleanText(body.visitorId, 64) : undefined,
      ipAddress: ip,
      dpdpConsent: true,
      consentTimestamp: new Date().toISOString(),
      consentPurpose: 'Consultation Appointment Booking',
    });

    const emailResult = await notifyNewLead('Appointment', appointment as unknown as Record<string, unknown>);

    return NextResponse.json({
      success: true,
      id: appointment.id,
      emailStatus: emailResult.status,
      message: 'Appointment scheduled successfully.',
    });
  } catch {
    return NextResponse.json(
      { error: 'An unexpected server error occurred. Please try again shortly.' },
      { status: 500 }
    );
  }
}
