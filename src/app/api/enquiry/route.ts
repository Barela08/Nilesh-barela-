import { NextRequest, NextResponse } from 'next/server';
import { dbEnquiries } from '@/lib/db';
import { checkRateLimit, checkDuplicateSubmission } from '@/lib/rateLimit';
import { notifyNewLead } from '@/lib/notifications';
import { getClientIp, cleanText, sanitizeHtml } from '@/lib/security';
import { validateEnquiryPayload } from '@/lib/validation';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    const rateCheck = checkRateLimit(ip, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: 'Too many submissions. Please wait a few moments before trying again.' },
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

    const validation = validateEnquiryPayload(body as Record<string, unknown>);
    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        { error: validation.error || 'Please check your form details.' },
        { status: 400 }
      );
    }

    const input = validation.data;

    const hash = `${input.email}_${input.interestedService}_${input.message.slice(0, 30)}`;
    if (checkDuplicateSubmission(ip, hash, 60 * 1000)) {
      return NextResponse.json(
        { error: 'A duplicate enquiry has already been recorded. Our team will contact you shortly.' },
        { status: 409 }
      );
    }

    const enquiry = dbEnquiries.create({
      name: sanitizeHtml(input.name),
      email: input.email,
      phone: input.phone ? sanitizeHtml(input.phone) : undefined,
      company: input.company ? sanitizeHtml(input.company) : undefined,
      interestedService: sanitizeHtml(input.interestedService),
      budgetRange: input.budgetRange ? sanitizeHtml(input.budgetRange) : undefined,
      timeline: input.timeline ? sanitizeHtml(input.timeline) : undefined,
      message: sanitizeHtml(input.message),
      visitorId: body.visitorId ? cleanText(body.visitorId, 64) : undefined,
      ipAddress: ip,
      dpdpConsent: true,
      consentTimestamp: new Date().toISOString(),
      consentPurpose: 'Website Project Enquiry',
    });

    const emailResult = await notifyNewLead('Enquiry', enquiry as unknown as Record<string, unknown>);

    return NextResponse.json({
      success: true,
      id: enquiry.id,
      emailStatus: emailResult.status,
      message: 'Enquiry submitted successfully.',
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to process enquiry. Please try again shortly.' },
      { status: 500 }
    );
  }
}
