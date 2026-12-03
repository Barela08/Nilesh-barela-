/**
 * Pure validation, formatting, and CRM business-logic helpers.
 * Zero framework or I/O dependencies so every rule is unit-testable with node:test.
 */

export type LeadSubmissionType = 'Enquiry' | 'Appointment' | 'Quote' | 'Free Trial' | 'Contact';

export type TrialStatus = 'new' | 'pending' | 'contacted' | 'approved' | 'rejected' | 'completed';

export const ALLOWED_TRIAL_STATUSES: readonly TrialStatus[] = [
  'new',
  'pending',
  'contacted',
  'approved',
  'rejected',
  'completed',
] as const;

export const ALLOWED_ENQUIRY_STATUSES = [
  'new',
  'pending',
  'contacted',
  'qualified',
  'converted',
  'rejected',
  'archived',
  'closed',
] as const;

export const ALLOWED_APPOINTMENT_STATUSES = [
  'new',
  'pending',
  'contacted',
  'scheduled',
  'converted',
  'completed',
  'rejected',
  'archived',
  'cancelled',
] as const;

export const ALLOWED_QUOTE_STATUSES = [
  'new',
  'pending',
  'contacted',
  'estimating',
  'proposal_sent',
  'converted',
  'accepted',
  'rejected',
  'archived',
  'declined',
] as const;

export function normalizeText(input: unknown, maxLength: number = 1000): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isValidEmailAddress(email: string): boolean {
  if (!email || email.length > 150) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim());
}

export function isValidOptionalPhone(phone?: string): boolean {
  if (!phone || !phone.trim()) return true;
  const trimmed = phone.trim();
  if (!/^[+]?[0-9\s\-()]{7,20}$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isSafeHttpOrRelativeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isExternalHttpUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getNotificationSubject(type: LeadSubmissionType): string {
  switch (type) {
    case 'Enquiry':
      return 'New Website Enquiry – HackifyPro';
    case 'Appointment':
      return 'New Appointment Booking – HackifyPro';
    case 'Quote':
      return 'New Quotation Request – HackifyPro';
    case 'Free Trial':
      return 'New Free Trial Request – HackifyPro';
    case 'Contact':
      return 'New Contact Submission – HackifyPro';
  }
}

export interface ValidationResult<T> {
  valid: boolean;
  error?: string;
  data?: T;
}

export interface ValidatedTrialInput {
  name: string;
  email: string;
  phone?: string;
  projectId: string;
  projectTitle: string;
  notes?: string;
}

export function validateFreeTrialPayload(body: Record<string, unknown>): ValidationResult<ValidatedTrialInput> {
  const name = normalizeText(body.name, 100);
  const email = normalizeText(body.email, 120).toLowerCase();
  const phone = normalizeText(body.phone, 25);
  const projectId = normalizeText(body.projectId || body.projectSlug, 100);
  const projectTitle = normalizeText(body.projectTitle || body.selectedProject, 150);
  const notes = normalizeText(body.notes || body.message, 1500);

  if (!name) {
    return { valid: false, error: 'Full name is required.' };
  }
  if (!email || !isValidEmailAddress(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!isValidOptionalPhone(phone)) {
    return { valid: false, error: 'Please enter a valid phone number or leave it blank.' };
  }
  if (!projectId && !projectTitle) {
    return { valid: false, error: 'Please select a project for your free trial.' };
  }
  if (body.dpdpConsent !== true && body.privacyConsent !== true) {
    return { valid: false, error: 'Please confirm privacy consent before submitting.' };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      phone: phone || undefined,
      projectId,
      projectTitle,
      notes: notes || undefined,
    },
  };
}

export interface ValidatedEnquiryInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  interestedService: string;
  budgetRange?: string;
  timeline?: string;
  message: string;
}

export function validateEnquiryPayload(body: Record<string, unknown>): ValidationResult<ValidatedEnquiryInput> {
  const name = normalizeText(body.name, 100);
  const email = normalizeText(body.email, 120).toLowerCase();
  const phone = normalizeText(body.phone, 25);
  const company = normalizeText(body.company, 120);
  const interestedService = normalizeText(body.interestedService || 'Website Development', 100);
  const budgetRange = normalizeText(body.budgetRange, 60);
  const timeline = normalizeText(body.timeline, 60);
  const message = normalizeText(body.message, 3000);

  if (!name || !email || !message) {
    return { valid: false, error: 'Full name, email address, and project description are required.' };
  }
  if (!isValidEmailAddress(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!isValidOptionalPhone(phone)) {
    return { valid: false, error: 'Please enter a valid phone number or leave it blank.' };
  }
  if (body.dpdpConsent !== true && body.privacyConsent !== true) {
    return { valid: false, error: 'Please confirm privacy consent before submitting.' };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      phone: phone || undefined,
      company: company || undefined,
      interestedService,
      budgetRange: budgetRange || undefined,
      timeline: timeline || undefined,
      message,
    },
  };
}

export interface ValidatedQuoteInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  requiredService: string;
  projectScope: string;
  estimatedBudget: string;
  expectedTimeline: string;
  additionalRequirements: string;
}

