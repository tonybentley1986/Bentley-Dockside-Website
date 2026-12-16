// GA4 / Google Tag Manager event dispatcher.
// Strictly transmits interaction metadata only — never sends PII (names, emails, phone numbers).

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'boat_listing_view'
  | 'inventory_search'
  | 'inventory_filter_change'
  | 'inquiry_submit'
  | 'phone_click'
  | 'sms_click'
  | 'email_click'
  | 'viewing_request'
  | 'valuation_request'
  | 'buyer_representation_inquiry'
  | 'ai_assistant_open'
  | 'ai_assistant_message'
  | 'ai_lead_submitted'
  | 'human_handoff_click'
  | 'listing_share';

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {},
): void {
  if (typeof window === 'undefined') return;

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      cleanParams[key] = value;
    }
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...cleanParams,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, cleanParams);
  }
}
