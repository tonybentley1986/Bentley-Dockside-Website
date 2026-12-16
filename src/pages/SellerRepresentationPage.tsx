import { BRAND_IMAGES } from '../../shared/inventoryData.ts';
import { BROKERAGE_CONTACT, SELLER_REPRESENTATION_CONTENT } from '../../shared/siteContent.ts';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { usePageMeta } from '../utils/formatters.ts';

interface SellerRepresentationPageProps {
  mode?: 'representation' | 'sell-your-boat';
}

export function SellerRepresentationPage({ mode = 'representation' }: SellerRepresentationPageProps) {
  usePageMeta(
    mode === 'sell-your-boat'
      ? 'Sell Your Boat in Muskoka | Bentley Dockside Boathouse Brokerage'
      : 'Seller Representation | Sell From Your Boathouse — Bentley Dockside',
    'Keep enjoying your boat in your Muskoka boathouse while Bentley Dockside markets it across Ontario with editorial photography, 360° virtual tours, and qualified showings.',
  );

  return (
    <div className="bg-white">
      {/* Editorial Header */}
      <section className="bg-[#F8F7F4] border-b border-[#E5E4DF] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">
              {mode === 'sell-your-boat' ? 'Sell Your Boat' : 'Seller Representation'}
            </p>
            <h1 className="text-3xl sm:text-5xl font-semibold text-[#111827] leading-[1.1]">
              {SELLER_REPRESENTATION_CONTENT.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
              {SELLER_REPRESENTATION_CONTENT.subheadline}
            </p>
            <p className="text-sm font-medium text-[#0F223A] pt-1">
              {SELLER_REPRESENTATION_CONTENT.commissionNote}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] border border-[#E5E4DF] rounded-sm overflow-hidden">
              <SafeImage
                src={BRAND_IMAGES.heroBoathouse}
                alt="Luxury boat moored inside a Muskoka boathouse slip"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl pb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827]">
              Why Owners Choose Boathouse Representation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SELLER_REPRESENTATION_CONTENT.boathouseBenefits.map((item) => (
              <div
                key={item.number}
                className="border border-[#E5E4DF] p-7 sm:p-8 rounded-sm space-y-3"
              >
                <span className="font-mono text-xs text-[#64748B]">{item.number}.</span>
                <h3 className="text-xl font-semibold text-[#111827]">{item.title}</h3>
                <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Workflow */}
      <section className="py-16 sm:py-20 bg-[#F8F7F4] border-y border-[#E5E4DF]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827] pb-10">
            The Four-Step Brokerage Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SELLER_REPRESENTATION_CONTENT.processSteps.map((step) => (
              <div key={step.step} className="bg-white border border-[#E5E4DF] p-6 rounded-sm space-y-3">
                <p className="font-mono text-xs text-[#64748B]">Step {step.step}</p>
                <h3 className="text-base font-semibold text-[#111827]">{step.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Listing Submission / Valuation Form */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Get Started</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827]">
              Request Your Listing Consultation &amp; Market Valuation
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
              Share basic details about your vessel below. We will review recent Ontario comparables and follow up with a realistic market range and tailored boathouse marketing plan.
            </p>
            <p className="text-sm text-[#111827] pt-2">
              Prefer a quick phone conversation? Call or text{' '}
              <a
                href={BROKERAGE_CONTACT.phoneHref}
                className="font-mono tabular-nums font-medium text-[#0F223A] hover:underline"
              >
                {BROKERAGE_CONTACT.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7 border border-[#E5E4DF] p-7 sm:p-9 rounded-sm bg-[#F8F7F4]/40">
            <InquiryForm
              defaultType="Seller Representation"
              showVesselFields
              submitLabel="Request Seller Consultation"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
