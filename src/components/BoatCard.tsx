import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { BoatListing } from '../../shared/types.ts';
import {
  formatHours,
  formatPrice,
  getStatusTextStyle,
  isRedMainImageTag,
} from '../utils/formatters.ts';
import { SafeImage } from './SafeImage.tsx';

interface BoatCardProps {
  boat: BoatListing;
  returnSearch?: string;
}

export function BoatCard({ boat, returnSearch }: BoatCardProps) {
  const isSold = boat.status === 'Sold';
  const isComingSoon = boat.status === 'Coming Soon';
  const primaryImage = boat.images[0];
  const mainImageTag = boat.gridBadge?.trim();

  return (
    <article className="group flex flex-col bg-white border border-[#E5E4DF] rounded-sm overflow-hidden transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#0F223A]/40">
      <Link
        to={`/listings/${boat.slug}`}
        state={returnSearch !== undefined ? { returnSearch } : undefined}
        className="block relative aspect-[16/10] bg-[#F3F2EE] overflow-hidden"
      >
        <SafeImage
          src={primaryImage?.url ?? ''}
          alt={primaryImage?.alt ?? boat.title}
          fallbackTitle={boat.title}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
            isSold ? 'opacity-80 grayscale-[20%]' : ''
          }`}
        />
        {isComingSoon && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/50 pointer-events-none"
          />
        )}
        {mainImageTag && (
          <span
            className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded text-[11px] font-semibold tracking-[0.01em] text-white ${
              isRedMainImageTag(mainImageTag) ? 'bg-[#DC2626]' : 'bg-[#141416]'
            }`}
          >
            {mainImageTag}
          </span>
        )}
      </Link>

      <div className="flex-1 flex flex-col p-5">
        {/* Clean unboxed editorial metadata matching Listings Grid */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
          <span className="truncate">
            {boat.boatType} <span aria-hidden="true">·</span>{' '}
            <span className="font-mono">{boat.stockNumber}</span>
          </span>
          <span className={`shrink-0 ${getStatusTextStyle(boat.status)}`}>{boat.status}</span>
        </div>

        {/* Title */}
        <div className="mt-2">
          <Link
            to={`/listings/${boat.slug}`}
            state={returnSearch !== undefined ? { returnSearch } : undefined}
            className="text-[17px] font-semibold text-[#111827] group-hover:text-[#0F223A] transition-colors leading-snug line-clamp-1"
            title={boat.title}
          >
            {boat.title}
          </Link>
        </div>

        {/* Asking Price (CAD or USD) */}
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-mono tabular-nums text-base font-semibold text-[#0F223A]">
            {formatPrice(boat.priceCad, boat.currency)}{' '}
            <span className="text-[11px] font-normal text-[#64748B]">{boat.currency}</span>
          </span>
          {boat.originalPriceCad && boat.originalPriceCad > boat.priceCad && !isSold && (
            <span className="font-mono tabular-nums text-xs text-[#94A3B8] line-through">
              {formatPrice(boat.originalPriceCad, boat.currency)}
            </span>
          )}
        </div>

        {/* Uniform 4-cell Listings Grid technical strip */}
        <dl className="mt-4 pt-3.5 border-t border-[#E5E4DF] grid grid-cols-4 gap-2 text-xs">
          <div>
            <dt className="text-[11px] text-[#64748B]">Length</dt>
            <dd className="mt-0.5 font-mono tabular-nums font-medium text-[#111827]">
              {boat.specs.lengthFeet} ft
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#64748B]">Seats</dt>
            <dd className="mt-0.5 font-mono tabular-nums font-medium text-[#111827]">
              {boat.specs.seats}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#64748B]">Hours</dt>
            <dd className="mt-0.5 font-mono tabular-nums font-medium text-[#111827] truncate">
              {boat.specs.engineHours > 0
                ? `${boat.specs.engineHours.toLocaleString('en-CA')}`
                : boat.year >= 2023
                  ? '0 hrs'
                  : 'Ask'}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-[#64748B]">Trailer</dt>
            <dd className="mt-0.5 font-medium text-[#111827]">
              {boat.specs.trailerIncluded ? 'Included' : 'No'}
            </dd>
          </div>
        </dl>

        {/* Footer row */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3 text-xs border-t border-[#F3F2EE] mt-4">
          <span className="text-[#64748B] truncate" title={`${boat.location} · ${formatHours(boat.specs.engineHours, boat.specs.engineHoursDisplay, boat.year)}`}>
            {boat.location}
          </span>
          <Link
            to={`/listings/${boat.slug}`}
            state={returnSearch !== undefined ? { returnSearch } : undefined}
            className="inline-flex items-center gap-1 font-medium text-[#0F223A] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View Listing</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
