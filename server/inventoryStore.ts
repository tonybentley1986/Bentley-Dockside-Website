import { INITIAL_INVENTORY } from '../shared/inventoryData.ts';
import type {
  BoatCurrency,
  BoatImage,
  BoatListing,
  BoatSpecGroup,
  BoatStatus,
  BoatType,
} from '../shared/types.ts';

export interface InventoryQuery {
  q?: string;
  manufacturer?: string;
  brands?: string[];
  model?: string;
  boatType?: string;
  categories?: string[];
  status?: string;
  trailer?: 'all' | 'included' | 'excluded';
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  minLength?: number;
  maxLength?: number;
  maxHours?: number;
  featuredOnly?: boolean;
  sort?:
    | 'featured'
    | 'price-asc'
    | 'price-desc'
    | 'year-desc'
    | 'year-asc'
    | 'recent'
    | 'hours-asc'
    | 'length-desc';
}

// Live Bentley Dockside Inventory Dashboard Firestore database
// (https://bentley-dockside-inventory-dash.ai.studio/)
const INVENTORY_DASHBOARD_FS_BASE =
  'https://firestore.googleapis.com/v1/projects/gen-lang-client-0400237617/databases/ai-studio-7e0d2657-a40e-4f33-92d9-996bf67017df/documents';
const INVENTORY_DASHBOARD_RUN_QUERY_URL = `${INVENTORY_DASHBOARD_FS_BASE}:runQuery`;

const FEED_CACHE_TTL_MS = 60 * 1000; // 60-second live sync cadence
const FETCH_TIMEOUT_MS = 5000;

let cachedInventory: BoatListing[] = [...INITIAL_INVENTORY];
let lastFeedSyncAt = 0;
let inFlightSync: Promise<BoatListing[]> | null = null;

function isSafeHttpsFeedUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function sanitizeImageUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return '';
    return parsed.toString();
  } catch {
    return '';
  }
}

function sanitizeCloudPanoUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return undefined;
    const host = parsed.hostname.toLowerCase();
    if (host === 'cloudpano.com' || host.endsWith('.cloudpano.com')) {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function parseYouTubeVideoId(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return undefined;
    const host = parsed.hostname.toLowerCase();
    let candidate = '';
    if (host === 'youtu.be') {
      candidate = parsed.pathname.replace(/^\/+/, '').split('/')[0] || '';
    } else if (
      host === 'youtube.com' ||
      host === 'www.youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com' ||
      host === 'www.youtube-nocookie.com'
    ) {
      if (parsed.pathname === '/watch') {
        candidate = parsed.searchParams.get('v') || '';
      } else if (
        parsed.pathname.startsWith('/embed/') ||
        parsed.pathname.startsWith('/shorts/') ||
        parsed.pathname.startsWith('/live/')
      ) {
        candidate = parsed.pathname.split('/')[2] || '';
      }
    }
    if (/^[a-zA-Z0-9_-]{6,20}$/.test(candidate)) {
      return candidate;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function decodeFsValue(val: unknown): unknown {
  if (!val || typeof val !== 'object') return undefined;
  const v = val as Record<string, unknown>;
  if ('stringValue' in v) return typeof v.stringValue === 'string' ? v.stringValue : '';
  if ('integerValue' in v) {
    const n = Number(v.integerValue);
    return Number.isFinite(n) ? n : 0;
  }
  if ('doubleValue' in v) {
    const n = Number(v.doubleValue);
    return Number.isFinite(n) ? n : 0;
  }
  if ('booleanValue' in v) return Boolean(v.booleanValue);
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return typeof v.timestampValue === 'string' ? v.timestampValue : '';
  if ('arrayValue' in v) {
    const arr = v.arrayValue as { values?: unknown[] } | undefined;
    return Array.isArray(arr?.values) ? arr.values.map(decodeFsValue) : [];
  }
  if ('mapValue' in v) {
    const map = v.mapValue as { fields?: Record<string, unknown> } | undefined;
    const fields = map?.fields ?? {};
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(fields)) {
      out[key] = decodeFsValue(fields[key]);
    }
    return out;
  }
  return undefined;
}

function decodeFsDoc(doc: Record<string, unknown>): Record<string, unknown> | null {
  const fields = doc.fields as Record<string, unknown> | undefined;
  if (!fields || typeof fields !== 'object') return null;
  const out: Record<string, unknown> = {};
  const docName = typeof doc.name === 'string' ? doc.name : '';
  out._docId = docName.split('/').pop() || '';
  for (const key of Object.keys(fields)) {
    out[key] = decodeFsValue(fields[key]);
  }
  return out;
}

function asString(val: unknown, fallback = ''): string {
  return typeof val === 'string' ? val.trim() : fallback;
}

function asNumber(val: unknown, fallback = 0): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string') {
    const cleaned = val.replace(/[^0-9.-]/g, '');
    if (cleaned) {
      const n = Number(cleaned);
      if (Number.isFinite(n)) return n;
    }
  }
  return fallback;
}

