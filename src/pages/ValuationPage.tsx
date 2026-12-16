import { BROKERAGE_CONTACT } from '../../shared/siteContent.ts';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { usePageMeta } from '../utils/formatters.ts';

export function ValuationPage() {
  usePageMeta(
    'Free Boat Market Valuation in Muskoka | Bentley Dockside',
    'Request a complimentary, market-based boat valuation from Bentley Dockside factoring in Ontario comparables, engine hours, maintenance records, and seasonal Muskoka demand.',
  );

  const valuationFactors = [
    {
      number: '01',
      title: 'Comparable Ontario & Muskoka Sales',
      detail: 'Actual closed brokerage and private transactions—not inflated asking prices.',
    },
    {
      number: '02',
      title: 'Engine Hours & Service Pedigree',
      detail: 'Freshwater usage, documented winterization, boathouse storage, and mechanical history.',
    },
    {
      number: '03',
      title: 'Options, Electronics & Trailer Value',
      detail: 'Surf systems, upgraded audio, towers, canvas, and matched trailer equipment.',
    },
    {
      number: '04',
      title: 'Seasonal Liquidity & Timing',
      detail: 'Optimal pricing strategy aligned with Ontario’s spring, summer, and fall buyer demand.',
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-[#F8F7F4] border-b border-[#E5E4DF] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Complimentary Assessment</p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#111827] leading-[1.1]">
            Free Market-Based Boat Valuation
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Understand the true market value of your vessel before listing, trading in, or upgrading. No automated guesswork—we prepare every valuation at Bentley Dockside using current Ontario sales data.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-xl font-semibold text-[#111827]">What Your Valuation Factors In</h2>
            <div className="divide-y divide-[#E5E4DF] border-y border-[#E5E4DF]">
              {valuationFactors.map((f) => (
                <div key={f.number} className="py-5 space-y-1.5">
                  <p className="font-mono text-xs text-[#64748B]">{f.number}.</p>
                  <h3 className="text-base font-semibold text-[#111827]">{f.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{f.detail}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#475569]">
              Have photos or a build sheet ready? Text them directly to us at{' '}
              <a
                href={BROKERAGE_CONTACT.smsHref}
                className="font-mono tabular-nums font-medium text-[#0F223A] hover:underline"
              >
                {BROKERAGE_CONTACT.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7 border border-[#E5E4DF] p-7 sm:p-9 rounded-sm bg-[#F8F7F4]/40">
            <InquiryForm
              defaultType="Boat Valuation"
              showVesselFields
              submitLabel="Request Free Boat Valuation"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
