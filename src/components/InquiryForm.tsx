import { useState } from 'react';
import { Check, Phone } from 'lucide-react';
import { BROKERAGE_CONTACT } from '../../shared/siteContent.ts';
import type { InquiryPayload, InquiryResponse } from '../../shared/types.ts';
import { trackEvent } from '../utils/analytics.ts';

interface InquiryFormProps {
  defaultType: InquiryPayload['inquiryType'];
  allowedTypes?: InquiryPayload['inquiryType'][];
  boatSlug?: string;
  boatTitle?: string;
  showVesselFields?: boolean;
  showBudgetTimeline?: boolean;
  showTradeInCheckbox?: boolean;
  submitLabel?: string;
  compact?: boolean;
}

export function InquiryForm({
  defaultType,
  allowedTypes,
  boatSlug,
  boatTitle,
  showVesselFields = false,
  showBudgetTimeline = false,
  showTradeInCheckbox = false,
  submitLabel = 'Send Inquiry to Bentley Dockside',
  compact = false,
}: InquiryFormProps) {
  const [inquiryType, setInquiryType] = useState<InquiryPayload['inquiryType']>(defaultType);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredContact, setPreferredContact] = useState<'Phone' | 'Text' | 'Email'>('Phone');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [vesselYear, setVesselYear] = useState('');
  const [vesselMakeModel, setVesselMakeModel] = useState('');
  const [vesselHours, setVesselHours] = useState('');
  const [vesselLocation, setVesselLocation] = useState('');
  const [message, setMessage] = useState('');
  const [hasTradeIn, setHasTradeIn] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<InquiryResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!email.trim() && !phone.trim()) {
      setErrorMsg('Please provide either a telephone number or an email address.');
      return;
    }
    if (!consentGiven) {
      setErrorMsg('Please confirm permission for Bentley Dockside to respond to your inquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const combinedMessage = [
        message.trim(),
        hasTradeIn ? 'Note: Visitor has a current vessel to discuss for trade-in or brokerage.' : '',
      ]
        .filter(Boolean)
        .join('\n\n');

      const payload: InquiryPayload = {
        inquiryType,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        preferredContact,
        boatSlug,
        boatTitle,
        budget: budget.trim() || undefined,
        timeline: timeline.trim() || undefined,
        vesselYear: vesselYear.trim() || undefined,
        vesselMakeModel: vesselMakeModel.trim() || undefined,
        vesselHours: vesselHours.trim() || undefined,
        vesselLocation: vesselLocation.trim() || undefined,
        message: combinedMessage || undefined,
        hasTradeIn: hasTradeIn || undefined,
        consentGiven,
        website: honeypot,
      };

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as InquiryResponse;

      if (!res.ok || !data.ok) {
        setErrorMsg(data.message || 'Unable to submit your inquiry right now.');
        return;
      }

      setResult(data);

      // Track non-PII conversion events
      trackEvent('inquiry_submit', {
        inquiry_type: inquiryType,
        boat_slug: boatSlug,
      });
      if (inquiryType === 'Schedule a Viewing') {
        trackEvent('viewing_request', { boat_slug: boatSlug });
      } else if (inquiryType === 'Boat Valuation' || inquiryType === 'Seller Representation') {
        trackEvent('valuation_request', { inquiry_type: inquiryType });
      } else if (inquiryType === 'Buyer Concierge') {
        trackEvent('buyer_representation_inquiry');
      }
    } catch {
      setErrorMsg(
        `Connection interrupted. Please try again or call or text Bentley Dockside directly at ${BROKERAGE_CONTACT.phoneDisplay}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (result?.ok) {
    return (
      <div className="border border-[#E5E4DF] bg-[#F8F7F4] p-6 rounded-sm space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-sm bg-[#0F223A] text-white flex items-center justify-center shrink-0 mt-0.5">
            <Check className="w-4 h-4" />
          </div>
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#111827]">Inquiry Received</p>
            <p className="text-sm text-[#475569] leading-relaxed">{result.message}</p>
            {result.referenceId && (
              <p className="text-xs font-mono tabular-nums text-[#64748B]">
                Reference: {result.referenceId}
              </p>
            )}
          </div>
        </div>
        <div className="pt-2 border-t border-[#E5E4DF] flex flex-wrap items-center justify-between gap-3">
          <a
            href={BROKERAGE_CONTACT.phoneHref}
            onClick={() => trackEvent('phone_click', { placement: 'inquiry_confirmation' })}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#0F223A] hover:underline"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call or text {BROKERAGE_CONTACT.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setMessage('');
            }}
            className="text-xs text-[#64748B] hover:text-[#111827] underline"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-3.5' : 'space-y-5'} noValidate>
      {/* Hidden anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="bd-website-field">Website</label>
        <input
          id="bd-website-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {boatTitle && (
        <div className="pb-3 border-b border-[#E5E4DF]">
          <p className="text-xs text-[#64748B]">Regarding Vessel</p>
          <p className="text-sm font-semibold text-[#111827] mt-0.5">{boatTitle}</p>
        </div>
      )}

      {allowedTypes && allowedTypes.length > 1 && (
        <div>
          <span className="block text-xs font-medium text-[#475569] mb-2">How can we help?</span>
          <div className="grid grid-cols-2 gap-1.5">
            {allowedTypes.map((typeOption) => (
              <button
                key={typeOption}
                type="button"
                onClick={() => setInquiryType(typeOption)}
                className={`px-2.5 py-2 text-xs font-medium text-left border rounded-sm transition-colors ${
                  inquiryType === typeOption
                    ? 'bg-[#0F223A] text-white border-[#0F223A]'
                    : 'bg-white text-[#475569] border-[#E5E4DF] hover:border-[#0F223A]/40 hover:text-[#111827]'
                }`}
              >
                {typeOption}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={compact ? 'space-y-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div className={compact ? '' : 'sm:col-span-2'}>
          <label className="block text-xs font-medium text-[#475569] mb-1.5">
            Full Name <span className="text-[#991B1B]">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#475569] mb-1.5">Telephone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(705) 555-0190"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#475569] mb-1.5">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.ca"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium text-[#475569] mb-1.5">Preferred Contact</span>
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F3F2EE] rounded-sm">
          {(['Phone', 'Text', 'Email'] as const).map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setPreferredContact(method)}
              className={`py-1.5 text-xs font-medium rounded-sm transition-colors ${
                preferredContact === method
                  ? 'bg-white text-[#0F223A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#111827]'
              }`}
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      {showVesselFields && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1.5">Boat Year</label>
            <input
              type="text"
              value={vesselYear}
              onChange={(e) => setVesselYear(e.target.value)}
              placeholder="e.g. 2021"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1.5">
              Make &amp; Model
            </label>
            <input
              type="text"
              value={vesselMakeModel}
              onChange={(e) => setVesselMakeModel(e.target.value)}
              placeholder="e.g. MasterCraft XT22"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1.5">
              Approximate Engine Hours
            </label>
            <input
              type="text"
              value={vesselHours}
              onChange={(e) => setVesselHours(e.target.value)}
              placeholder="e.g. 165 hrs"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1.5">
              Lake / Location
            </label>
            <input
              type="text"
              value={vesselLocation}
              onChange={(e) => setVesselLocation(e.target.value)}
              placeholder="e.g. Lake Rosseau / Port Carling"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
            />
          </div>
        </div>
      )}

      {showBudgetTimeline && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1.5">
              Target Budget (CAD)
            </label>
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. $100,000 – $160,000"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1.5">Timeline</label>
            <input
              type="text"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              placeholder="e.g. Ready this month"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
            />
          </div>
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-[#475569] mb-1.5">
          Notes or Questions
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            boatTitle
              ? `Ask about ${boatTitle}, service records, trade-ins, or preferred viewing dates...`
              : 'Share your vessel requirements, viewing availability, or questions for Bentley Dockside...'
          }
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none resize-y"
        />
      </div>

      {showTradeInCheckbox && (
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={hasTradeIn}
            onChange={(e) => setHasTradeIn(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#0F223A] shrink-0"
          />
          <span className="text-xs leading-relaxed text-[#475569]">
            I have a current vessel to discuss for trade-in or brokerage representation
          </span>
        </label>
      )}

      <label className="flex items-start gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          checked={consentGiven}
          onChange={(e) => setConsentGiven(e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-[#0F223A] shrink-0"
        />
        <span className="text-xs leading-relaxed text-[#64748B]">
          I consent to Bentley Dockside contacting me via my chosen method regarding this inquiry in accordance with Canadian privacy &amp; CASL guidelines.
        </span>
      </label>

      {errorMsg && (
        <p role="alert" className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] px-3 py-2 rounded-sm">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 px-4 text-sm font-medium text-white bg-[#0F223A] hover:bg-[#173356] disabled:opacity-60 rounded-sm transition-colors duration-150 cursor-pointer"
      >
        {submitting ? 'Submitting Inquiry...' : submitLabel}
      </button>
    </form>
  );
}