function parseFirstFloat(raw: unknown, fallback = 0): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  if (typeof raw !== 'string') return fallback;
  const match = raw.match(/\d+(?:\.\d+)?/);
  if (!match) return fallback;
  const n = Number(match[0]);
  return Number.isFinite(n) ? n : fallback;
}

function parseEngineHours(raw: unknown): { numeric: number; display: string } {
  const text = asString(raw);
  if (!text) return { numeric: 0, display: 'Upon Request' };
  const lower = text.toLowerCase();
  if (lower.includes('upon request') || lower.includes('tbd') || lower.includes('ask')) {
    return { numeric: 0, display: text };
  }
  const match = text.replace(/,/g, '').match(/\d+/);
  if (!match) {
    return { numeric: 0, display: text };
  }
  const numeric = Number(match[0]);
  return {
    numeric: Number.isFinite(numeric) ? numeric : 0,
    display: text,
  };
}

function parseSeats(cabinsText: string, specGroups: BoatSpecGroup[]): {
  count: number;
  display: string;
} {
  const searchPool = [cabinsText];
  for (const group of specGroups) {
    for (const row of group.rows) {
      if (/seat|capacity|accommodat|passenger|person/i.test(row.label)) {
        searchPool.push(row.value);
      }
    }
  }

  for (const text of searchPool) {
    if (!text) continue;
    const rangeMatch = text.match(/(\d+)\s*[–-]\s*(\d+)/);
    if (rangeMatch) {
      const high = Number(rangeMatch[2]);
      if (Number.isFinite(high) && high > 0 && high <= 30) {
        return { count: high, display: `${rangeMatch[1]}–${rangeMatch[2]} Passengers` };
      }
    }
    const seatsMatch = text.match(/(?:seats|capacity|passengers|persons)\s*:?\s*(\d+)/i);
    if (seatsMatch) {
      const n = Number(seatsMatch[1]);
      if (Number.isFinite(n) && n > 0 && n <= 30) {
        return { count: n, display: `${n} Passengers` };
      }
    }
    const numMatch = text.match(/\b(\d{1,2})\b/);
    if (numMatch && /seat|person|passenger|cuddy/i.test(text)) {
      const n = Number(numMatch[1]);
      if (Number.isFinite(n) && n > 0 && n <= 30) {
        return { count: n, display: `${n} Passengers` };
      }
    }
  }

  return { count: 8, display: cabinsText || 'Confirm with Broker' };
}

function findSpecRow(specGroups: BoatSpecGroup[], pattern: RegExp): string {
  for (const group of specGroups) {
    for (const row of group.rows) {
      if (pattern.test(row.label) && row.value.trim()) {
        return row.value.trim();
      }
    }
  }
  return '';
}

function normalizeBoatType(
  rawClass: string,
  make: string,
  model: string,
  title: string,
): BoatType {
  const combined = `${rawClass} ${make} ${model} ${title}`.toLowerCase();

  // Jet boats first so "Twin-Engine Jet Surf Boat" maps cleanly to Jet Boat
  if (/\bjet\b|scarab|yamaha\s+212/i.test(combined)) {
    return 'Jet Boat';
  }
  if (/tritoon|pontoon|berkshire|godfrey|monaco/i.test(combined)) {
    return 'Pontoon';
  }
  if (/wake|surf|v-drive|mastercraft|nautique|malibu|sanger/i.test(combined)) {
    return 'Wake / Surf';
  }
  if (/offshore|cigarette|sutphen|high-performance|performance powerboat/i.test(combined)) {
    return 'Performance';
  }
  if (
    /antique|wooden|mahogany|shepherd|hacker-craft|hacker craft|classic.*runabout|racer/i.test(
      combined,
    )
  ) {
    return 'Runabout / Classic';
  }
  if (/fishing|center console|bass boat|walleye/i.test(combined)) {
    return 'Fishing';
  }
  if (/utility\s*\/\s*sport\s*runabout|boston whaler/i.test(combined)) {
    return 'Runabout / Classic';
  }
  if (/bowrider|deck boat|dual console|heritage launch|runabout/i.test(combined)) {
    return 'Bowrider';
  }
  return 'Bowrider';
}

function normalizeStatus(rawStatus: string, gridBadge: string, priceDisplayNote: string): BoatStatus {
  const s = rawStatus.trim().toLowerCase();
  if (s === 'sold') return 'Sold';
  if (s === 'pending' || s === 'sale pending') return 'Pending';
  if (s === 'coming_soon' || s === 'coming soon') return 'Coming Soon';
  if (s === 'draft') {
    if (/coming soon/i.test(gridBadge) || /coming soon/i.test(priceDisplayNote)) {
      return 'Coming Soon';
    }
    return 'Coming Soon';
  }
  if (s === 'available' || s === 'active') return 'Available';
  if (/pending/i.test(gridBadge)) return 'Pending';
  if (/coming soon/i.test(gridBadge)) return 'Coming Soon';
  return 'Available';
}

