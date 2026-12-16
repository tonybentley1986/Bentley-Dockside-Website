import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Phone, Play } from 'lucide-react';
import { BRAND_IMAGES } from '../../shared/inventoryData.ts';
import {
  BROKERAGE_CONTACT,
  BUYER_CONCIERGE_CONTENT,
  CLIENT_TESTIMONIALS,
  SELLER_REPRESENTATION_CONTENT,
} from '../../shared/siteContent.ts';
import type { BoatListing } from '../../shared/types.ts';
import { BoatCard } from '../components/BoatCard.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { trackEvent } from '../utils/analytics.ts';
import { usePageMeta } from '../utils/formatters.ts';

const HERO_VIDEO_ID = 'UqtFZgE5JG0';

export function HomePage() {
  usePageMeta(
    'Bentley Dockside | Muskoka Independent Boat Brokerage & Sales',
    'Independent boat brokerage in Port Carling, Muskoka. Browse curated wake surf boats, bowriders, pontoons, and classic runabouts, or sell directly from your boathouse.',
  );

  const [featuredBoats, setFeaturedBoats] = useState<BoatListing[]>([]);
  const [totalAvailable, setTotalAvailable] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    let active = true;
    fetch('/api/inventory')
      .then((r) => r.json())
      .then((data: { items?: BoatListing[] }) => {
        if (!active || !Array.isArray(data.items)) return;
        const available = data.items.filter((b) => b.status === 'Available');
        setTotalAvailable(available.length);
        const featured = available.filter((b) => b.featured);
        setFeaturedBoats((featured.length >= 3 ? featured : available).slice(0, 4));
      })
      .catch(() => {
        // Handled cleanly via empty state fallback
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* 1. Full-Width Architectural Hero with Official Bentley Dockside Hero Video */}
      <section className="relative bg-[#0B1726] overflow-hidden">
        <div className="relative min-h-[580px] lg:min-h-[680px] flex items-end overflow-hidden">
          {/* Instant zero-flash poster image downloaded from bentleydockside.com */}
          <SafeImage
            src={BRAND_IMAGES.heroVideoPoster}
            alt="Golden hour aerial view of Muskoka lakes and islands"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Official Bentley Dockside Hero Video (full-bleed silent looping background) */}
          {videoEnabled && (
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden pointer-events-none"
            >
              <iframe
                title="Bentley Dockside Hero Video"
                src={`https://www.youtube.com/embed/${HERO_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${HERO_VIDEO_ID}&controls=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1&fs=0`}
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100vw,177.78vh)] h-[max(56.25vw,100vh)] min-w-full min-h-full border-0 scale-[1.06]"
              />
            </div>
          )}

          {/* Measured contrast scrim for crisp typography legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/88 via-[#0B1726]/42 to-[#0B1726]/22"
          />

          <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 pt-28 pb-14 sm:pb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-6">
              <p className="text-xs sm:text-sm font-medium tracking-[0.12em] text-white/85">
                Port Carling Muskoka
              </p>
              <h1 className="text-[clamp(2.25rem,4.3vw,3.75rem)] font-semibold text-white leading-[1.08] tracking-[-0.025em]">
                Signature Boat Brokerage, on Muskoka’s Lakes
              </h1>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
                Bentley Dockside connects discerning boat buyers with boathouse-kept vessels—and gives owners a modern, yacht-style way to sell without surrendering their summer to a consignment lot.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/listings"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#0F223A] bg-white hover:bg-[#F3F2EE] rounded-sm transition-colors whitespace-nowrap"
                >
                  <span>Browse Inventory</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/sell-your-boat"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-white border border-white/45 hover:bg-white/10 rounded-sm transition-colors whitespace-nowrap"
                >
                  Sell From Your Boathouse
                </Link>
                <a
                  href={BROKERAGE_CONTACT.phoneHref}
                  onClick={() => trackEvent('phone_click', { placement: 'hero' })}
                  className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span className="font-mono tabular-nums">{BROKERAGE_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setVideoEnabled((prev) => !prev)}
              aria-label={videoEnabled ? 'Pause background hero video' : 'Play background hero video'}
              className="self-start lg:self-end inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-white/85 hover:text-white bg-[#0B1726]/55 hover:bg-[#0B1726]/75 border border-white/25 rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {videoEnabled ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{videoEnabled ? 'Pause Video' : 'Play Video'}</span>
            </button>
          </div>
        </div>

        {/* Clean full-width utility bar below hero */}
        <div className="bg-white border-b border-[#E5E4DF]">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-xs text-[#64748B]">Active Brokerage</p>
              <p className="mt-1 font-medium text-[#111827] tabular-nums">
                {totalAvailable > 0 ? `${totalAvailable} Available Vessels` : 'Curated Ontario Inventory'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Seller Representation</p>
              <p className="mt-1 font-medium text-[#111827]">Sell directly from your boathouse</p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Buyer Representation</p>
              <p className="mt-1 font-medium text-[#111827]">Off-market sourcing &amp; Quick-Buy</p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Home Base</p>
              <p className="mt-1 font-medium text-[#111827]">Port Carling · Muskoka, ON</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Boat Inventory */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#E5E4DF]">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Featured Listings</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827]">
                Curated Muskoka &amp; Ontario Inventory
              </h2>
            </div>
            <Link
              to="/listings"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0F223A] hover:underline whitespace-nowrap"
            >
              <span>View Complete Inventory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="border border-[#E5E4DF] rounded-sm overflow-hidden animate-pulse"
                >
                  <div className="aspect-[4/3] bg-[#F3F2EE]" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-24 bg-[#F3F2EE]" />
                    <div className="h-5 w-44 bg-[#F3F2EE]" />
                    <div className="h-4 w-28 bg-[#F3F2EE]" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredBoats.map((boat) => (
                <BoatCard key={boat.id} boat={boat} />
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-[#E5E4DF]">
            <p className="text-sm text-[#475569]">
              Searching for a specific MasterCraft, Tigé, Malibu, Cobalt, or classic runabout not shown here? Ask about our private off-market buyer list.
            </p>
            <Link
              to="/buyer-concierge"
              className="text-sm font-medium text-[#0F223A] hover:underline whitespace-nowrap shrink-0"
            >
              Explore Buyer Concierge
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Seller Representation — The Boathouse Advantage */}
      <section className="py-20 sm:py-24 bg-[#F8F7F4] border-y border-[#E5E4DF]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">
                  Seller Representation
                </p>
                <h2 className="text-2xl sm:text-4xl font-semibold text-[#111827] leading-tight">
                  {SELLER_REPRESENTATION_CONTENT.headline}
                </h2>
                <p className="text-base text-[#475569] leading-relaxed">
                  {SELLER_REPRESENTATION_CONTENT.subheadline}
                </p>
                <p className="text-sm text-[#111827] font-medium pt-1">
                  {SELLER_REPRESENTATION_CONTENT.commissionNote}
                </p>
              </div>

              <div className="aspect-[4/3] border border-[#E5E4DF] rounded-sm overflow-hidden">
                <SafeImage
                  src={BRAND_IMAGES.hackerCraft}
                  alt="Classic mahogany runabout moored at a Muskoka cedar boathouse"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/valuation"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#0F223A] hover:bg-[#173356] rounded-sm transition-colors"
                >
                  Request Free Valuation
                </Link>
                <Link
                  to="/seller-representation"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F223A] hover:underline"
                >
                  <span>How Seller Brokerage Works</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between divide-y divide-[#E5E4DF] border-t border-b border-[#E5E4DF]">
              {SELLER_REPRESENTATION_CONTENT.boathouseBenefits.map((benefit) => (
                <div key={benefit.number} className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                  <span className="sm:col-span-2 font-mono text-xs font-medium text-[#64748B] pt-1">
                    {benefit.number}.
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="text-lg font-semibold text-[#111827]">{benefit.title}</h3>
                    <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                      {benefit.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Buyer Representation & Concierge */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 pb-12">
            <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Buyer Representation</p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#111827]">
              {BUYER_CONCIERGE_CONTENT.headline}
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              {BUYER_CONCIERGE_CONTENT.subheadline}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {BUYER_CONCIERGE_CONTENT.programs.map((program) => (
              <div
                key={program.id}
                className="border border-[#E5E4DF] bg-[#F8F7F4]/60 p-8 sm:p-10 rounded-sm flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-medium text-[#64748B]">{program.subtitle}</p>
                  <h3 className="text-2xl font-semibold text-[#111827]">{program.title}</h3>
                  <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                    {program.description}
                  </p>
                  <ul className="pt-3 space-y-2.5 border-t border-[#E5E4DF] text-sm text-[#111827]">
                    {program.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#0F223A] font-mono text-xs mt-1">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <Link
                    to="/buyer-concierge"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#0F223A] hover:underline"
                  >
                    <span>Inquire About {program.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Broker Profile, Client Proof & Direct Consultation */}
      <section className="py-20 sm:py-24 bg-[#F8F7F4] border-t border-[#E5E4DF]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-20">
          {/* Testimonials adjacent to brokerage claims */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">Client Experiences</p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827]">
                  Trusted Across Muskoka &amp; Georgian Bay
                </h2>
              </div>
              <p className="text-xs text-[#64748B]">
                Independent boat brokerage · Port Carling, ON
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CLIENT_TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.author}
                  className="bg-white border border-[#E5E4DF] p-7 rounded-sm flex flex-col justify-between space-y-6"
                >
                  <p className="text-sm sm:text-[15px] text-[#111827] leading-relaxed">
                    “{t.quote}”
                  </p>
                  <footer className="pt-4 border-t border-[#F3F2EE]">
                    <p className="text-sm font-semibold text-[#111827]">{t.author}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">{t.context}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Direct Consultation & Inquiry Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-white border border-[#E5E4DF] p-7 sm:p-12 rounded-sm">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">
                Speak With Bentley Dockside
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827]">
                Work directly with {BROKERAGE_CONTACT.companyName}.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                Operating from Port Carling in the heart of Muskoka, we provide one-on-one marine guidance across Lake Muskoka, Lake Rosseau, Lake Joseph, Lake of Bays, Lake Simcoe, and Georgian Bay.
              </p>
              <p className="text-sm text-[#475569] leading-relaxed">
                Whether you are requesting a complimentary boat valuation, scheduling a private boathouse viewing, or looking for an off-market wakesurf boat, we handle every conversation directly.
              </p>

              <div className="pt-4 space-y-2.5 border-t border-[#E5E4DF] text-sm">
                <p>
                  <span className="text-[#64748B]">Call or Text: </span>
                  <a
                    href={BROKERAGE_CONTACT.phoneHref}
                    onClick={() => trackEvent('phone_click', { placement: 'home_contact' })}
                    className="font-mono tabular-nums font-medium text-[#0F223A] hover:underline"
                  >
                    {BROKERAGE_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p>
                  <span className="text-[#64748B]">Email: </span>
                  <a
                    href={`mailto:${BROKERAGE_CONTACT.email}`}
                    onClick={() => trackEvent('email_click', { placement: 'home_contact' })}
                    className="font-medium text-[#0F223A] hover:underline"
                  >
                    {BROKERAGE_CONTACT.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm
                defaultType="General Contact"
                allowedTypes={[
                  'General Contact',
                  'Boat Valuation',
                  'Buyer Concierge',
                  'Schedule a Viewing',
                ]}
                showBudgetTimeline={false}
                submitLabel="Send Message to Bentley Dockside"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
