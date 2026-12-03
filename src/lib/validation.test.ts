import test from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeHtml,
  getNotificationSubject,
  isExternalHttpUrl,
  isSafeHttpOrRelativeUrl,
  isValidEmailAddress,
  isValidLeadStatus,
  isValidOptionalPhone,
  validateAppointmentPayload,
  validateEnquiryPayload,
  validateFreeTrialPayload,
  validateQuotePayload,
} from './validation';

test('escapeHtml neutralizes HTML injection characters', () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script> & \'test\''),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;test&#39;'
  );
});

test('email and optional phone validation enforce strict bounds', () => {
  assert.equal(isValidEmailAddress('client@company.in'), true);
  assert.equal(isValidEmailAddress('not-an-email'), false);

  assert.equal(isValidOptionalPhone(''), true);
  assert.equal(isValidOptionalPhone(undefined), true);
  assert.equal(isValidOptionalPhone('+91 9876543210'), true);
  assert.equal(isValidOptionalPhone('123'), false);
  assert.equal(isValidOptionalPhone('javascript:alert(1)'), false);
});

test('URL safety rejects javascript: and protocol-relative URLs', () => {
  assert.equal(isSafeHttpOrRelativeUrl('/portfolio/resto-os'), true);
  assert.equal(isSafeHttpOrRelativeUrl('https://www.nileshbarela.site'), true);
  assert.equal(isSafeHttpOrRelativeUrl('//evil.example.com'), false);
  assert.equal(isSafeHttpOrRelativeUrl('javascript:alert(1)'), false);

  assert.equal(isExternalHttpUrl('https://example.com'), true);
  assert.equal(isExternalHttpUrl('/restaurant-management-software'), false);
});

test('notification subjects match HackifyPro agency standards', () => {
  assert.equal(getNotificationSubject('Enquiry'), 'New Website Enquiry – HackifyPro');
  assert.equal(getNotificationSubject('Appointment'), 'New Appointment Booking – HackifyPro');
  assert.equal(getNotificationSubject('Quote'), 'New Quotation Request – HackifyPro');
  assert.equal(getNotificationSubject('Free Trial'), 'New Free Trial Request – HackifyPro');
});

test('validateFreeTrialPayload accepts minimal fields without phone and rejects missing consent', () => {
  const ok = validateFreeTrialPayload({
    name: 'Aarav Patil',
    email: 'aarav@example.com',
    projectId: 'proj-qr-menu',
    projectTitle: 'Restaurant QR Menu Platform',
    dpdpConsent: true,
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.data?.phone, undefined);
  assert.equal(ok.data?.projectId, 'proj-qr-menu');

  const noConsent = validateFreeTrialPayload({
    name: 'Aarav Patil',
    email: 'aarav@example.com',
    projectId: 'proj-qr-menu',
    dpdpConsent: false,
  });
  assert.equal(noConsent.valid, false);

  const omittedConsent = validateFreeTrialPayload({
    name: 'Aarav Patil',
    email: 'aarav@example.com',
    projectId: 'proj-qr-menu',
  });
  assert.equal(omittedConsent.valid, false);
});

test('validateEnquiryPayload & validateQuotePayload work with minimal frictionless fields', () => {
  const enq = validateEnquiryPayload({
    name: 'Priya Deshmukh',
    email: 'priya@business.in',
    interestedService: 'Website Development',
    message: 'Need a fast corporate website for our Nashik clinic.',
    dpdpConsent: true,
  });
  assert.equal(enq.valid, true);
  assert.equal(enq.data?.phone, undefined);

  const quote = validateQuotePayload({
    name: 'Rohan Joshi',
    email: 'rohan@cafe.in',
    requiredService: 'Restaurant Management Systems',
    additionalRequirements: 'QR menu with kitchen display and GST billing.',
    dpdpConsent: true,
  });
  assert.equal(quote.valid, true);
  assert.equal(quote.data?.estimatedBudget, 'To be discussed');
});

test('validateAppointmentPayload rejects past dates and accepts upcoming slots without phone', () => {
  const refDate = new Date('2026-12-03T10:00:00Z');
  const past = validateAppointmentPayload(
    {
      fullName: 'Vikram Kulkarni',
      email: 'vikram@example.com',
      preferredDate: '2026-12-01',
      preferredTime: '11:00 AM',
      projectDescription: 'Discuss ERP modernization',
      dpdpConsent: true,
    },
    refDate
  );
  assert.equal(past.valid, false);

  const future = validateAppointmentPayload(
    {
      fullName: 'Vikram Kulkarni',
      email: 'vikram@example.com',
      preferredDate: '2026-12-10',
      preferredTime: '11:00 AM',
      projectDescription: 'Discuss ERP modernization',
      dpdpConsent: true,
    },
    refDate
  );
  assert.equal(future.valid, true);
  assert.equal(future.data?.phone, undefined);
});

test('lead status allowlist validates trial and CRM statuses cleanly', () => {
  assert.equal(isValidLeadStatus('trial', 'approved'), true);
  assert.equal(isValidLeadStatus('trial', 'completed'), true);
  assert.equal(isValidLeadStatus('trial', 'hacked_status'), false);
  assert.equal(isValidLeadStatus('enquiry', 'converted'), true);
  assert.equal(isValidLeadStatus('quote', 'rejected'), true);
});
