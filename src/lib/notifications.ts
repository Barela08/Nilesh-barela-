import nodemailer from 'nodemailer';
import { dbEmailLogs } from './db';
import { escapeHtml, getNotificationSubject, LeadSubmissionType } from './validation';

function getTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const user = process.env.SMTP_USER || process.env.ADMIN_EMAIL || process.env.BUSINESS_EMAIL || 'hackifypro@gmail.com';
  const pass = process.env.SMTP_PASS;

  if (!pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
}

function formatPhoneForWhatsApp(phone?: string): string {
  if (!phone) return '';
  const clean = phone.replace(/[^0-9]/g, '');
  if (clean.length === 10) return `91${clean}`;
  return clean;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface NotificationResult {
  sent: boolean;
  status: 'sent' | 'failed' | 'skipped_unconfigured';
  attempts: number;
  reason?: string;
  error?: string;
  logId: string;
}

export function getConfiguredAdminRecipients(): string[] {
  const adminEmail = process.env.ADMIN_EMAIL || '';
  const businessEmail = process.env.BUSINESS_EMAIL || 'hackifypro@gmail.com';
  const founderEmail = process.env.FOUNDER_EMAIL || 'barelanilesh483@gmail.com';
  return Array.from(
    new Set([adminEmail, businessEmail, founderEmail].map((e) => e.trim()).filter(Boolean))
  );
}

export async function notifyNewLead(
  type: LeadSubmissionType,
  data: Record<string, unknown>
): Promise<NotificationResult> {
  const adminEmail = process.env.ADMIN_EMAIL || '';
  const businessEmail = process.env.BUSINESS_EMAIL || 'hackifypro@gmail.com';
  const smtpUser = process.env.SMTP_USER || adminEmail || businessEmail;
  const fromEmail = process.env.SMTP_FROM || `"HackifyPro Agency" <${smtpUser}>`;

  const recipients = getConfiguredAdminRecipients();
  const recipientHeader = recipients.join(', ');

  const submissionId = String(data.id || 'N/A');
  const leadName = String(data.fullName || data.name || 'Client');
  const leadEmail = String(data.email || 'Not provided');
  const leadPhone = data.phone ? String(data.phone) : '';
  const serviceOrProject = String(
    data.projectTitle ||
      data.serviceRequired ||
      data.interestedService ||
      data.requiredService ||
      'General Inquiry'
  );
  const messageText = String(
    data.message ||
      data.projectDescription ||
      data.additionalRequirements ||
      data.notes ||
      (type === 'Free Trial' ? `Requested free trial access for ${serviceOrProject}.` : 'No additional notes provided.')
  );
  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const baseSubject = getNotificationSubject(type);
  const subject = `${baseSubject} (${submissionId})`;

  const transporter = getTransporter();
  if (!transporter) {
    const log = dbEmailLogs.record({
      submissionType: type,
      submissionId,
      recipient: recipientHeader,
      subject,
      status: 'skipped_unconfigured',
      attempts: 0,
      error: 'SMTP_PASS environment variable is not configured on the server.',
    });
    return {
      sent: false,
      status: 'skipped_unconfigured',
      attempts: 0,
      reason: 'SMTP_PASS environment variable is not configured.',
      logId: log.id,
    };
  }

  const safeName = escapeHtml(leadName);
  const safeEmail = escapeHtml(leadEmail);
  const safePhone = leadPhone ? escapeHtml(leadPhone) : 'Not provided';
  const safeService = escapeHtml(serviceOrProject);
  const safeMessage = escapeHtml(messageText);
  const safeId = escapeHtml(submissionId);
  const safeTimestamp = escapeHtml(timestamp);

  const detailRows: { label: string; valueHtml: string }[] = [
    { label: 'Submission Type', valueHtml: escapeHtml(type) },
    { label: 'Submission ID', valueHtml: `<strong>${safeId}</strong>` },
    { label: 'Date & Time (IST)', valueHtml: safeTimestamp },
    { label: 'Customer Name', valueHtml: safeName },
    {
      label: 'Customer Email',
      valueHtml: `<a href="mailto:${encodeURIComponent(leadEmail)}" style="color:#38BDF8;text-decoration:none;">${safeEmail}</a>`,
    },
    { label: 'Phone Number', valueHtml: safePhone },
    { label: type === 'Free Trial' ? 'Selected Project' : 'Selected Service', valueHtml: `<strong>${safeService}</strong>` },
  ];

  if (type === 'Appointment') {
    detailRows.push(
      { label: 'Preferred Date', valueHtml: escapeHtml(String(data.preferredDate || 'N/A')) },
      { label: 'Preferred Time', valueHtml: escapeHtml(String(data.preferredTime || 'N/A')) }
    );
  }
  if (type === 'Free Trial' && data.trialDuration) {
    detailRows.push({
      label: 'Configured Trial Duration',
      valueHtml: escapeHtml(String(data.trialDuration)),
    });
  }
  detailRows.push({
    label: 'Message / Details',
    valueHtml: `<div style="white-space:pre-wrap;background:#080B12;padding:12px;border-radius:8px;border:1px solid #1E293B;color:#E8EDF5;">${safeMessage}</div>`,
  });

  const rowsHtml = detailRows
    .map(
      (r) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #1E293B;color:#9AA3B8;font-size:13px;font-weight:600;width:34%;vertical-align:top;">${r.label}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #1E293B;color:#E8EDF5;font-size:14px;vertical-align:top;">${r.valueHtml}</td>
      </tr>`
    )
    .join('');

  const waNumber = formatPhoneForWhatsApp(leadPhone);
  const waButtonHtml = waNumber
    ? `<a href="https://wa.me/${waNumber}?text=${encodeURIComponent(
        `Hi ${leadName}, thank you for contacting HackifyPro regarding ${serviceOrProject}.`
      )}" style="display:inline-block;padding:10px 16px;background:#00E676;color:#080B12;text-decoration:none;font-size:13px;font-weight:700;border-radius:8px;margin-right:8px;">WhatsApp Client</a>`
    : '';

  const adminHtml = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:#05070C;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#E8EDF5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#05070C;padding:28px 14px;">
    <tr><td align="center">
      <table width="100%" style="max-width:640px;background:#0F1624;border:1px solid #1E293B;border-radius:14px;overflow:hidden;">
        <tr>
          <td style="padding:22px 26px;background:#080B12;border-bottom:1px solid #1E293B;">
            <span style="font-size:20px;font-weight:800;color:#FFFFFF;">Hackify<span style="color:#00E676;">Pro</span></span>
            <span style="float:right;font-size:11px;font-weight:700;color:#00E676;text-transform:uppercase;">${escapeHtml(type)}</span>
          </td>
        </tr>
        <tr>
          <td style="padding:22px 26px 10px 26px;">
            <h2 style="margin:0 0 8px 0;font-size:19px;color:#FFFFFF;">${escapeHtml(baseSubject)}</h2>
            <p style="margin:0;font-size:13px;color:#9AA3B8;">A new submission was captured on the HackifyPro website.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 26px 18px 26px;">
            ${waButtonHtml}
            <a href="mailto:${encodeURIComponent(leadEmail)}?subject=${encodeURIComponent(
              `Re: ${baseSubject} (${submissionId})`
            )}" style="display:inline-block;padding:10px 16px;background:#1E293B;color:#E8EDF5;border:1px solid #38BDF8;text-decoration:none;font-size:13px;font-weight:600;border-radius:8px;">Reply via Email</a>
          </td>
        </tr>
        <tr>
          <td style="padding:0 26px 24px 26px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0E17;border:1px solid #1E293B;border-radius:10px;border-collapse:separate;overflow:hidden;">
              ${rowsHtml}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 26px;background:#080B12;border-top:1px solid #1E293B;text-align:center;font-size:12px;color:#64748B;">
            HackifyPro IT &amp; Software Development Agency &bull; Nashik, Maharashtra, India
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const adminText = [
    baseSubject,
    `Submission ID: ${submissionId}`,
    `Submission Type: ${type}`,
    `Date/Time (IST): ${timestamp}`,
    `Name: ${leadName}`,
    `Email: ${leadEmail}`,
    `Phone: ${leadPhone || 'Not provided'}`,
    `${type === 'Free Trial' ? 'Selected Project' : 'Service'}: ${serviceOrProject}`,
    type === 'Appointment' ? `Preferred Slot: ${String(data.preferredDate || '')} at ${String(data.preferredTime || '')}` : '',
    `Message: ${messageText}`,
  ]
    .filter(Boolean)
    .join('\n');

  const maxAttempts = 3;
  let lastError = '';

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const info = await transporter.sendMail({
        from: fromEmail,
        to: recipientHeader,
        subject,
        text: adminText,
        html: adminHtml,
        replyTo: leadEmail.includes('@') ? leadEmail : undefined,
      });

      const log = dbEmailLogs.record({
        submissionType: type,
        submissionId,
        recipient: recipientHeader,
        subject,
        status: 'sent',
        attempts: attempt,
        messageId: info.messageId,
      });

      // Best-effort client acknowledgment (never fails admin notification)
      if (leadEmail.includes('@')) {
        transporter
          .sendMail({
            from: fromEmail,
            to: leadEmail,
            subject: `We Received Your ${type} Request – HackifyPro (${submissionId})`,
            text: `Hello ${leadName},\n\nThank you for contacting HackifyPro. We have received your ${type.toLowerCase()} request regarding ${serviceOrProject}.\nReference ID: ${submissionId}\n\nOur team will review your request and respond shortly.\n\nRegards,\nHackifyPro Team\nhttps://www.nileshbarela.site`,
          })
          .catch(() => {});
      }

      return {
        sent: true,
        status: 'sent',
        attempts: attempt,
        logId: log.id,
      };
    } catch (err: unknown) {
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt < maxAttempts) {
        await delay(300 * attempt);
      }
    }
  }

  const log = dbEmailLogs.record({
    submissionType: type,
    submissionId,
    recipient: recipientHeader,
    subject,
    status: 'failed',
    attempts: maxAttempts,
    error: lastError || 'Unknown SMTP failure',
  });

  return {
    sent: false,
    status: 'failed',
    attempts: maxAttempts,
    error: lastError,
    logId: log.id,
  };
}
