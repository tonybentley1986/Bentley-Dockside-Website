import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Fuel,
  Gauge,
  Mail,
  Maximize2,
  MessageSquare,
  Phone,
  Play,
  Ruler,
  Share2,
  ShieldCheck,
  Truck,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { BROKERAGE_CONTACT } from '../../shared/siteContent.ts';
import type { BoatListing, BoatSpecGroup } from '../../shared/types.ts';
import { BoatCard } from '../components/BoatCard.tsx';
import { InquiryForm } from '../components/InquiryForm.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { trackEvent } from '../utils/analytics.ts';
import {
  formatHours,
  formatPrice,
  getStatusTextStyle,
  isRedMainImageTag,
  usePageMeta,
} from '../utils/formatters.ts';

export function BoatDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const returnSearch = (location.state as { returnSearch?: string } | null)?.returnSearch ?? '';

  const [boat, setBoat] = useState<BoatListing | null>(null);
  const [related, setRelated] = useState<BoatListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [mobileInquiryOpen, setMobileInquiryOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<number, boolean>>({ 0: true, 1: true });

  // Financing estimator state (matching Inventory Dashboard bds-finance-box)
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [termYears, setTermYears] = useState(15);
  const [aprRate, setAprRate] = useState(7.49);

  usePageMeta(
    boat
      ? `${boat.title} — ${formatPrice(boat.priceCad, boat.currency)} ${boat.currency} | Bentley Dockside`
      : 'Vessel Listing | Bentley Dockside Muskoka',
    boat
      ? `${boat.status}: ${boat.title} in ${boat.location}. ${boat.specs.lengthOverall}, ${formatHours(boat.specs.engineHours, boat.specs.engineHoursDisplay, boat.year)}. Represented by Bentley Dockside.`
      : 'Explore detailed vessel specifications, gallery photography, 360° virtual tours, and brokerage inquiry options at Bentley Dockside.',
  );

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    setNotFound(false);
    setActivePhotoIndex(0);

    fetch(`/api/inventory/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (res.status === 404) {
          if (active) setNotFound(true);
          return null;
        }
        if (!res.ok) throw new Error('Failed');
        return (await res.json()) as { boat: BoatListing; related: BoatListing[] };
      })
      .then((data) => {
        if (!active || !data) return;
        setBoat(data.boat);
        setRelated(data.related ?? []);
        if (data.boat.financing) {
          if (typeof data.boat.financing.downPaymentPercent === 'number') {
            setDownPaymentPct(data.boat.financing.downPaymentPercent);
          }
          if (typeof data.boat.financing.termYears === 'number') {
            setTermYears(data.boat.financing.termYears);
          }
          if (typeof data.boat.financing.interestRate === 'number') {
            setAprRate(data.boat.financing.interestRate);
          }
        }
        const groupCount = data.boat.specGroups?.length ?? 2;
        const defaults: Record<number, boolean> = {};
        for (let i = 0; i < groupCount; i += 1) {
          defaults[i] = true;
        }
        setOpenGroups(defaults);
        trackEvent('boat_listing_view', {
          boat_slug: data.boat.slug,
          manufacturer: data.boat.manufacturer,
          boat_type: data.boat.boatType,
          status: data.boat.status,
        });
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen || !boat) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((i) => (i + 1) % boat.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((i) => (i - 1 + boat.images.length) % boat.images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, boat]);

  const specGroups: BoatSpecGroup[] = useMemo(() => {
    if (!boat) return [];
    if (boat.specGroups && boat.specGroups.length > 0) return boat.specGroups;
    return [
      {
        title: 'Dimensions & Hull',
        rows: [
          { label: 'Length Overall (LOA)', value: boat.specs.lengthOverall },
          { label: 'Beam', value: boat.specs.beam },
          { label: 'Dry Weight', value: boat.specs.dryWeight },
          { label: 'Draft', value: boat.specs.draft },
          { label: 'Seating Capacity', value: boat.specs.seatingCapacity },
          { label: 'Hull Material', value: boat.specs.hullMaterial },
          { label: 'Exterior / Interior', value: boat.specs.hullColour },
          { label: 'Location', value: `${boat.location} (${boat.lakeRegion})` },
        ],
      },
      {
        title: 'Propulsion & Equipment',
        rows: [
          { label: 'Engine', value: `${boat.specs.engineMake} ${boat.specs.engineModel}` },
          { label: 'Horsepower', value: boat.specs.horsepower },
          { label: 'Propulsion', value: boat.specs.propulsion },
          {
            label: 'Engine Hours',
            value: formatHours(
              boat.specs.engineHours,
              boat.specs.engineHoursDisplay,
              boat.year,
            ),
          },
          { label: 'Fuel Type', value: boat.specs.fuelType },
          { label: 'Fuel Capacity', value: boat.specs.fuelCapacity },
          ...(boat.specs.ballast
            ? [{ label: 'Ballast System', value: boat.specs.ballast }]
            : []),
          { label: 'Trailer', value: boat.specs.trailerDetails },
        ],
      },
    ];
  }, [boat]);

  const allGroupsExpanded = useMemo(
    () => specGroups.length > 0 && specGroups.every((_, idx) => Boolean(openGroups[idx])),
    [specGroups, openGroups],
  );

  const toggleAllSpecGroups = () => {
    const nextVal = !allGroupsExpanded;
    const nextState: Record<number, boolean> = {};
    specGroups.forEach((_, idx) => {
      nextState[idx] = nextVal;
    });
    setOpenGroups(nextState);
  };

  const monthlyEstimate = useMemo(() => {
    if (!boat) return { monthly: 0, financed: 0, downAmount: 0 };
    const downAmount = Math.round((boat.priceCad * downPaymentPct) / 100);
    const principal = Math.max(0, boat.priceCad - downAmount);
    const months = termYears * 12;
    const monthlyRate = aprRate / 100 / 12;
    if (principal === 0 || months <= 0) return { monthly: 0, financed: 0, downAmount };
    if (monthlyRate <= 0) {
      return { monthly: Math.round(principal / months), financed: principal, downAmount };
    }
    const factor = Math.pow(1 + monthlyRate, months);
    const payment = (principal * monthlyRate * factor) / (factor - 1);
    return {
      monthly: Math.round(payment),
      financed: principal,
      downAmount,
    };
  }, [boat, downPaymentPct, termYears, aprRate]);

  const handleShare = async () => {
    if (!boat) return;
    const shareUrl = window.location.href;
    trackEvent('listing_share', { boat_slug: boat.slug });
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${boat.title} — Bentley Dockside`,
          text: `${boat.title} (${formatPrice(boat.priceCad, boat.currency)} ${boat.currency}) represented by Bentley Dockside.`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // No-op if clipboard unavailable
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 animate-pulse space-y-8">
        <div className="h-4 w-48 bg-[#F3F2EE]" />
        <div className="h-10 w-96 bg-[#F3F2EE]" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="aspect-[16/10] bg-[#F3F2EE] rounded-md" />
            <div className="grid grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-[#F3F2EE] rounded-md" />
              ))}
            </div>
          </div>
          <div className="lg:col-span-4 h-96 bg-[#F3F2EE] rounded-md" />
        </div>
      </div>
    );
  }

  if (notFound || !boat) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24 text-center space-y-5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#141416]">
          Vessel Listing Not Found
        </h1>
        <p className="text-sm text-[#55575e] max-w-md mx-auto">
          This boat listing may have moved or is no longer active. Browse our current Muskoka &amp; Ontario inventory or contact Bentley Dockside directly.
        </p>
        <div className="pt-2">
          <Link
            to="/listings"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0F223A] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Listings</span>
          </Link>
        </div>
      </div>
    );
  }

  const currentPhoto = boat.images[activePhotoIndex] ?? boat.images[0];
  const isSold = boat.status === 'Sold';
  const mainImageTag = boat.gridBadge?.trim();
  const hoursLabel = formatHours(
    boat.specs.engineHours,
    boat.specs.engineHoursDisplay,
    boat.year,
  );

  const keySpecs = [
    { label: 'Length', value: boat.specs.lengthOverall, icon: Ruler },
    { label: 'Beam', value: boat.specs.beam, icon: Compass },
    {
      label: 'Power',
      value:
        boat.specs.engineModel && boat.specs.engineModel !== 'Confirm with Broker'
          ? boat.specs.engineModel
          : boat.specs.horsepower,
      icon: Zap,
    },
    { label: 'Engine Hours', value: hoursLabel, icon: Gauge },
    { label: 'Fuel', value: boat.specs.fuelType, icon: Fuel },
    { label: 'Seating', value: `${boat.specs.seats} Passengers`, icon: Users },
    { label: 'Hull', value: boat.specs.hullMaterial, icon: ShieldCheck },
    {
      label: 'Trailer',
      value: boat.specs.trailerIncluded ? 'Included' : 'Not Included',
      icon: Truck,
    },
  ];

  const scrollToInquiry = () => {
    const el = document.getElementById('vessel-inquiry-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white pb-20 lg:pb-0 text-[#141416]">
      {/* Breadcrumb & Back-to-Inventory Utility Bar */}
      <div className="bg-[#F6F6F5] border-b border-[#E4E4E2]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              to={`/listings${returnSearch ? `?${returnSearch}` : ''}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#0F223A] hover:underline whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Inventory</span>
            </Link>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              /
            </span>
            <span className="text-[#55575e] truncate">{boat.title}</span>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-[#55575e] hover:text-[#141416] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Listing Link Copied' : 'Share Listing'}</span>
          </button>
        </div>
      </div>

      {/* Inventory Dashboard Listing Layout Container (max-w 1280px) */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-8 pb-16 sm:pt-10 sm:pb-20">
        {/* 1. bds-header: Kicker + Title + Right-Aligned Asking Price */}
        <header className="pb-7 mb-8 border-b border-[#E4E4E2] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#55575e]">
              <span>{boat.boatType}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">Stock #{boat.stockNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{boat.location}</span>
              <span aria-hidden="true">·</span>
              <span className={getStatusTextStyle(boat.status)}>{boat.status}</span>
            </p>
            <h1 className="text-3xl sm:text-[2.35rem] font-bold tracking-tight text-[#141416] leading-[1.12]">
              {boat.title}
            </h1>
          </div>

          <div className="flex flex-col md:items-end shrink-0">
            <div className="flex items-baseline gap-2">
              <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#141416]">
                {formatPrice(boat.priceCad, boat.currency)}
              </span>
              <span className="text-xs font-medium text-[#767880]">{boat.currency}</span>
            </div>
            {boat.originalPriceCad && boat.originalPriceCad > boat.priceCad && !isSold && (
              <span className="font-mono tabular-nums text-xs text-[#767880] line-through">
                {formatPrice(boat.originalPriceCad, boat.currency)} {boat.currency}
              </span>
            )}
          </div>
        </header>

        {/* Strategic Sold Banner (Preserving SEO Value) */}
        {isSold && (
          <div className="mb-8 border border-[#E4E4E2] bg-[#F6F6F5] p-5 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#141416]">
                Sold{boat.soldDate ? ` · ${boat.soldDate}` : ''}
              </p>
              <p className="text-xs text-[#55575e]">
                This {boat.title} has sold through Bentley Dockside. Looking for a similar vessel or considering selling yours?
              </p>
            </div>
            <Link
              to="/buyer-concierge"
              className="text-xs font-medium text-[#0F223A] hover:underline whitespace-nowrap shrink-0"
            >
              Source a Similar Boat
            </Link>
          </div>
        )}

        {/* 2. Two-Column Inventory Dashboard Grid: Main Left + Sticky Sidebar Panel Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* MAIN COLUMN */}
          <div className="lg:col-span-8 min-w-0">
            {/* A. Interactive Photo Gallery Stage & Thumbnail Strip (bds-thumbs) */}
            <div className="mb-8">
              <div className="relative aspect-[16/10] bg-[#F6F6F5] border border-[#E4E4E2] rounded-md overflow-hidden group">
                <SafeImage
                  src={currentPhoto?.url ?? ''}
                  alt={currentPhoto?.alt ?? boat.title}
                  loading="eager"
                  fallbackTitle={boat.title}
                  className="w-full h-full object-cover"
                />

                {mainImageTag && (
                  <span
                    className={`absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded text-xs font-semibold tracking-[0.01em] text-white ${
                      isRedMainImageTag(mainImageTag) ? 'bg-[#DC2626]' : 'bg-[#141416]'
                    }`}
                  >
                    {mainImageTag}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open full-screen photo viewer"
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#141416]/80 hover:bg-[#141416] text-white rounded-md transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Full Screen</span>
                </button>

                {boat.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photograph"
                      onClick={() =>
                        setActivePhotoIndex(
                          (i) => (i - 1 + boat.images.length) % boat.images.length,
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/92 hover:bg-white text-[#141416] border border-[#E4E4E2] rounded-md flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photograph"
                      onClick={() =>
                        setActivePhotoIndex((i) => (i + 1) % boat.images.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/92 hover:bg-white text-[#141416] border border-[#E4E4E2] rounded-md flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white bg-[#141416]/78 px-3 py-1.5 rounded-md">
                  <span className="truncate">{currentPhoto?.caption || boat.title}</span>
                  {boat.images.length > 0 && (
                    <span className="font-mono tabular-nums shrink-0 ml-3">
                      {activePhotoIndex + 1} / {boat.images.length}
                    </span>
                  )}
                </div>
              </div>

              {boat.images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                  {boat.images.map((img, idx) => (
                    <button
                      key={`${img.url}-${idx}`}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`relative aspect-[16/9] rounded-md overflow-hidden border-2 transition-all cursor-pointer bg-[#F6F6F5] ${
                        idx === activePhotoIndex
                          ? 'border-[#141416] opacity-100'
                          : 'border-transparent opacity-72 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={img.url}
                        alt={img.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* B. Key Specification Cards Grid (bds-key-specs) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#E4E4E2] border border-[#E4E4E2] rounded-md overflow-hidden mb-10">
              {keySpecs.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="bg-white p-4 flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 text-xs text-[#767880]">
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </div>
                    <div
                      className="text-sm font-semibold text-[#141416] tabular-nums leading-snug truncate"
                      title={item.value}
                    >
                      {item.value}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* C. Vessel Overview (bds-overview: lead, prose, Notable Equipment & Highlights) */}
            <section className="pb-8">
              <h2 className="text-[1.35rem] font-bold text-[#141416] mb-3.5">Vessel Overview</h2>
              <p className="text-[17px] font-medium text-[#141416] leading-[1.55] mb-4 max-w-[68ch]">
                {boat.summary}
              </p>
              <div className="space-y-3.5 text-[15.5px] leading-[1.7] text-[#27282d] max-w-[68ch]">
                {boat.description.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {boat.highlights.length > 0 && (
                <div className="mt-7">
                  <h3 className="text-base font-semibold text-[#141416] mb-3">
                    Notable Equipment &amp; Highlights
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {boat.highlights.map((item) => (
                      <li
                        key={item}
                        className="relative pl-4 text-[14.5px] leading-snug text-[#27282d]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[10px] w-1.5 h-[1.5px] bg-[#141416]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* D. Technical Specifications Accordion (bds-accordion with Expand all / Collapse all) */}
            <section className="pt-8 mt-2 border-t border-[#E4E4E2]">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="text-[1.35rem] font-bold text-[#141416]">
                  Technical Specifications
                </h2>
                <button
                  type="button"
                  onClick={toggleAllSpecGroups}
                  className="text-[13px] font-medium text-[#141416] underline underline-offset-4 hover:text-[#0F223A] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {allGroupsExpanded ? 'Collapse all' : 'Expand all'}
                </button>
              </div>

              <div className="border-t border-[#E4E4E2]">
                {specGroups.map((group, idx) => {
                  const isOpen = Boolean(openGroups[idx]);
                  return (
                    <div key={group.title} className="border-b border-[#E4E4E2]">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenGroups((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className="w-full py-4 flex items-center justify-between gap-4 text-left font-semibold text-[15px] text-[#141416] cursor-pointer"
                      >
                        <span>{group.title}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#55575e] transition-transform duration-150 shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <dl className="pb-5 grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-1">
                          {group.rows.map((row) => (
                            <div
                              key={`${group.title}-${row.label}`}
                              className="flex items-baseline justify-between gap-3 py-2 border-b border-[#F0F0EE] text-sm"
                            >
                              <dt className="text-[#55575e] shrink-0">{row.label}</dt>
                              <dd className="text-right font-medium text-[#141416] tabular-nums">
                                {row.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* E. Ownership & Service History (bds-history) */}
            {boat.ownershipHistory && (
              <section className="pt-8 mt-8 border-t border-[#E4E4E2]">
                <h2 className="text-[1.35rem] font-bold text-[#141416] mb-3.5">
                  Ownership &amp; Service History
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#27282d] max-w-[68ch]">
                  {boat.ownershipHistory}
                </p>
              </section>
            )}

            {/* F. Interactive 360° CloudPano Tour (bds-virtual-tour) */}
            {boat.cloudPanoUrl && (
              <section className="pt-8 mt-8 border-t border-[#E4E4E2]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[#0F223A]" aria-hidden="true" />
                    <h2 className="text-[1.35rem] font-bold text-[#141416]">
                      Interactive 360° Virtual Tour
                    </h2>
                  </div>
                  <a
                    href={boat.cloudPanoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#141416] underline underline-offset-4 hover:text-[#0F223A] whitespace-nowrap"
                  >
                    <span>Open 360° tour</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-sm text-[#55575e] mb-4 max-w-[66ch]">
                  Step aboard this {boat.title} remotely—drag to inspect the helm, cockpit seating, bow lounge, and swim platform in full 360°.
                </p>
                <div className="relative w-full aspect-[16/9] rounded-md overflow-hidden border border-[#E4E4E2] bg-[#F6F6F5]">
                  <iframe
                    src={boat.cloudPanoUrl}
                    title={`${boat.title} — Interactive 360° Virtual Tour`}
                    allow="accelerometer; gyroscope; fullscreen"
                    allowFullScreen
                    loading="lazy"
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>
              </section>
            )}

            {/* G. Video Walkthrough Embed (when vessel has a YouTube walkthrough) */}
            {boat.youtubeEmbedUrl && (
              <section className="pt-8 mt-8 border-t border-[#E4E4E2]">
                <div className="flex items-center gap-2 mb-3">
                  <Play className="w-4 h-4 text-[#0F223A]" aria-hidden="true" />
                  <h2 className="text-[1.35rem] font-bold text-[#141416]">Video Walkthrough</h2>
                </div>
                <p className="text-sm text-[#55575e] mb-4 max-w-[66ch]">
                  Full brokerage video walkthrough of this {boat.title} in {boat.location}.
                </p>
                <div className="relative w-full aspect-[16/9] rounded-md overflow-hidden border border-[#E4E4E2] bg-[#0F223A]">
                  <iframe
                    src={`${boat.youtubeEmbedUrl}?rel=0&modestbranding=1`}
                    title={`${boat.title} — Brokerage Video Walkthrough`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>
              </section>
            )}

            {/* H. Marine Financing Payment Estimator (bds-finance-box) */}
            {!isSold && (
              <section className="pt-8 mt-8 border-t border-[#E4E4E2]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h2 className="text-[1.35rem] font-bold text-[#141416]">
                    Estimated Marine Financing
                  </h2>
                  <Link
                    to="/financing"
                    className="text-[13px] font-medium text-[#141416] underline underline-offset-4 hover:text-[#0F223A]"
                  >
                    Learn about marine financing
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#F6F6F5] border border-[#E4E4E2] rounded-md p-5 sm:p-6 items-center">
                  <div className="md:col-span-7 grid grid-cols-2 gap-4">
                    <div className="col-span-2 space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-medium text-[#141416]">
                        <label htmlFor="fin-down">Down Payment ({downPaymentPct}%)</label>
                        <span className="font-mono tabular-nums text-[#55575e]">
                          {formatPrice(monthlyEstimate.downAmount, boat.currency)} {boat.currency}
                        </span>
                      </div>
                      <input
                        id="fin-down"
                        type="range"
                        min={10}
                        max={50}
                        step={5}
                        value={downPaymentPct}
                        onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                        className="w-full accent-[#0F223A] cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="fin-term"
                        className="block text-xs font-medium text-[#141416]"
                      >
                        Amortization
                      </label>
                      <select
                        id="fin-term"
                        value={termYears}
                        onChange={(e) => setTermYears(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E4E4E2] rounded-sm text-[#141416]"
                      >
                        <option value={10}>10 Years</option>
                        <option value={15}>15 Years</option>
                        <option value={20}>20 Years</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="fin-apr"
                        className="block text-xs font-medium text-[#141416]"
                      >
                        Est. Rate (APR)
                      </label>
                      <input
                        id="fin-apr"
                        type="number"
                        step="0.25"
                        min={3}
                        max={14}
                        value={aprRate}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          if (Number.isFinite(v) && v >= 0 && v <= 25) setAprRate(v);
                        }}
                        className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-[#E4E4E2] rounded-sm text-[#141416]"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-5 bg-white border border-[#E4E4E2] rounded-md p-5">
                    <span className="block text-xs text-[#55575e] mb-1.5">
                      Estimated Monthly Payment
                    </span>
                    <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#141416]">
                      {formatPrice(monthlyEstimate.monthly, boat.currency)}
                      <span className="text-sm font-normal text-[#55575e]"> / mo</span>
                    </p>
                    <p className="mt-1.5 text-xs text-[#55575e] tabular-nums">
                      Financed amount: {formatPrice(monthlyEstimate.financed, boat.currency)}{' '}
                      {boat.currency}
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 text-xs text-[#767880] max-w-[72ch]">
                  Illustrative estimate only (excluding HST, registration, and marine survey). Bentley Dockside introduces qualified buyers to specialized Canadian marine lenders.
                </p>
              </section>
            )}

            {/* I. Inline Vessel Inquiry Section (bds-form with trade-in checkbox) */}
            <section
              id="vessel-inquiry-section"
              className="pt-8 mt-8 border-t border-[#E4E4E2] scroll-mt-24"
            >
              <div className="space-y-2 mb-5">
                <h2 className="text-[1.35rem] font-bold text-[#141416]">
                  {isSold ? 'Source a Similar Vessel' : `Inquire About This ${boat.manufacturer}`}
                </h2>
                <p className="text-sm text-[#55575e] max-w-[66ch]">
                  Contact Bentley Dockside regarding Stock #{boat.stockNumber} ({boat.title}) for service documentation, sea-trial scheduling, or a private viewing in {boat.location}.
                </p>
              </div>
              <div className="bg-[#F6F6F5] border border-[#E4E4E2] rounded-md p-6 sm:p-7">
                <InquiryForm
                  defaultType={isSold ? 'Buyer Concierge' : 'Request More Information'}
                  allowedTypes={
                    isSold
                      ? ['Buyer Concierge', 'Speak With the Broker']
                      : [
                          'Request More Information',
                          'Schedule a Viewing',
                          'Speak With the Broker',
                          'Make an Offer',
                        ]
                  }
                  boatSlug={boat.slug}
                  boatTitle={`${boat.title} (Stock #${boat.stockNumber})`}
                  showTradeInCheckbox
                  submitLabel={isSold ? 'Request Similar Vessel Search' : 'Send Vessel Inquiry'}
                />
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Sticky Inventory Dashboard Sidebar Panel (bds-sidebar / bds-panel) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="border border-[#E4E4E2] bg-[#F6F6F5] rounded-md p-6 space-y-5">
              {/* Status, Stock #, Price */}
              <div className="space-y-2 pb-5 border-b border-[#E4E4E2]">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={getStatusTextStyle(boat.status)}>{boat.status}</span>
                  <span className="font-mono text-[#55575e]">Stock #{boat.stockNumber}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono tabular-nums text-2xl font-bold text-[#141416]">
                    {formatPrice(boat.priceCad, boat.currency)}
                  </span>
                  <span className="text-xs font-medium text-[#767880]">{boat.currency}</span>
                </div>
                {boat.inclusionNote && (
                  <p className="text-xs text-[#55575e] leading-relaxed pt-1">
                    {boat.inclusionNote}
                  </p>
                )}
              </div>

              {/* Primary Broker Actions */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={scrollToInquiry}
                  className="w-full py-3 px-4 text-sm font-medium text-white bg-[#0F223A] hover:bg-[#173356] rounded-sm transition-colors cursor-pointer"
                >
                  {isSold ? 'Find a Similar Vessel' : 'Request Information / Viewing'}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BROKERAGE_CONTACT.phoneHref}
                    onClick={() =>
                      trackEvent('phone_click', {
                        placement: 'listing_sidebar',
                        boat_slug: boat.slug,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium text-[#141416] bg-white border border-[#E4E4E2] hover:border-[#0F223A] rounded-sm transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Direct</span>
                  </a>
                  <a
                    href={BROKERAGE_CONTACT.smsHref}
                    onClick={() =>
                      trackEvent('sms_click', {
                        placement: 'listing_sidebar',
                        boat_slug: boat.slug,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium text-[#141416] bg-white border border-[#E4E4E2] hover:border-[#0F223A] rounded-sm transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Text Direct</span>
                  </a>
                </div>

                <a
                  href={`mailto:${BROKERAGE_CONTACT.email}?subject=${encodeURIComponent(
                    `Inquiry: ${boat.title} (Stock #${boat.stockNumber})`,
                  )}`}
                  onClick={() =>
                    trackEvent('email_click', {
                      placement: 'listing_sidebar',
                      boat_slug: boat.slug,
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium text-[#141416] bg-white border border-[#E4E4E2] hover:border-[#0F223A] rounded-sm transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{BROKERAGE_CONTACT.email}</span>
                </a>
              </div>

              {/* Listing Broker Identity Footer */}
              <div className="pt-4 border-t border-[#E4E4E2] space-y-1 text-xs">
                <p className="text-[11px] uppercase tracking-[0.06em] text-[#767880]">
                  Listing Broker
                </p>
                <p className="font-semibold text-[#141416]">
                  {BROKERAGE_CONTACT.brokerName} · {BROKERAGE_CONTACT.companyName}
                </p>
                <p className="text-[#55575e]">
                  {BROKERAGE_CONTACT.location} ·{' '}
                  <span className="font-mono tabular-nums">{BROKERAGE_CONTACT.phoneDisplay}</span>
                </p>
                <p className="text-[#767880]">Location: {boat.location}</p>
              </div>
            </div>

            {/* Quick Summary Facts Card */}
            <div className="border border-[#E4E4E2] bg-white rounded-md p-5 text-xs text-[#55575e] space-y-2.5 leading-relaxed">
              <p className="font-semibold text-[#141416]">Brokerage Support &amp; Delivery</p>
              <p>
                Bentley Dockside assists with Canadian marine financing introductions, PPSA lien verification, independent marine surveys, and Muskoka or Ontario-wide delivery.
              </p>
              <div className="pt-1 flex items-center gap-4">
                <Link to="/financing" className="font-medium text-[#0F223A] hover:underline">
                  Marine Financing
                </Link>
                <Link to="/valuation" className="font-medium text-[#0F223A] hover:underline">
                  Trade-In Valuation
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Boat Listings */}
      {related.length > 0 && (
        <section className="bg-[#F6F6F5] border-t border-[#E4E4E2] py-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.1em] text-[#767880]">
                  Continue Exploring
                </p>
                <h2 className="text-2xl font-bold text-[#141416] mt-1">
                  Related Vessels Available
                </h2>
              </div>
              <Link
                to="/listings"
                className="text-sm font-medium text-[#0F223A] hover:underline whitespace-nowrap"
              >
                View All Inventory
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <BoatCard key={item.id} boat={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${boat.title} photo gallery`}
          className="fixed inset-0 z-50 bg-[#0B1726]/95 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between text-white">
            <p className="text-sm font-medium">
              {boat.title} ·{' '}
              <span className="font-mono tabular-nums text-white/75">
                {activePhotoIndex + 1} / {boat.images.length}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen photo viewer"
              className="w-10 h-10 inline-flex items-center justify-center text-white/90 hover:text-white border border-white/25 rounded-sm cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <SafeImage
              src={currentPhoto?.url ?? ''}
              alt={currentPhoto?.alt ?? boat.title}
              className="max-h-full max-w-full object-contain rounded-sm"
            />
            {boat.images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setActivePhotoIndex((i) => (i - 1 + boat.images.length) % boat.images.length)
                  }
                  className="absolute left-0 sm:left-4 w-11 h-11 bg-white/15 hover:bg-white/25 text-white rounded-sm flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setActivePhotoIndex((i) => (i + 1) % boat.images.length)}
                  className="absolute right-0 sm:right-4 w-11 h-11 bg-white/15 hover:bg-white/25 text-white rounded-sm flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          <p className="text-center text-xs text-white/80">{currentPhoto?.caption}</p>
        </div>
      )}

      {/* Compact Mobile Sticky Inquiry Bar (56px height) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-white border-t border-[#E4E4E2] px-4 flex items-center justify-between gap-2">
        <a
          href={BROKERAGE_CONTACT.phoneHref}
          onClick={() =>
            trackEvent('phone_click', { placement: 'mobile_sticky_bar', boat_slug: boat.slug })
          }
          className="inline-flex items-center justify-center gap-1.5 h-10 px-3 text-xs font-medium text-[#0F223A] border border-[#D6D5CE] rounded-sm"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call</span>
        </a>
        <a
          href={BROKERAGE_CONTACT.smsHref}
          onClick={() =>
            trackEvent('sms_click', { placement: 'mobile_sticky_bar', boat_slug: boat.slug })
          }
          className="inline-flex items-center justify-center gap-1.5 h-10 px-3 text-xs font-medium text-[#0F223A] border border-[#D6D5CE] rounded-sm"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Text</span>
        </a>
        <button
          type="button"
          onClick={() => setMobileInquiryOpen(true)}
          className="flex-1 h-10 px-4 text-xs font-medium text-white bg-[#0F223A] rounded-sm cursor-pointer"
        >
          {isSold ? 'Find Similar' : 'Inquire / Viewing'}
        </button>
      </div>

      {/* Mobile Inquiry Sheet */}
      {mobileInquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Inquire about ${boat.title}`}
          className="lg:hidden fixed inset-0 z-50 bg-[#0B1726]/60 flex items-end"
        >
          <div className="bg-white w-full max-h-[88vh] overflow-y-auto rounded-t-md p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E4E4E2] pb-3">
              <p className="text-sm font-semibold text-[#141416]">{boat.title}</p>
              <button
                type="button"
                aria-label="Close inquiry drawer"
                onClick={() => setMobileInquiryOpen(false)}
                className="w-9 h-9 inline-flex items-center justify-center text-[#55575e]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <InquiryForm
              defaultType={isSold ? 'Buyer Concierge' : 'Schedule a Viewing'}
              allowedTypes={[
                'Request More Information',
                'Schedule a Viewing',
                'Speak With the Broker',
                'Make an Offer',
              ]}
              boatSlug={boat.slug}
              boatTitle={`${boat.title} (Stock #${boat.stockNumber})`}
              showTradeInCheckbox
              compact
            />
          </div>
        </div>
      )}
    </div>
  );
}
