import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { BoatListing, BoatStatus, BoatType } from '../../shared/types.ts';
import { BoatCard } from '../components/BoatCard.tsx';
import { trackEvent } from '../utils/analytics.ts';
import { usePageMeta } from '../utils/formatters.ts';

interface Facets {
  manufacturers: string[];
  modelsByManufacturer: Record<string, string[]>;
  boatTypes: BoatType[];
  statuses: BoatStatus[];
  years: number[];
  priceRange: { min: number; max: number };
  yearRange: { min: number; max: number };
  hoursMax: number;
  lengthRange: { min: number; max: number };
}

interface Counts {
  all: number;
  available: number;
  current?: number;
  sold: number;
}

const PAGE_SIZE = 18;

function formatShortPrice(val: number): string {
  if (val >= 1000) return `$${Math.round(val / 1000)}k`;
  return `$${val}`;
}

export function ListingsPage() {
  usePageMeta(
    'Current Boat Inventory | Bentley Dockside Muskoka',
    'Browse current wake surf boats, bowriders, pontoons, performance boats, jet boats, and classic runabouts represented by Bentley Dockside in Port Carling, Muskoka.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState<BoatListing[]>([]);
  const [facets, setFacets] = useState<Facets | null>(null);
  const [counts, setCounts] = useState<Counts>({ all: 0, available: 0, sold: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const gridTopRef = useRef<HTMLDivElement>(null);

  // URL-synced Listings Grid filter state
  const q = searchParams.get('q') ?? '';
  const status = searchParams.get('status') ?? 'current';
  const brandsParam = searchParams.get('brands') ?? searchParams.get('manufacturer') ?? '';
  const categoriesParam = searchParams.get('categories') ?? searchParams.get('boatType') ?? '';
  const trailer = (searchParams.get('trailer') ?? 'all') as 'all' | 'included' | 'excluded';
  const minPrice = searchParams.get('minPrice') ?? '';
  const maxPrice = searchParams.get('maxPrice') ?? '';
  const minYear = searchParams.get('minYear') ?? '';
  const maxYear = searchParams.get('maxYear') ?? '';
  const maxHours = searchParams.get('maxHours') ?? '';
  const sort = searchParams.get('sort') ?? 'year-desc';
  const pageParam = Number(searchParams.get('page') ?? '1');
  const currentPage = Number.isFinite(pageParam) && pageParam >= 1 ? Math.floor(pageParam) : 1;

  const selectedBrands = useMemo(
    () =>
      brandsParam && brandsParam !== 'all'
        ? brandsParam
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
    [brandsParam],
  );

  const selectedCategories = useMemo(
    () =>
      categoriesParam && categoriesParam !== 'all'
        ? categoriesParam
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
    [categoriesParam],
  );

  const [searchInput, setSearchInput] = useState(q);

  useEffect(() => {
    setSearchInput(q);
  }, [q]);

  const setParamsClean = (mutate: (next: URLSearchParams) => void, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    mutate(next);
    if (resetPage) next.delete('page');
    setSearchParams(next, { replace: true });
  };

  // Debounced keyword search sync
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (searchInput.trim() !== q) {
        setParamsClean((next) => {
          if (searchInput.trim()) {
            next.set('q', searchInput.trim());
            trackEvent('inventory_search', { has_query: true });
          } else {
            next.delete('q');
          }
        });
      }
    }, 240);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const toggleBrand = (brand: string) => {
    setParamsClean((next) => {
      next.delete('manufacturer');
      const exists = selectedBrands.includes(brand);
      const updated = exists
        ? selectedBrands.filter((b) => b !== brand)
        : [...selectedBrands, brand];
      if (updated.length > 0) next.set('brands', updated.join(','));
      else next.delete('brands');
    });
    trackEvent('inventory_filter_change', { filter_key: 'brand', filter_value: brand });
  };

  const toggleCategory = (category: string) => {
    setParamsClean((next) => {
      next.delete('boatType');
      const exists = selectedCategories.includes(category);
      const updated = exists
        ? selectedCategories.filter((c) => c !== category)
        : [...selectedCategories, category];
      if (updated.length > 0) next.set('categories', updated.join(','));
      else next.delete('categories');
    });
    trackEvent('inventory_filter_change', { filter_key: 'category', filter_value: category });
  };

  const updateParam = (key: string, value: string, defaultValue = '') => {
    setParamsClean((next) => {
      if (!value || value === defaultValue) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    trackEvent('inventory_filter_change', { filter_key: key, filter_value: value || 'all' });
  };

  const resetAllFilters = () => {
    setSearchInput('');
    const next = new URLSearchParams();
    if (status !== 'current') {
      next.set('status', status);
    }
    setSearchParams(next, { replace: true });
    trackEvent('inventory_filter_change', { filter_key: 'reset', filter_value: 'all' });
  };

  // Build API query string (excluding pagination which runs cleanly over filtered results)
  const apiQueryString = useMemo(() => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status && status !== 'all') params.set('status', status);
    if (selectedBrands.length > 0) params.set('brands', selectedBrands.join(','));
    if (selectedCategories.length > 0) params.set('categories', selectedCategories.join(','));
    if (trailer !== 'all') params.set('trailer', trailer);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (minYear) params.set('minYear', minYear);
    if (maxYear) params.set('maxYear', maxYear);
    if (maxHours) params.set('maxHours', maxHours);
    if (sort) params.set('sort', sort);
    return params.toString();
  }, [
    q,
    status,
    selectedBrands,
    selectedCategories,
    trailer,
    minPrice,
    maxPrice,
    minYear,
    maxYear,
    maxHours,
    sort,
  ]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetch(`/api/inventory${apiQueryString ? `?${apiQueryString}` : ''}`)
      .then((res) => {
        if (!res.ok) throw new Error('Inventory request failed');
        return res.json();
      })
      .then((data: { items: BoatListing[]; facets: Facets; counts?: Counts }) => {
        if (!active) return;
        setItems(data.items ?? []);
        setFacets(data.facets ?? null);
        if (data.counts) setCounts(data.counts);
      })
      .catch(() => {
        if (active) {
          setError('Unable to load boat inventory right now. Please refresh or try again.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [apiQueryString]);

  const panelFilterCount = useMemo(() => {
    let count = 0;
    count += selectedBrands.length;
    count += selectedCategories.length;
    if (minPrice || maxPrice) count += 1;
    if (minYear || maxYear) count += 1;
    if (maxHours) count += 1;
    if (trailer !== 'all') count += 1;
    return count;
  }, [selectedBrands, selectedCategories, minPrice, maxPrice, minYear, maxYear, maxHours, trailer]);

  const totalActiveFilters = panelFilterCount + (q ? 1 : 0);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, items.length);
  const visibleItems = useMemo(
    () => items.slice(startIndex, endIndex),
    [items, startIndex, endIndex],
  );

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    setParamsClean((next) => {
      if (clamped <= 1) next.delete('page');
      else next.set('page', String(clamped));
    }, false);
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const priceMinBound = facets?.priceRange.min ?? 25000;
  const priceMaxBound = facets?.priceRange.max ?? 225000;
  const yearMinBound = facets?.yearRange.min ?? 1957;
  const yearMaxBound = facets?.yearRange.max ?? 2025;
  const hoursMaxBound = facets?.hoursMax ?? 900;

  const currentMaxHoursNum = maxHours ? Number(maxHours) : hoursMaxBound;
  const returnSearch = searchParams.toString();

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Page Header */}
      <section className="bg-[#F8F7F4] border-b border-[#E5E4DF] py-10 sm:py-14">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.1em] text-[#64748B]">
              Port Carling &amp; Muskoka Brokerage
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
              Current Boat Inventory
            </h1>
            <p className="text-sm sm:text-base text-[#475569]">
              Every vessel is photographed, inspected, and represented directly by Bentley Dockside. Select any boat to open its dedicated specification sheet, gallery, and 360° virtual tour.
            </p>
          </div>

          {/* Availability Status Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter by availability status"
            className="inline-flex items-center p-1 bg-white border border-[#E5E4DF] rounded-sm self-start md:self-auto"
          >
            {(
              [
                { value: 'current', label: 'Current', count: counts.current ?? counts.available },
                { value: 'all', label: 'All Listings', count: counts.all },
                { value: 'Sold', label: 'Sold', count: counts.sold },
              ] as const
            ).map((tab) => {
              const isSelected = status === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setParamsClean((next) => {
                      if (tab.value === 'current') next.delete('status');
                      else next.set('status', tab.value);
                    });
                  }}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F223A] text-white'
                      : 'text-[#475569] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                  {tab.count > 0 ? ` (${tab.count})` : ''}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bentley Dockside Listings Grid Section */}
      <section ref={gridTopRef} className="py-8 sm:py-10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          {/* Primary Listings Grid Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[#E5E4DF]">
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 flex-1 min-w-0">
              {/* Search Box */}
              <div className="relative flex-1 min-w-[210px] sm:max-w-xs">
                <Search
                  className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="inventory-search" className="sr-only">
                  Search boats
                </label>
                <input
                  id="inventory-search"
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search make, model, lake, stock #..."
                  className="w-full h-10 pl-9 pr-8 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0F223A] transition-colors"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#111827] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Collapsible Filters (N) Button */}
              <button
                type="button"
                aria-expanded={filtersOpen}
                aria-controls="inventory-filter-dropdown"
                onClick={() => setFiltersOpen((prev) => !prev)}
                className={`h-10 inline-flex items-center gap-2 px-4 text-sm font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filtersOpen || panelFilterCount > 0
                    ? 'bg-[#0F223A] text-white border-[#0F223A] hover:bg-[#173356]'
                    : 'bg-white text-[#111827] border-[#D6D5CE] hover:border-[#0F223A] hover:bg-[#F8F7F4]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span>Filters{panelFilterCount > 0 ? ` (${panelFilterCount})` : ''}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    filtersOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {totalActiveFilters > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="h-10 inline-flex items-center gap-1.5 px-3 text-xs font-medium text-[#475569] hover:text-[#0F223A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear all</span>
                </button>
              )}
            </div>

            {/* Live Count & Sort */}
            <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
              <p className="text-sm text-[#475569] tabular-nums whitespace-nowrap">
                {loading ? (
                  'Updating inventory...'
                ) : items.length === 0 ? (
                  '0 vessels'
                ) : (
                  <>
                    Showing{' '}
                    <strong className="font-semibold text-[#111827]">
                      {startIndex + 1}–{endIndex}
                    </strong>{' '}
                    of <strong className="font-semibold text-[#111827]">{items.length}</strong>{' '}
                    {items.length === 1 ? 'vessel' : 'vessels'}
                  </>
                )}
              </p>

              <div className="flex items-center gap-2">
                <label htmlFor="inventory-sort" className="text-xs text-[#64748B] hidden sm:inline">
                  Sort:
                </label>
                <select
                  id="inventory-sort"
                  value={sort}
                  onChange={(e) => updateParam('sort', e.target.value, 'year-desc')}
                  className="h-10 px-3 text-sm bg-white border border-[#D6D5CE] rounded-sm text-[#111827] focus:outline-none focus:border-[#0F223A] cursor-pointer"
                >
                  <option value="year-desc">Newest Year</option>
                  <option value="featured">Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="hours-asc">Lowest Hours</option>
                  <option value="length-desc">Longest Length</option>
                </select>
              </div>
            </div>
          </div>

          {/* Expandable Listings Grid Filter Panel */}
          {filtersOpen && (
            <div
              id="inventory-filter-dropdown"
              className="mt-4 p-5 sm:p-6 bg-[#F8F7F4] border border-[#E5E4DF] rounded-sm space-y-5"
            >
              {/* Row 1: Categories, Brands, Trailer */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Multi-Select Categories */}
                <div className="lg:col-span-4 space-y-2">
                  <span className="block text-xs font-semibold text-[#111827]">Category</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(facets?.boatTypes ?? []).map((cat) => {
                      const active = selectedCategories.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => toggleCategory(cat)}
                          className={`px-2.5 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#0F223A] text-white border-[#0F223A]'
                              : 'bg-white text-[#475569] border-[#D6D5CE] hover:border-[#0F223A] hover:text-[#111827]'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Multi-Select Brands */}
                <div className="lg:col-span-5 space-y-2">
                  <span className="block text-xs font-semibold text-[#111827]">
                    Manufacturer / Brand
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(facets?.manufacturers ?? []).map((brand) => {
                      const active = selectedBrands.includes(brand);
                      return (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => toggleBrand(brand)}
                          className={`px-2.5 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#0F223A] text-white border-[#0F223A]'
                              : 'bg-white text-[#475569] border-[#D6D5CE] hover:border-[#0F223A] hover:text-[#111827]'
                          }`}
                        >
                          {brand}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Trailer Included / Excluded */}
                <div className="lg:col-span-3 space-y-2">
                  <span className="block text-xs font-semibold text-[#111827]">Trailer</span>
                  <div className="inline-flex w-full p-1 bg-[#EAE9E4] rounded-sm">
                    {(
                      [
                        { value: 'all', label: 'All' },
                        { value: 'included', label: 'Included' },
                        { value: 'excluded', label: 'No Trailer' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateParam('trailer', opt.value, 'all')}
                        className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                          trailer === opt.value
                            ? 'bg-white text-[#0F223A] shadow-xs'
                            : 'text-[#475569] hover:text-[#111827]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 2: Price Range, Model Year, Max Engine Hours, Reset */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-4 border-t border-[#E5E4DF] items-end">
                {/* Price Range */}
                <div className="md:col-span-4 space-y-1.5">
                  <span className="block text-xs font-semibold text-[#111827]">
                    Price Range ({formatShortPrice(priceMinBound)} – {formatShortPrice(priceMaxBound)})
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      aria-label="Minimum price"
                      value={minPrice}
                      onChange={(e) => updateParam('minPrice', e.target.value)}
                      className="h-9 px-2.5 text-xs bg-white border border-[#D6D5CE] rounded-sm text-[#111827]"
                    >
                      <option value="">Min: Any</option>
                      <option value="30000">$30,000+</option>
                      <option value="50000">$50,000+</option>
                      <option value="75000">$75,000+</option>
                      <option value="100000">$100,000+</option>
                      <option value="150000">$150,000+</option>
                    </select>
                    <select
                      aria-label="Maximum price"
                      value={maxPrice}
                      onChange={(e) => updateParam('maxPrice', e.target.value)}
                      className="h-9 px-2.5 text-xs bg-white border border-[#D6D5CE] rounded-sm text-[#111827]"
                    >
                      <option value="">Max: Any</option>
                      <option value="50000">Up to $50,000</option>
                      <option value="75000">Up to $75,000</option>
                      <option value="100000">Up to $100,000</option>
                      <option value="150000">Up to $150,000</option>
                      <option value="200000">Up to $200,000</option>
                    </select>
                  </div>
                </div>

                {/* Model Year Range */}
                <div className="md:col-span-4 space-y-1.5">
                  <span className="block text-xs font-semibold text-[#111827]">
                    Model Year ({yearMinBound} – {yearMaxBound})
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      aria-label="Minimum model year"
                      value={minYear}
                      onChange={(e) => updateParam('minYear', e.target.value)}
                      className="h-9 px-2.5 text-xs bg-white border border-[#D6D5CE] rounded-sm text-[#111827]"
                    >
                      <option value="">From: Any</option>
                      <option value="2024">2024+</option>
                      <option value="2022">2022+</option>
                      <option value="2018">2018+</option>
                      <option value="2010">2010+</option>
                      <option value="2000">2000+</option>
                    </select>
                    <select
                      aria-label="Maximum model year"
                      value={maxYear}
                      onChange={(e) => updateParam('maxYear', e.target.value)}
                      className="h-9 px-2.5 text-xs bg-white border border-[#D6D5CE] rounded-sm text-[#111827]"
                    >
                      <option value="">To: Any</option>
                      <option value="2025">Up to 2025</option>
                      <option value="2023">Up to 2023</option>
                      <option value="2020">Up to 2020</option>
                      <option value="2015">Up to 2015</option>
                      <option value="2005">Up to 2005</option>
                    </select>
                  </div>
                </div>

                {/* Engine Hours Range Slider */}
                <div className="md:col-span-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="filter-max-hours" className="font-semibold text-[#111827]">
                      Max Engine Hours
                    </label>
                    <span className="font-mono tabular-nums text-[#0F223A]">
                      {maxHours ? `≤ ${Number(maxHours).toLocaleString('en-CA')} hrs` : 'Any'}
                    </span>
                  </div>
                  <input
                    id="filter-max-hours"
                    type="range"
                    min={0}
                    max={hoursMaxBound}
                    step={25}
                    value={currentMaxHoursNum}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      updateParam('maxHours', val >= hoursMaxBound ? '' : String(val));
                    }}
                    className="w-full h-2 accent-[#0F223A] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#64748B]">
                    <span>0 hrs</span>
                    <span>{hoursMaxBound}+ hrs</span>
                  </div>
                </div>

                {/* Reset Button */}
                <div className="md:col-span-1 flex md:justify-end">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    disabled={panelFilterCount === 0}
                    className="w-full md:w-auto h-9 inline-flex items-center justify-center gap-1.5 px-3 text-xs font-semibold text-[#111827] bg-white border border-[#D6D5CE] rounded-sm hover:bg-[#F3F2EE] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Active Category Quick Summary Strip when filters collapsed */}
          {!filtersOpen && (selectedCategories.length > 0 || selectedBrands.length > 0) && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              {selectedCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F8F7F4] border border-[#D6D5CE] text-[#111827] rounded-sm hover:border-[#0F223A] cursor-pointer"
                >
                  <span>{cat}</span>
                  <X className="w-3 h-3 text-[#64748B]" />
                </button>
              ))}
              {selectedBrands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => toggleBrand(brand)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F8F7F4] border border-[#D6D5CE] text-[#111827] rounded-sm hover:border-[#0F223A] cursor-pointer"
                >
                  <span>{brand}</span>
                  <X className="w-3 h-3 text-[#64748B]" />
                </button>
              ))}
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div className="mt-6 border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] p-6 rounded-sm text-sm">
              {error}
            </div>
          )}

          {/* Inventory Grid */}
          <div className="mt-7">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[0, 1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    className="border border-[#E5E4DF] rounded-sm overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[16/10] bg-[#F3F2EE]" />
                    <div className="p-5 space-y-3">
                      <div className="h-3 w-28 bg-[#F3F2EE]" />
                      <div className="h-5 w-48 bg-[#F3F2EE]" />
                      <div className="h-4 w-32 bg-[#F3F2EE]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : visibleItems.length === 0 ? (
              <div className="border border-[#E5E4DF] bg-[#F8F7F4] p-10 sm:p-14 rounded-sm text-center max-w-2xl mx-auto space-y-4">
                <h2 className="text-xl font-semibold text-[#111827]">
                  No vessels currently match those exact filters
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Try broadening your price, year, or category filters—or tell us what you are looking for. Many Muskoka boats are matched privately through our off-market buyer list before public listing.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#0F223A] hover:bg-[#173356] rounded-sm transition-colors cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                  <Link
                    to="/buyer-concierge"
                    className="px-5 py-2.5 text-sm font-medium text-[#0F223A] border border-[#D6D5CE] bg-white hover:border-[#0F223A] rounded-sm transition-colors"
                  >
                    Ask About Off-Market Boats
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleItems.map((boat) => (
                    <BoatCard key={boat.id} boat={boat} returnSearch={returnSearch} />
                  ))}
                </div>

                {/* Pagination Bar */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Inventory pagination"
                    className="mt-10 pt-6 border-t border-[#E5E4DF] flex items-center justify-between gap-4"
                  >
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => goToPage(safePage - 1)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111827] bg-white border border-[#D6D5CE] rounded-sm hover:border-[#0F223A] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => goToPage(pageNum)}
                          aria-current={pageNum === safePage ? 'page' : undefined}
                          className={`w-9 h-9 text-xs font-mono tabular-nums font-medium rounded-sm border transition-colors cursor-pointer ${
                            pageNum === safePage
                              ? 'bg-[#0F223A] text-white border-[#0F223A]'
                              : 'bg-white text-[#475569] border-[#D6D5CE] hover:border-[#0F223A] hover:text-[#111827]'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => goToPage(safePage + 1)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111827] bg-white border border-[#D6D5CE] rounded-sm hover:border-[#0F223A] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
