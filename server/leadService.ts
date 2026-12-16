import crypto from 'node:crypto';
import type { InquiryPayload, InquiryResponse } from '../shared/types.ts';

interface StoredLead extends InquiryPayload {
  referenceId: string;
  submittedAt: string;
}

// Private server-side ledger (never exposed publicly)
const leadLedger: StoredLead[] = [];

// Sliding-window IP rate limiter
const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    rateBuckets.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function isSafeWebhookUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const ALLOWED_INQUIRY_TYPES = new Set<InquiryPayload['inquiryType']>([
  'Request More Information',
  'Schedule a Viewing',
  'Speak With the Broker',
  'Make an Offer',
  'Seller Representation',
  'Boat Valuation',
  'Buyer Concierge',
  'Financing Inquiry',
  'General Contact',
  'AI Assistant Handoff',
]);

const ALLOWED_PREFERRED_CONTACT = new Set<InquiryPayload['preferredContact']>([
  'Phone',
  'Text',
  'Email',
]);

export async function processLeadSubmission(raw: Record<string, unknown>): Promise<{
  statusCode: number;
  body: InquiryResponse;
}> {
  // Honeypot anti-spam trap
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return {
      statusCode: 400,
      body: {
        ok: false,
        message: 'Submission could not be processed.',
        error: 'SPAM_DETECTED',
      },
    };
  }

  const name = sanitizeText(raw.name, 120);
  const email = sanitizeText(raw.email, 160);
  const phone = sanitizeText(raw.phone, 40);
  const inquiryTypeRaw = sanitizeText(raw.inquiryType, 60) as InquiryPayload['inquiryType'];
  const inquiryType: InquiryPayload['inquiryType'] = ALLOWED_INQUIRY_TYPES.has(inquiryTypeRaw)
    ? inquiryTypeRaw
    : 'General Contact';
  const preferredRaw = sanitizeText(raw.preferredContact, 20) as InquiryPayload['preferredContact'];
  const preferredContact: InquiryPayload['preferredContact'] = ALLOWED_PREFERRED_CONTACT.has(
    preferredRaw,
  )
    ? preferredRaw
    : 'Phone';
  const consentGiven = raw.consentGiven === true;

  if (name.length < 2) {
    return {
      statusCode: 400,
      body: {
        ok: false,
        message: 'Please provide your full name.',
        error: 'INVALID_NAME',
      },
    };
  }

  if (!email && !phone) {
    return {
      statusCode: 400,
      body: {
        ok: false,
        message: 'Please provide a valid email address or Canadian/North American telephone number.',
        error: 'MISSING_CONTACT',
      },
    };
  }

  if (email && !isValidEmail(email)) {
    return {
      statusCode: 400,
      body: {
        ok: false,
        message: 'Please enter a valid email address.',
        error: 'INVALID_EMAIL',
      },
    };
  }

  if (phone && !isValidPhone(phone)) {
    return {
      statusCode: 400,
      body: {
        ok: false,
        message: 'Please enter a valid 10-digit telephone number.',
        error: 'INVALID_PHONE',
      },
    };
  }

  if (!consentGiven) {
    return {
      statusCode: 400,
      body: {
        ok: false,
        message:
          'Please confirm your consent so Bentley Dockside can follow up regarding your inquiry.',
        error: 'CONSENT_REQUIRED',
      },
    };
  }

  const referenceId = `BD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const record: StoredLead = {
    referenceId,
    submittedAt,
    inquiryType,
    name,
    email,
    phone,
    preferredContact,
    boatSlug: sanitizeText(raw.boatSlug, 120) || undefined,
    boatTitle: sanitizeText(raw.boatTitle, 160) || undefined,
    budget: sanitizeText(raw.budget, 80) || undefined,
    timeline: sanitizeText(raw.timeline, 120) || undefined,
    message: sanitizeText(raw.message, 2000) || undefined,
    vesselYear: sanitizeText(raw.vesselYear, 20) || undefined,
    vesselMakeModel: sanitizeText(raw.vesselMakeModel, 140) || undefined,
    vesselHours: sanitizeText(raw.vesselHours, 40) || undefined,
    vesselLocation: sanitizeText(raw.vesselLocation, 120) || undefined,
    conversationSummary: sanitizeText(raw.conversationSummary, 2000) || undefined,
    consentGiven: true,
  };

  leadLedger.push(record);
  if (leadLedger.length > 500) {
    leadLedger.shift();
  }

  let forwardedToWebhook = false;
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'bentleydockside-web',
          ...record,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      forwardedToWebhook = webhookRes.ok;
    } catch {
      forwardedToWebhook = false;
    }
  }

  return {
    statusCode: 201,
    body: {
      ok: true,
      referenceId,
      submittedAt,
      forwardedToWebhook,
      message: `Thank you, ${name}. Your ${inquiryType.toLowerCase()} (Ref: ${referenceId}) has been received by Bentley Dockside. You can also call or text (705) 706-1045 directly for immediate assistance.`,
    },
  };
}
