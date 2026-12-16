import { useState } from 'react';
import { FINANCING_CONTENT } from '../../shared/siteContent.ts';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { formatCad, usePageMeta } from '../utils/formatters.ts';

export function FinancingPage() {
  usePageMeta(
    'Canadian Marine Financing Guidance | Bentley Dockside Muskoka',
    'Competitive Canadian boat financing guidance for Bentley Dockside brokerage inventory and qualifying private purchases across Ontario.',
  );

  const [price, setPrice] = useState(149500);
  const [downPercent, setDownPercent] = useState(20);
  const [years, setYears] = useState(15);
  const [apr, setApr] = useState(7.49);

  const downPayment = Math.round((price * downPercent) / 100);
  const principal = Math.max(price - downPayment, 0);
  const monthlyRate = apr / 100 / 12;
  const totalPayments = years * 12;
  const estimatedMonthly =
    principal > 0 && monthlyRate > 0
      ? Math.round(
          (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
            (Math.pow(1 + monthlyRate, totalPayments) - 1),
        )
      : 0;

  return (
    <div className="bg-white">
      <section className="bg-[#F8F7F4] border-b border-[#E5E4DF] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Get Financing</p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#111827] leading-[1.1]">
            {FINANCING_CONTENT.headline}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            {FINANCING_CONTENT.subheadline}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FINANCING_CONTENT.highlights.map((h) => (
              <div key={h.title} className="border border-[#E5E4DF] p-6 rounded-sm space-y-2.5">
                <h2 className="text-base font-semibold text-[#111827]">{h.title}</h2>
                <p className="text-sm text-[#475569] leading-relaxed">{h.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Illustrative CAD Payment Estimator */}
            <div className="lg:col-span-5 border border-[#E5E4DF] bg-[#F8F7F4] p-7 sm:p-8 rounded-sm space-y-6">
              <div>
                <p className="text-xs font-medium text-[#64748B]">Illustrative Calculator (CAD)</p>
                <h2 className="text-xl font-semibold text-[#111827] mt-1">
                  Estimate Monthly Payments
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="fin-price" className="text-[#475569]">
                      Vessel Purchase Price
                    </label>
                    <span className="font-mono tabular-nums font-medium text-[#111827]">
                      {formatCad(price)} CAD
                    </span>
                  </div>
                  <input
                    id="fin-price"
                    type="range"
                    min={35000}
                    max={350000}
                    step={2500}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full accent-[#0F223A]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="fin-down" className="text-[#475569]">
                      Down Payment ({downPercent}%)
                    </label>
                    <span className="font-mono tabular-nums font-medium text-[#111827]">
                      {formatCad(downPayment)}
                    </span>
                  </div>
                  <input
                    id="fin-down"
                    type="range"
                    min={10}
                    max={50}
                    step={5}
                    value={downPercent}
                    onChange={(e) => setDownPercent(Number(e.target.value))}
                    className="w-full accent-[#0F223A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fin-years" className="block text-xs text-[#475569] mb-1.5">
                      Amortization
                    </label>
                    <select
                      id="fin-years"
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D6D5CE] rounded-sm"
                    >
                      <option value={10}>10 Years</option>
                      <option value={15}>15 Years</option>
                      <option value={20}>20 Years</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="fin-apr" className="block text-xs text-[#475569] mb-1.5">
                      Illustrative Rate (%)
                    </label>
                    <input
                      id="fin-apr"
                      type="number"
                      step="0.25"
                      min="3"
                      max="15"
                      value={apr}
                      onChange={(e) => setApr(Math.max(0.5, Number(e.target.value) || 0))}
                      className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-[#D6D5CE] rounded-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E5E4DF] flex items-baseline justify-between">
                <span className="text-xs text-[#64748B]">Estimated Monthly (Excl. HST)</span>
                <span className="font-mono tabular-nums text-2xl font-semibold text-[#0F223A]">
                  {formatCad(estimatedMonthly)}
                  <span className="text-xs font-normal text-[#64748B]">/mo</span>
                </span>
              </div>

              <p className="text-[11px] leading-relaxed text-[#64748B]">
                Estimate provided for planning purposes only. Final interest rates, amortization eligibility, and approval terms are determined directly by participating Canadian marine lenders on approved credit.
              </p>
            </div>

            <div className="lg:col-span-7 border border-[#E5E4DF] p-7 sm:p-9 rounded-sm">
              <h2 className="text-xl font-semibold text-[#111827] mb-5">
                Request Financing Introduction
              </h2>
              <InquiryForm
                defaultType="Financing Inquiry"
                showBudgetTimeline
                submitLabel="Request Financing Guidance"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
