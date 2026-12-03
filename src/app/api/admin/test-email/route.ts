import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { authenticateAdminRequest } from '@/lib/security';
import { dbEmailLogs } from '@/lib/db';
import { getConfiguredAdminRecipients } from '@/lib/notifications';

export async function POST(req: NextRequest) {
  try {
    // 1. Mandatory Admin Authentication
    const auth = authenticateAdminRequest(req, 'manage_security');
    if (!auth.authenticated) {
      return NextResponse.json(
        { error: auth.error || 'Unauthorized. Admin credentials required to send test emails.' },
        { status: auth.status || 401 }
      );
    }

    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = parseInt(process.env.SMTP_PORT || '465', 10);
    const user = process.env.SMTP_USER || process.env.BUSINESS_EMAIL || 'hackifypro@gmail.com';
    const pass = process.env.SMTP_PASS;
    const recipients = getConfiguredAdminRecipients();
    const recipientHeader = recipients.join(', ');
    const subject = '[HackifyPro Test] Email Notification System Verified';

    if (!pass) {
      dbEmailLogs.record({
        submissionType: 'System Test',
        submissionId: `test_${Date.now()}`,
        recipient: recipientHeader,
        subject,
        status: 'skipped_unconfigured',
        attempts: 0,
        error: 'SMTP_PASS is not configured in environment variables.',
      });

      return NextResponse.json(
        {
          success: false,
          message: 'SMTP_PASS is not configured in environment variables. Configure SMTP credentials to enable live email delivery.',
        },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.verify();

    const info = await transporter.sendMail({
      from: `"HackifyPro System" <${user}>`,
      to: recipientHeader,
      subject,
      text: 'Your HackifyPro email dispatch service is configured and operational.',
      html: `
        <div style="font-family: sans-serif; padding: 20px; background-color: #05070C; color: #E8EDF5; border-radius: 8px;">
          <h2 style="color: #00E676;">Email Notifications Verified</h2>
          <p>Your HackifyPro SMTP configuration has been successfully verified.</p>
          <p style="color: #9AA3B8; font-size: 12px;">Sent from HackifyPro Web Platform &bull; ${new Date().toISOString()}</p>
        </div>
      `,
    });

    dbEmailLogs.record({
      submissionType: 'System Test',
      submissionId: `test_${Date.now()}`,
      recipient: recipientHeader,
      subject,
      status: 'sent',
      attempts: 1,
      messageId: info.messageId,
    });

    return NextResponse.json({
      success: true,
      message: `Test email sent successfully to ${recipientHeader}`,
      messageId: info.messageId,
    });
  } catch (error: any) {
    const errMsg = error?.message || 'Failed to authenticate with SMTP server.';
    dbEmailLogs.record({
      submissionType: 'System Test',
      submissionId: `test_${Date.now()}`,
      recipient: getConfiguredAdminRecipients().join(', '),
      subject: '[HackifyPro Test] Email Notification System Verified',
      status: 'failed',
      attempts: 1,
      error: errMsg,
    });

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to authenticate with SMTP server.',
      },
      { status: 500 }
    );
  }
}