export function validateQuotePayload(body: Record<string, unknown>): ValidationResult<ValidatedQuoteInput> {
  const name = normalizeText(body.name, 100);
  const email = normalizeText(body.email, 120).toLowerCase();
  const phone = normalizeText(body.phone, 25);
  const company = normalizeText(body.company, 120);
  const requiredService = normalizeText(body.requiredService, 100);
  const projectScope = normalizeText(body.projectScope || 'Custom Project', 100);
  const estimatedBudget = normalizeText(body.estimatedBudget || 'To be discussed', 60);
  const expectedTimeline = normalizeText(body.expectedTimeline || 'Flexible', 60);
  const additionalRequirements = normalizeText(body.additionalRequirements || body.requirements, 3000);

  if (!name || !email || !requiredService || !additionalRequirements) {
    return { valid: false, error: 'Name, email, required service, and project requirements are required.' };
  }
  if (!isValidEmailAddress(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!isValidOptionalPhone(phone)) {
    return { valid: false, error: 'Please enter a valid phone number or leave it blank.' };
  }
  if (body.dpdpConsent !== true && body.privacyConsent !== true) {
    return { valid: false, error: 'Please confirm privacy consent before submitting.' };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      phone: phone || undefined,
      company: company || undefined,
      requiredService,
      projectScope,
      estimatedBudget,
      expectedTimeline,
      additionalRequirements,
    },
  };
}

export interface ValidatedAppointmentInput {
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTime: string;
  projectBudget?: string;
  projectDescription: string;
}

export function validateAppointmentPayload(
  body: Record<string, unknown>,
  referenceNow: Date = new Date()
): ValidationResult<ValidatedAppointmentInput> {
  const fullName = normalizeText(body.fullName || body.name, 100);
  const email = normalizeText(body.email, 120).toLowerCase();
  const phone = normalizeText(body.phone, 25);
  const companyName = normalizeText(body.companyName || body.company, 120);
  const serviceRequired = normalizeText(body.serviceRequired || body.purpose || 'Free Consultation', 100);
  const preferredDate = normalizeText(body.preferredDate, 30);
  const preferredTime = normalizeText(body.preferredTime, 30);
  const projectBudget = normalizeText(body.projectBudget, 60);
  const projectDescription = normalizeText(body.projectDescription || body.purposeDetails || body.purpose, 3000);

  if (!fullName || !email || !preferredDate || !preferredTime || !projectDescription) {
    return { valid: false, error: 'Name, email, preferred date, preferred time, and meeting purpose are required.' };
  }
  if (!isValidEmailAddress(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!isValidOptionalPhone(phone)) {
    return { valid: false, error: 'Please enter a valid phone number or leave it blank.' };
  }
  if (body.dpdpConsent !== true && body.privacyConsent !== true) {
    return { valid: false, error: 'Please confirm privacy consent before submitting.' };
  }

  const selectedDate = new Date(`${preferredDate}T00:00:00`);
  if (Number.isNaN(selectedDate.getTime())) {
    return { valid: false, error: 'Invalid appointment date format.' };
  }

  const today = new Date(referenceNow);
  today.setHours(0, 0, 0, 0);

  const maxFuture = new Date(today);
  maxFuture.setDate(maxFuture.getDate() + 365);

  if (selectedDate < today) {
    return { valid: false, error: 'Cannot book an appointment in the past. Please select an upcoming date.' };
  }
  if (selectedDate > maxFuture) {
    return { valid: false, error: 'Appointments can only be scheduled up to 1 year in advance.' };
  }

  return {
    valid: true,
    data: {
      fullName,
      email,
      phone: phone || undefined,
      companyName: companyName || undefined,
      serviceRequired,
      preferredDate,
      preferredTime,
      projectBudget: projectBudget || undefined,
      projectDescription,
    },
  };
}

export function isValidLeadStatus(type: 'enquiry' | 'appointment' | 'quote' | 'trial', status: string): boolean {
  if (type === 'trial') return (ALLOWED_TRIAL_STATUSES as readonly string[]).includes(status);
  if (type === 'enquiry') return (ALLOWED_ENQUIRY_STATUSES as readonly string[]).includes(status);
  if (type === 'appointment') return (ALLOWED_APPOINTMENT_STATUSES as readonly string[]).includes(status);
  if (type === 'quote') return (ALLOWED_QUOTE_STATUSES as readonly string[]).includes(status);
  return false;
}

export function isConvertedStatus(status: string): boolean {
  return ['converted', 'accepted', 'approved', 'completed'].includes(status.toLowerCase());
}

export function isContactedStatus(status: string): boolean {
  return ['contacted', 'qualified', 'scheduled', 'estimating', 'proposal_sent'].includes(status.toLowerCase());
}

export function isPendingStatus(status: string): boolean {
  return ['new', 'pending'].includes(status.toLowerCase());
}
