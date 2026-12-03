import { NextRequest, NextResponse } from 'next/server';
import { dbProjects, dbTrials } from '@/lib/db';
import { checkRateLimit, checkDuplicateSubmission } from '@/lib/rateLimit';
import { notifyNewLead } from '@/lib/notifications';
import { getClientIp, cleanText, sanitizeHtml } from '@/lib/security';
import { validateFreeTrialPayload } from '@/lib/validation';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    const rateCheck = checkRateLimit(ip, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: 'Too many trial requests. Please wait a few minutes before trying again.' },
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

    const validation = validateFreeTrialPayload(body as Record<string, unknown>);
    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        { error: validation.error || 'Please check your form entries.' },
        { status: 400 }
      );
    }

    const input = validation.data;

    // Look up project from DB to verify trial eligibility & configured duration
    const allProjects = dbProjects.getPublished();
    const matchedProject = allProjects.find(
      (p) => p.id === input.projectId || p.slug === input.projectId || p.title === input.projectTitle
    );

    if (matchedProject && matchedProject.trialEnabled === false) {
      return NextResponse.json(
        { error: 'Free trial is currently not enabled for the selected project.' },
        { status: 400 }
      );
    }

    const resolvedProjectId = matchedProject?.id || input.projectId || 'custom-project';
    const resolvedProjectSlug = matchedProject?.slug || input.projectId || 'custom-project';
    const resolvedProjectTitle = matchedProject?.title || input.projectTitle;
    const configuredDuration = matchedProject?.trialDuration?.trim() || undefined;

    const dedupeHash = `trial_${input.email}_${resolvedProjectId}`;
    if (checkDuplicateSubmission(ip, dedupeHash, 60 * 1000)) {
      return NextResponse.json(
        { error: 'A free trial request for this project was already received. We will contact you shortly.' },
        { status: 409 }
      );
    }

    const trial = dbTrials.create({
      name: sanitizeHtml(input.name),
      email: input.email,
      phone: input.phone ? sanitizeHtml(input.phone) : undefined,
      projectId: sanitizeHtml(resolvedProjectId),
      projectSlug: sanitizeHtml(resolvedProjectSlug),
      projectTitle: sanitizeHtml(resolvedProjectTitle),
      trialDuration: configuredDuration ? sanitizeHtml(configuredDuration) : undefined,
      notes: input.notes ? sanitizeHtml(input.notes) : undefined,
      visitorId: body.visitorId ? cleanText(body.visitorId, 64) : undefined,
      ipAddress: ip,
      dpdpConsent: true,
      consentTimestamp: new Date().toISOString(),
      consentPurpose: 'Free Trial Access Request',
    });

    const emailResult = await notifyNewLead('Free Trial', trial as unknown as Record<string, unknown>);

    return NextResponse.json({
      success: true,
      id: trial.id,
      projectTitle: trial.projectTitle,
      emailStatus: emailResult.status,
      message: 'Free trial request submitted successfully.',
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to submit free trial request. Please try again shortly.' },
      { status: 500 }
    );
  }
}