function parseReducedFromPrice(note: string): number | undefined {
  if (!note) return undefined;
  const match = note.match(/reduced\s+from\s+\$?([\d,]+)/i);
  if (!match) return undefined;
  const parsed = Number(match[1].replace(/,/g, ''));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

function deriveLakeRegion(location: string): string {
  const loc = location.toLowerCase();
  if (loc.includes('muskoka') || loc.includes('port carling') || loc.includes('bracebridge') || loc.includes('gravenhurst') || loc.includes('huntsville') || loc.includes('rosseau') || loc.includes('joseph')) {
    return 'Muskoka Lakes';
  }
  if (loc.includes('simcoe') || loc.includes('orillia') || loc.includes('barrie') || loc.includes('innisfil')) {
    return 'Lake Simcoe';
  }
  if (loc.includes('georgian') || loc.includes('parry sound') || loc.includes('midland') || loc.includes('penetanguishene') || loc.includes('honey harbour')) {
    return 'Georgian Bay';
  }
  if (loc.includes('kawartha') || loc.includes('bobcaygeon') || loc.includes('peterborough') || loc.includes('lindsay')) {
    return 'Kawartha Lakes';
  }
  if (loc.includes('haliburton')) {
    return 'Haliburton Highlands';
  }
  return 'Muskoka & Ontario Lakes';
}

function extractEngineMake(engineSummary: string, fallbackMake: string): string {
  const knownBrands = [
    'Mercury Racing',
    'Mercury',
    'MerCruiser',
    'Ilmor',
    'Indmar',
    'PCM',
    'Volvo Penta',
    'Yamaha',
    'Rotax',
    'BRP',
    'Honda',
    'Suzuki',
    'Evinrude',
    'Crusader',
    'Chrysler',
  ];
  for (const brand of knownBrands) {
    if (engineSummary.toLowerCase().includes(brand.toLowerCase())) {
      return brand;
    }
  }
  return fallbackMake;
}

function mapPublicPageToBoat(raw: Record<string, unknown>): BoatListing | null {
  const id = asString(raw.id) || asString(raw._docId);
  const title = asString(raw.title);
  const make = asString(raw.make);
  const model = asString(raw.model);
  const year = asNumber(raw.year);

  if (!id || (!title && (!make || !model))) return null;

  const rawSlug = asString(raw.urlSlug) || id;
  const slug = rawSlug
    .toLowerCase()
    .replace(/^\/+|\/+$/g, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '') || id;

  // Find matching fallback entry ONLY to preserve legacy URL aliases (never overriding live dashboard data)
  const legacyMatch = INITIAL_INVENTORY.find(
    (b) =>
      b.id.toLowerCase() === id.toLowerCase() ||
      b.slug.toLowerCase() === slug.toLowerCase() ||
      (b.legacyPaths ?? []).some(
        (lp) => lp.replace(/^\/+|\/+$/g, '').toLowerCase() === slug.toLowerCase(),
      ),
  );

  const currency: BoatCurrency = asString(raw.currency).toUpperCase() === 'USD' ? 'USD' : 'CAD';
  const priceCad = asNumber(raw.price);
  const gridBadge = asString(raw.gridBadge);
  const priceDisplayNote = asString(raw.priceDisplayNote);
  const status = normalizeStatus(asString(raw.status), gridBadge, priceDisplayNote);
  const originalPriceCad = parseReducedFromPrice(priceDisplayNote);
  const boatClass = asString(raw.boatClass);
  const displayTitle = title || `${year ? `${year} ` : ''}${make} ${model}`.trim();
  const boatType = normalizeBoatType(boatClass, make, model, displayTitle);
  const location = asString(raw.location) || 'Port Carling, Muskoka, ON';
  const stockNumber = asString(raw.stockNumber) || `BD-${year || 'MS'}`;

  // Map specGroups from Inventory Dashboard ({ category, items: [{ label, value }] })
  const rawSpecGroups = Array.isArray(raw.specGroups) ? raw.specGroups : [];
  const specGroups: BoatSpecGroup[] = rawSpecGroups
    .map((group) => {
      if (!group || typeof group !== 'object') return null;
      const g = group as Record<string, unknown>;
      const groupTitle = asString(g.category) || asString(g.title);
      const rawItems = Array.isArray(g.items)
        ? g.items
        : Array.isArray(g.rows)
          ? g.rows
          : [];
      const rows = rawItems
        .map((item) => {
          if (!item || typeof item !== 'object') return null;
          const r = item as Record<string, unknown>;
          const label = asString(r.label);
          const value = asString(r.value);
          return label && value ? { label, value } : null;
        })
        .filter((r): r is { label: string; value: string } => r !== null);
      return groupTitle && rows.length > 0 ? { title: groupTitle, rows } : null;
    })
    .filter((g): g is BoatSpecGroup => g !== null);

  const keySpecs =
    raw.keySpecs && typeof raw.keySpecs === 'object'
      ? (raw.keySpecs as Record<string, unknown>)
      : {};

  const lengthFeet =
    parseFirstFloat(keySpecs.lengthFt) ||
    parseFirstFloat(findSpecRow(specGroups, /^length/i)) ||
    22;
  const lengthOverall =
    findSpecRow(specGroups, /^length/i) ||
    (asString(keySpecs.lengthFt) ? `${asString(keySpecs.lengthFt)} ft` : `${lengthFeet} ft`);

  const rawBeam = asString(keySpecs.beamFt);
  const beam =
    findSpecRow(specGroups, /^beam/i) ||
    (rawBeam ? (/ft|'|m/i.test(rawBeam) ? rawBeam : `${rawBeam} ft`) : 'Confirm with Broker');

  const rawDraft = asString(keySpecs.draftFt);
  const draft =
    findSpecRow(specGroups, /^draft/i) ||
    (rawDraft ? (/ft|'|in|m/i.test(rawDraft) ? rawDraft : `${rawDraft} ft`) : 'Confirm with Broker');

  const dryWeight = findSpecRow(specGroups, /weight/i) || 'Confirm with Broker';
  const fuelCapacity = findSpecRow(specGroups, /fuel\s*cap/i) || 'Confirm with Broker';
  const hullMaterial =
    asString(keySpecs.hullMaterial) ||
    findSpecRow(specGroups, /hull\s*(material|type)/i) ||
    'Fibreglass';
  const hullColour = findSpecRow(specGroups, /colo?ur|exterior/i) || 'See Gallery';

  const engineSummary =
    asString(keySpecs.engineSummary) ||
    findSpecRow(specGroups, /^engine/i) ||
    'Confirm with Broker';
  const engineMake = extractEngineMake(engineSummary, make || 'Marine');
  const propulsion =
    findSpecRow(specGroups, /drive|propulsion/i) ||
    (engineSummary.toLowerCase().includes('outboard')
      ? 'Outboard'
      : engineSummary.toLowerCase().includes('jet')
        ? 'Twin Jet Drive'
        : engineSummary.toLowerCase().includes('v-drive')
          ? 'V-Drive Inboard'
          : engineSummary.toLowerCase().includes('sterndrive')
            ? 'Sterndrive'
            : 'Marine Propulsion');

  const hpMatch = engineSummary.match(/(\d{2,4}\s*HP)/i);
  const horsepower =
    findSpecRow(specGroups, /horsepower|power/i) || (hpMatch ? hpMatch[1] : engineSummary);

  const { numeric: engineHours, display: engineHoursDisplay } = parseEngineHours(
    keySpecs.engineHours,
  );
  const fuelType = asString(keySpecs.fuelType) || 'Gasoline';
  const ballast = findSpecRow(specGroups, /ballast/i) || undefined;
  const trailerIncluded = raw.trailerIncluded === true;
  const trailerDetails =
    findSpecRow(specGroups, /trailer|inclusions/i) ||
    (trailerIncluded ? 'Trailer included' : 'Not included (delivery available)');

  const seatsInfo = parseSeats(asString(keySpecs.cabins), specGroups);

  // Sanitize photos strictly (HTTPS-only or relative path)
  const rawPhotos = Array.isArray(raw.photos) ? raw.photos : [];
  const images: BoatImage[] = rawPhotos
    .map((photo, idx) => {
      if (!photo || typeof photo !== 'object') return null;
      const p = photo as Record<string, unknown>;
      const url = sanitizeImageUrl(p.url);
      if (!url) return null;
      return {
        url,
        alt: asString(p.alt) || `${displayTitle} — Photo ${idx + 1}`,
        caption: asString(p.caption) || `${displayTitle} — ${location}`,
      };
    })
    .filter((img): img is BoatImage => img !== null);

  // Description paragraphs
  const rawDescription = asString(raw.description);
  const description = rawDescription
    ? rawDescription
        .split(/\n{2,}|\r\n\r\n/)
        .map((p) => p.replace(/\s+/g, ' ').trim())
        .filter(Boolean)
    : [
        asString(raw.summary) ||
          `${displayTitle} represented directly by Bentley Dockside in ${location}.`,
      ];

  const highlights = Array.isArray(raw.highlights)
    ? raw.highlights.map((h) => asString(h)).filter(Boolean)
    : [];

  // Sanitize 360 CloudPano virtual tour & YouTube walkthrough video URLs
  const cloudPanoUrl = sanitizeCloudPanoUrl(raw.virtualTourUrl);
  const youtubeId = parseYouTubeVideoId(raw.youtubeVideoUrl);
  const youtubeEmbedUrl = youtubeId ? `https://www.youtube.com/embed/${youtubeId}` : undefined;
  const videoTour = youtubeId
    ? {
        title: asString(raw.youtubeVideoLabel) || `${displayTitle} — Video Walkthrough`,
        duration: 'Walkthrough',
        description: `Watch the full video walkthrough of this ${displayTitle} represented by Bentley Dockside.`,
        thumbnailUrl: `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
        embedUrl: youtubeEmbedUrl,
      }
    : undefined;

  const updatedAt = asString(raw.updatedAt);
  const dateAdded = updatedAt ? updatedAt.slice(0, 10) : new Date().toISOString().slice(0, 10);

  // Collect legacy URL aliases so old bookmarks and previous slugs resolve cleanly
  const aliasSet = new Set<string>();
  if (legacyMatch) {
    if (legacyMatch.slug.toLowerCase() !== slug.toLowerCase()) {
      aliasSet.add(`/${legacyMatch.slug}`);
    }
    for (const lp of legacyMatch.legacyPaths ?? []) {
      aliasSet.add(lp);
    }
  }
  const listingUrlStr = asString(raw.listingUrl);
  if (listingUrlStr) {
    try {
      const parsedListingUrl = new URL(listingUrlStr);
      const pathAlias = parsedListingUrl.pathname.replace(/\/+$/, '');
      if (pathAlias && pathAlias !== '/' && !pathAlias.startsWith('/listings/')) {
        aliasSet.add(pathAlias);
      }
    } catch {
      // Ignore malformed listingUrl
    }
  }

  const rawFinancing =
    raw.financing && typeof raw.financing === 'object'
      ? (raw.financing as Record<string, unknown>)
      : undefined;

  const financing = rawFinancing
    ? {
        enabled: rawFinancing.enabled !== false,
        downPaymentPercent: asNumber(rawFinancing.downPaymentPercent, 20),
        interestRate: asNumber(rawFinancing.interestRate, 7.49),
        termYears: asNumber(rawFinancing.termYears, 15),
        disclaimer: asString(rawFinancing.disclaimer) || undefined,
      }
    : undefined;

  const relatedListingIds = Array.isArray(raw.relatedListingIds)
    ? raw.relatedListingIds.map((rid) => asString(rid)).filter(Boolean)
    : undefined;

  return {
    id,
    stockNumber,
    slug,
    legacyPaths: aliasSet.size > 0 ? Array.from(aliasSet) : undefined,
    year: year || new Date().getFullYear(),
    manufacturer: make || 'Bentley Dockside',
    model: model || displayTitle,
    title: displayTitle,
    boatType,
    priceCad,
    currency,
    originalPriceCad:
      originalPriceCad && originalPriceCad > priceCad ? originalPriceCad : undefined,
    status,
    featured: raw.featuredInGrid === true,
    location,
    lakeRegion: deriveLakeRegion(location),
    dateAdded,
    summary:
      asString(raw.summary) ||
      `${displayTitle} located in ${location}. ${lengthOverall}, ${engineSummary}.`,
    description,
    highlights,
    features: highlights,
    inclusionNote: priceDisplayNote || undefined,
    ownershipHistory: asString(raw.ownershipHistory) || undefined,
    specs: {
      lengthOverall,
      lengthFeet,
      beam,
      dryWeight,
      draft,
      fuelCapacity,
      seatingCapacity: seatsInfo.display,
      seats: seatsInfo.count,
      hullMaterial,
      hullColour,
      propulsion,
      engineMake,
      engineModel: engineSummary,
      horsepower,
      engineHours,
      engineHoursDisplay,
      fuelType,
      ballast,
      trailerIncluded,
      trailerDetails,
    },
    specGroups: specGroups.length > 0 ? specGroups : undefined,
    images,
    cloudPanoUrl,
    youtubeEmbedUrl,
    videoTour,
    showInGrid: raw.showInGrid !== false,
    gridOrder: typeof raw.gridOrder === 'number' && Number.isFinite(raw.gridOrder)
      ? raw.gridOrder
      : 9999,
    gridBadge: gridBadge || undefined,
    relatedListingIds,
    financing,
    dataSource: 'inventory-dashboard',
  };
}

async function fetchLiveDashboardInventory(): Promise<BoatListing[] | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(INVENTORY_DASHBOARD_RUN_QUERY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'publicPages' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'isPublished' },
              op: 'EQUAL',
              value: { booleanValue: true },
            },
          },
          limit: 100,
        },
      }),
      signal: controller.signal,
    });

    if (!res.ok) return null;

    const rows = (await res.json()) as Array<{ document?: Record<string, unknown> }>;
    if (!Array.isArray(rows)) return null;

    const mapped = rows
      .map((row) => (row?.document ? decodeFsDoc(row.document) : null))
      .filter((d): d is Record<string, unknown> => d !== null)
      .map(mapPublicPageToBoat)
      .filter((b): b is BoatListing => b !== null);

    if (mapped.length === 0) return null;

    // Preserve dashboard gridOrder as base ordering
    mapped.sort(
      (a, b) =>
        (a.gridOrder ?? 9999) - (b.gridOrder ?? 9999) ||
        b.year - a.year ||
        b.priceCad - a.priceCad,
    );

    return mapped;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchSinglePublicPageBySlug(slug: string): Promise<BoatListing | null> {
  const safeSlug = slug.trim().slice(0, 140);
  if (!safeSlug) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(INVENTORY_DASHBOARD_RUN_QUERY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'publicPages' }],
          where: {
            compositeFilter: {
              op: 'AND',
              filters: [
                {
                  fieldFilter: {
                    field: { fieldPath: 'isPublished' },
                    op: 'EQUAL',
                    value: { booleanValue: true },
                  },
                },
                {
                  fieldFilter: {
                    field: { fieldPath: 'urlSlug' },
                    op: 'EQUAL',
                    value: { stringValue: safeSlug },
                  },
                },
              ],
            },
          },
          limit: 1,
        },
      }),
      signal: controller.signal,
    });

    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{ document?: Record<string, unknown> }>;
    const firstDoc = Array.isArray(rows)
      ? rows.find((r) => r?.document && r.document.fields)?.document
      : undefined;
    if (!firstDoc) return null;

    const decoded = decodeFsDoc(firstDoc);
    return decoded ? mapPublicPageToBoat(decoded) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Retrieves live boat inventory directly from the Bentley Dockside Inventory Dashboard
 * (https://bentley-dockside-inventory-dash.ai.studio/) with a 60-second server cache.
 * Falls back gracefully to INITIAL_INVENTORY only if the remote feed is unreachable.
 */
export async function getInventory(forceRefresh = false): Promise<BoatListing[]> {
  const now = Date.now();
  if (!forceRefresh && lastFeedSyncAt > 0 && now - lastFeedSyncAt <= FEED_CACHE_TTL_MS) {
    return cachedInventory;
  }

  if (inFlightSync && !forceRefresh) {
    return inFlightSync;
  }

  const syncTask = (async (): Promise<BoatListing[]> => {
    const feedUrl = process.env.INVENTORY_FEED_URL?.trim();

    if (feedUrl && isSafeHttpsFeedUrl(feedUrl)) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
      try {
        const res = await fetch(feedUrl, {
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        });
        if (res.ok) {
          const data = (await res.json()) as unknown;
          if (Array.isArray(data) && data.length > 0 && typeof data[0]?.slug === 'string') {
            cachedInventory = data as BoatListing[];
            lastFeedSyncAt = Date.now();
            return cachedInventory;
          }
        }
      } catch {
        // Fall through to Inventory Dashboard Firestore
      } finally {
        clearTimeout(timeout);
      }
    }

    const liveBoats = await fetchLiveDashboardInventory();
    if (liveBoats && liveBoats.length > 0) {
      cachedInventory = liveBoats;
      lastFeedSyncAt = Date.now();
      return cachedInventory;
    }

    // Keep last known live data if we had a successful sync previously; otherwise fallback
    if (lastFeedSyncAt === 0) {
      cachedInventory = [...INITIAL_INVENTORY];
    }
    lastFeedSyncAt = Date.now();
    return cachedInventory;
  })();

  inFlightSync = syncTask;
  try {
    return await syncTask;
  } finally {
    if (inFlightSync === syncTask) {
      inFlightSync = null;
    }
  }
}

export function getLegacyBoatRedirects(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const boat of INITIAL_INVENTORY) {
    if (boat.legacyPaths) {
      for (const lp of boat.legacyPaths) {
        const normalized = lp.replace(/\/+$/, '').toLowerCase();
        if (normalized) {
          // Point legacy root paths like /2000cigarettetopgun directly to /listings/<slug>
          const cleanId = normalized.replace(/^\/+/, '');
          map[normalized] = `/listings/${cleanId || boat.slug}`;
        }
      }
    }
  }
  return map;
}

function matchesBoatIdentifier(boat: BoatListing, cleanSlug: string): boolean {
  if (
    boat.slug.toLowerCase() === cleanSlug ||
    boat.id.toLowerCase() === cleanSlug ||
    boat.stockNumber.toLowerCase() === cleanSlug
  ) {
    return true;
  }
  if (boat.legacyPaths) {
    return boat.legacyPaths.some(
      (lp) => lp.replace(/^\/+|\/+$/g, '').toLowerCase() === cleanSlug,
    );
  }
  return false;
}

export async function getBoatBySlug(slug: string): Promise<BoatListing | undefined> {
  const cleanSlug = slug.trim().toLowerCase();
  if (!cleanSlug) return undefined;

  const inventory = await getInventory();
  const cachedMatch = inventory.find((b) => matchesBoatIdentifier(b, cleanSlug));
  if (cachedMatch) return cachedMatch;

  // On-demand live lookup so newly published boats in the Inventory Dashboard load immediately
  const liveDirect = await fetchSinglePublicPageBySlug(cleanSlug);
  if (liveDirect) {
    // Refresh cache in background for subsequent grid requests
    cachedInventory = [
      liveDirect,
      ...cachedInventory.filter((b) => b.id !== liveDirect.id),
    ];
    return liveDirect;
  }

  return undefined;
}

export async function getRelatedBoats(boat: BoatListing, limit = 3): Promise<BoatListing[]> {
  const inventory = await getInventory();
  const visiblePool = inventory.filter((b) => b.slug !== boat.slug && b.showInGrid !== false);

  // 1. Honor curated relatedListingIds configured in the Inventory Dashboard first
  const curated: BoatListing[] = [];
  if (boat.relatedListingIds && boat.relatedListingIds.length > 0) {
    for (const relId of boat.relatedListingIds) {
      const match = visiblePool.find(
        (c) =>
          c.id.toLowerCase() === relId.toLowerCase() ||
          c.slug.toLowerCase() === relId.toLowerCase(),
      );
      if (match && !curated.some((existing) => existing.id === match.id)) {
        curated.push(match);
      }
      if (curated.length >= limit) return curated.slice(0, limit);
    }
  }

  // 2. Fill any remaining slots via similarity scoring among non-Sold vessels
  const curatedIds = new Set(curated.map((c) => c.id));
  const candidates = visiblePool.filter((b) => b.status !== 'Sold' && !curatedIds.has(b.id));

  const scored = candidates.map((candidate) => {
    let score = 0;
    if (candidate.boatType === boat.boatType) score += 4;
    if (candidate.manufacturer.toLowerCase() === boat.manufacturer.toLowerCase()) score += 3;
    const priceDiffRatio =
      Math.abs(candidate.priceCad - boat.priceCad) / Math.max(boat.priceCad, 1);
    if (priceDiffRatio <= 0.3) score += 2;
    if (candidate.status === 'Available') score += 1;
    return { candidate, score };
  });

  scored.sort((a, b) => b.score - a.score || b.candidate.year - a.candidate.year);
  return [...curated, ...scored.map((s) => s.candidate)].slice(0, limit);
}

export async function queryInventory(query: InventoryQuery = {}): Promise<{
  items: BoatListing[];
  total: number;
  source: 'inventory-dashboard' | 'fallback';
  counts: {
    all: number;
    available: number;
    current: number;
    sold: number;
  };
  facets: {
    manufacturers: string[];
    modelsByManufacturer: Record<string, string[]>;
    boatTypes: BoatType[];
    statuses: BoatStatus[];
    years: number[];
    priceRange: { min: number; max: number };
    yearRange: { min: number; max: number };
    hoursMax: number;
    lengthRange: { min: number; max: number };
  };
}> {
  const allPublished = await getInventory();
  const all = allPublished.filter((b) => b.showInGrid !== false);
  const source: 'inventory-dashboard' | 'fallback' = all.some(
    (b) => b.dataSource === 'inventory-dashboard',
  )
    ? 'inventory-dashboard'
    : 'fallback';

  const manufacturers = Array.from(new Set(all.map((b) => b.manufacturer))).sort();
  const modelsByManufacturer: Record<string, string[]> = {};
  for (const m of manufacturers) {
    modelsByManufacturer[m] = Array.from(
      new Set(all.filter((b) => b.manufacturer === m).map((b) => b.model)),
    ).sort();
  }
  const boatTypes = Array.from(new Set(all.map((b) => b.boatType))).sort() as BoatType[];
  const statuses: BoatStatus[] = ['Available', 'Pending', 'Coming Soon', 'Sold'];
  const years = Array.from(new Set(all.map((b) => b.year))).sort((a, b) => b - a);
  const prices = all.map((b) => b.priceCad);
  const lengths = all.map((b) => b.specs.lengthFeet);
  const hours = all.map((b) => b.specs.engineHours);

  const counts = {
    all: all.length,
    available: all.filter((b) => b.status === 'Available').length,
    current: all.filter((b) => b.status !== 'Sold').length,
    sold: all.filter((b) => b.status === 'Sold').length,
  };

  let results = [...all];

  if (query.q && query.q.trim()) {
    const terms = query.q
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    results = results.filter((boat) => {
      const haystack = [
        boat.title,
        boat.stockNumber,
        boat.manufacturer,
        boat.model,
        boat.boatType,
        boat.location,
        boat.lakeRegion,
        boat.summary,
        boat.specs.engineMake,
        boat.specs.engineModel,
        boat.specs.propulsion,
        ...boat.highlights,
        ...boat.features,
      ]
        .join(' ')
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }

  if (query.brands && query.brands.length > 0) {
    const targetBrands = new Set(query.brands.map((b) => b.toLowerCase()));
    results = results.filter((b) => targetBrands.has(b.manufacturer.toLowerCase()));
  } else if (query.manufacturer && query.manufacturer !== 'all') {
    const target = query.manufacturer.toLowerCase();
    results = results.filter((b) => b.manufacturer.toLowerCase() === target);
  }

  if (query.model && query.model !== 'all') {
    const target = query.model.toLowerCase();
    results = results.filter((b) => b.model.toLowerCase() === target);
  }

  if (query.categories && query.categories.length > 0) {
    const targetCats = new Set(query.categories.map((c) => c.toLowerCase()));
    results = results.filter((b) => targetCats.has(b.boatType.toLowerCase()));
  } else if (query.boatType && query.boatType !== 'all') {
    const target = query.boatType.toLowerCase();
    results = results.filter((b) => b.boatType.toLowerCase().includes(target));
  }

  if (query.status && query.status !== 'all') {
    const target = query.status.toLowerCase();
    if (target === 'current') {
      results = results.filter((b) => b.status !== 'Sold');
    } else {
      results = results.filter((b) => b.status.toLowerCase() === target);
    }
  }

  if (query.trailer === 'included') {
    results = results.filter((b) => b.specs.trailerIncluded);
  } else if (query.trailer === 'excluded') {
    results = results.filter((b) => !b.specs.trailerIncluded);
  }

  if (typeof query.minPrice === 'number' && !Number.isNaN(query.minPrice)) {
    results = results.filter((b) => b.priceCad >= query.minPrice!);
  }

  if (typeof query.maxPrice === 'number' && !Number.isNaN(query.maxPrice)) {
    results = results.filter((b) => b.priceCad <= query.maxPrice!);
  }

  if (typeof query.minYear === 'number' && !Number.isNaN(query.minYear)) {
    results = results.filter((b) => b.year >= query.minYear!);
  }

  if (typeof query.maxYear === 'number' && !Number.isNaN(query.maxYear)) {
    results = results.filter((b) => b.year <= query.maxYear!);
  }

  if (typeof query.minLength === 'number' && !Number.isNaN(query.minLength)) {
    results = results.filter((b) => b.specs.lengthFeet >= query.minLength!);
  }

  if (typeof query.maxLength === 'number' && !Number.isNaN(query.maxLength)) {
    results = results.filter((b) => b.specs.lengthFeet <= query.maxLength!);
  }

  if (typeof query.maxHours === 'number' && !Number.isNaN(query.maxHours)) {
    results = results.filter((b) => b.specs.engineHours <= query.maxHours!);
  }

  if (query.featuredOnly) {
    results = results.filter((b) => b.featured && b.status === 'Available');
  }

  const statusRank = (status: BoatStatus): number => {
    if (status === 'Available') return 0;
    if (status === 'Coming Soon') return 1;
    if (status === 'Pending') return 2;
    return 3;
  };

  switch (query.sort) {
    case 'price-asc':
      results.sort((a, b) => a.priceCad - b.priceCad);
      break;
    case 'price-desc':
      results.sort((a, b) => b.priceCad - a.priceCad);
      break;
    case 'year-asc':
      results.sort((a, b) => a.year - b.year || a.priceCad - b.priceCad);
      break;
    case 'hours-asc':
      results.sort((a, b) => a.specs.engineHours - b.specs.engineHours);
      break;
    case 'length-desc':
      results.sort((a, b) => b.specs.lengthFeet - a.specs.lengthFeet || b.year - a.year);
      break;
    case 'recent':
      results.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
      break;
    case 'featured':
      results.sort(
        (a, b) =>
          statusRank(a.status) - statusRank(b.status) ||
          (a.gridOrder ?? 9999) - (b.gridOrder ?? 9999) ||
          Number(b.featured) - Number(a.featured) ||
          b.year - a.year ||
          b.priceCad - a.priceCad,
      );
      break;
    case 'year-desc':
    default:
      results.sort(
        (a, b) =>
          statusRank(a.status) - statusRank(b.status) ||
          b.year - a.year ||
          b.priceCad - a.priceCad,
      );
      break;
  }

  const safePrices = prices.length > 0 ? prices : [25000, 225000];
  const safeYears = years.length > 0 ? years : [1957, new Date().getFullYear()];
  const safeLengths = lengths.length > 0 ? lengths : [16, 40];
  const rawMaxHours = Math.max(...hours, 100);
  const roundedHoursMax = Math.ceil(rawMaxHours / 50) * 50;

  return {
    items: results,
    total: results.length,
    source,
    counts,
    facets: {
      manufacturers,
      modelsByManufacturer,
      boatTypes,
      statuses,
      years,
      priceRange: {
        min: Math.floor(Math.min(...safePrices) / 5000) * 5000,
        max: Math.ceil(Math.max(...safePrices) / 5000) * 5000,
      },
      yearRange: {
        min: Math.min(...safeYears),
        max: Math.max(...safeYears),
      },
      hoursMax: roundedHoursMax,
      lengthRange: {
        min: Math.floor(Math.min(...safeLengths)),
        max: Math.ceil(Math.max(...safeLengths)),
      },
    },
  };
}
