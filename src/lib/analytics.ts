// Analytics Module for HackifyPro (GA4 Only — Zero Google Ads Conversion Tracking)

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-3EWJFLZ3QZ';

export type SubmissionEventType = 'appointment' | 'enquiry' | 'quote' | 'trial' | 'signup';

/**
 * Fires a general GA4 event while ensuring no PII is transmitted.
 */
export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;

  const safeParams: Record<string, unknown> = {};
  const prohibitedKeys = ['name', 'fullname', 'email', 'phone', 'address', 'password', 'notes', 'message'];

  for (const [key, value] of Object.entries(params)) {
    if (!prohibitedKeys.includes(key.toLowerCase())) {
      safeParams[key] = value;
    }
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safeParams);
  }
}

export function trackWhatsAppClick(location: string) {
  trackEvent('whatsapp_click', {
    click_location: location,
    target: 'whatsapp_direct',
  });
}

export function trackPhoneClick(location: string) {
  trackEvent('phone_call_click', {
    click_location: location,
    target: 'phone_direct',
  });
}

/**
 * Records a deduplicated GA4 submission event (without any Google Ads conversion call).
 */
export function trackSubmissionEvent(type: SubmissionEventType, referenceId: string): boolean {
  if (typeof window === 'undefined' || !referenceId) return false;

  const storageKey = `hp_sub_${type}_${referenceId}`;
  try {
    if (sessionStorage.getItem(storageKey)) {
      return false;
    }
    sessionStorage.setItem(storageKey, `recorded_${Date.now()}`);
  } catch {
    // Ignore storage access errors in restricted frames
  }

  trackEvent(`submission_${type}`, {
    reference_id: referenceId,
  });

  return true;
}
