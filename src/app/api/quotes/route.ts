import { NextRequest, NextResponse } from 'next/server';
import { dbQuotes } from '@/lib/db';
import { checkRateLimit, checkDuplicateSubmission } from '@/lib/rateLimit';
import { notifyNewLead } from '@/lib/notifications';
import { getClientIp, cleanText, sanitizeHtml } from '@/lib/security';
import { validateQuotePayload } from '@/lib/validation';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    const rateCheck = checkRateLimit(ip, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait before submitting another quote request.' },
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

    const validation = validateQuotePayload(body as Record<string, unknown>);
    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        { error: validation.error || 'Please provide all required quotation details.' },
        { status: 400 }
      );
    }

    const input = validation.data;

    const hash = `${input.email}_${input.requiredService}_${input.additionalRequirements.slice(0, 30)}`;
    if (checkDuplicateSubmission(ip, hash, 60 * 1000)) {
      return NextResponse.json(
        { error: 'Your quotation request has already been registered. A proposal is being generated.' },
        { status: 409 }
      );
    }

    const quote = dbQuotes.create({
      name: sanitizeHtml(input.name),
      email: input.email,
      phone: input.phone ? sanitizeHtml(input.phone) : undefined,
      company: input.company ? sanitizeHtml(input.company) : undefined,
      requiredService: sanitizeHtml(input.requiredService),
      projectScope: sanitizeHtml(input.projectScope),
      estimatedBudget: sanitizeHtml(input.estimatedBudget),
      expectedTimeline: sanitizeHtml(input.expectedTimeline),
      additionalRequirements: sanitizeHtml(input.additionalRequirements),
      visitorId: body.visitorId ? cleanText(body.visitorId, 64) : undefined,
      ipAddress: ip,
      dpdpConsent: true,
      consentTimestamp: new Date().toISOString(),
      consentPurpose: 'Project Quotation Request',
    });

    const emailResult = await notifyNewLead('Quote', quote as unknown as Record<string, unknown>);

    return NextResponse.json({
      success: true,
      id: quote.id,
      emailStatus: emailResult.status,
      message: 'Quotation request received successfully.',
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to submit quote request. Please try again shortly.' },
      { status: 500 }
    );
  }
}
