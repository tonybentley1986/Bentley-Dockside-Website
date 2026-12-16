import { BRAND_IMAGES } from '../../shared/inventoryData.ts';
import { BROKERAGE_CONTACT, BUYER_CONCIERGE_CONTENT } from '../../shared/siteContent.ts';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { usePageMeta } from '../utils/formatters.ts';

export function BuyerConciergePage() {
  usePageMeta(
    'Private Buyer Concierge & Quick-Buy Program | Bentley Dockside Muskoka',
    'Independent buyer representation in Muskoka and Georgian Bay. Access off-market boats, dealership negotiation support, mechanical inspections, and seamless delivery.',
  );

  return (
    <div className="bg-white">
      <section className="bg-[#F8F7F4] border-b border-[#E5E4DF] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Buyer Representation</p>
            <h1 className="text-3xl sm:text-5xl font-semibold text-[#111827] leading-[1.1]">
              {BUYER_CONCIERGE_CONTENT.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
              {BUYER_CONCIERGE_CONTENT.subheadline}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] border border-[#E5E4DF] rounded-sm overflow-hidden">
              <SafeImage
                src={BRAND_IMAGES.mastercraft}
                alt="Luxury wakesurf boat moored at a Muskoka cedar dock"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {BUYER_CONCIERGE_CONTENT.programs.map((program) => (
            <div
              key={program.id}
              className="border border-[#E5E4DF] p-8 sm:p-10 rounded-sm space-y-5"
            >
              <p className="text-xs font-medium text-[#64748B]">{program.subtitle}</p>
              <h2 className="text-2xl font-semibold text-[#111827]">{program.title}</h2>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                {program.description}
              </p>
              <ul className="pt-4 border-t border-[#E5E4DF] space-y-3 text-sm text-[#111827]">
                {program.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#0F223A] mt-1">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F8F7F4] border-t border-[#E5E4DF]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Join the Buyer List</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827]">
              Tell Us What You’re Looking For
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              Many desirable Muskoka boats change hands quietly before ever reaching public listings. Share your ideal hull, budget, and lake requirements to receive off-market matches or initiate a Quick-Buy negotiation.
            </p>
            <p className="text-sm text-[#111827] pt-2">
              Direct line:{' '}
              <a
                href={BROKERAGE_CONTACT.phoneHref}
                className="font-mono tabular-nums font-medium text-[#0F223A] hover:underline"
              >
                {BROKERAGE_CONTACT.phoneDisplay}
              </a>
            </p>
          </div>
          <div className="lg:col-span-7 bg-white border border-[#E5E4DF] p-7 sm:p-9 rounded-sm">
            <InquiryForm
              defaultType="Buyer Concierge"
              showBudgetTimeline
              submitLabel="Submit Buyer Representation Inquiry"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
