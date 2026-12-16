import { Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { BROKERAGE_CONTACT } from '../../shared/siteContent.ts';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { trackEvent } from '../utils/analytics.ts';
import { usePageMeta } from '../utils/formatters.ts';

export function ContactPage() {
  usePageMeta(
    'Contact Bentley Dockside | Port Carling, Muskoka',
    'Contact Bentley Dockside in Port Carling, Ontario by phone or text at (705) 706-1045 or email info@bentleydockside.com.',
  );

  return (
    <div className="bg-white">
      <section className="bg-[#F8F7F4] border-b border-[#E5E4DF] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Direct Brokerage</p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#111827] leading-[1.1]">
            Contact Bentley Dockside
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Reach Bentley Dockside directly to arrange a private viewing, discuss selling your boat from your boathouse, or explore off-market vessels across Muskoka and Georgian Bay.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-[#111827]">{BROKERAGE_CONTACT.companyName}</h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Independent Marine Brokerage · {BROKERAGE_CONTACT.legalName}
              </p>
            </div>

            <div className="space-y-4 border-y border-[#E5E4DF] py-6 text-sm">
              <a
                href={BROKERAGE_CONTACT.phoneHref}
                onClick={() => trackEvent('phone_click', { placement: 'contact_page' })}
                className="flex items-center gap-3 text-[#111827] hover:text-[#0F223A]"
              >
                <Phone className="w-4 h-4 text-[#0F223A] shrink-0" />
                <span className="font-mono tabular-nums font-medium">
                  {BROKERAGE_CONTACT.phoneDisplay}
                </span>
                <span className="text-xs text-[#64748B]">Call Direct</span>
              </a>

              <a
                href={BROKERAGE_CONTACT.smsHref}
                onClick={() => trackEvent('sms_click', { placement: 'contact_page' })}
                className="flex items-center gap-3 text-[#111827] hover:text-[#0F223A]"
              >
                <MessageSquare className="w-4 h-4 text-[#0F223A] shrink-0" />
                <span>Send a Text Message</span>
              </a>

              <a
                href={`mailto:${BROKERAGE_CONTACT.email}`}
                onClick={() => trackEvent('email_click', { placement: 'contact_page' })}
                className="flex items-center gap-3 text-[#111827] hover:text-[#0F223A]"
              >
                <Mail className="w-4 h-4 text-[#0F223A] shrink-0" />
                <span>{BROKERAGE_CONTACT.email}</span>
              </a>

              <div className="flex items-start gap-3 text-[#475569]">
                <MapPin className="w-4 h-4 text-[#0F223A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#111827]">{BROKERAGE_CONTACT.location}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{BROKERAGE_CONTACT.hours}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold tracking-[0.08em] text-[#111827]">
                Primary Service Regions
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {BROKERAGE_CONTACT.serviceAreas.join(' · ')}
              </p>
            </div>

            <div className="bg-[#F8F7F4] border border-[#E5E4DF] p-5 rounded-sm space-y-2 text-xs text-[#475569] leading-relaxed">
              <p className="font-semibold text-[#111827]">Privacy &amp; Canadian CASL Commitment</p>
              <p>
                Bentley Dockside collects contact information solely to respond to your brokerage, valuation, viewing, or consultation requests. We never sell client information or transmit personal details to analytics platforms.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#E5E4DF] p-7 sm:p-9 rounded-sm">
            <h2 className="text-xl font-semibold text-[#111827] mb-5">Send a Direct Inquiry</h2>
            <InquiryForm
              defaultType="General Contact"
              allowedTypes={[
                'General Contact',
                'Schedule a Viewing',
                'Boat Valuation',
                'Buyer Concierge',
                'Seller Representation',
              ]}
              showBudgetTimeline
              submitLabel="Submit Inquiry"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
