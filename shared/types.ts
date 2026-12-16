export type BoatStatus = 'Available' | 'Pending' | 'Sold' | 'Coming Soon';

export type BoatCurrency = 'CAD' | 'USD';

export type BoatType =
  | 'Wake / Surf'
  | 'Bowrider'
  | 'Pontoon'
  | 'Performance'
  | 'Jet Boat'
  | 'Runabout / Classic'
  | 'Fishing';

export interface BoatImage {
  url: string;
  alt: string;
  caption: string;
}

export interface BoatSpecRow {
  label: string;
  value: string;
}

export interface BoatSpecGroup {
  title: string;
  rows: BoatSpecRow[];
}

export interface BoatSpecifications {
  lengthOverall: string;
  lengthFeet: number;
  beam: string;
  dryWeight: string;
  draft: string;
  fuelCapacity: string;
  seatingCapacity: string;
  seats: number;
  hullMaterial: string;
  hullColour: string;
  propulsion: string;
  engineMake: string;
  engineModel: string;
  horsepower: string;
  engineHours: number;
  engineHoursDisplay?: string;
  fuelType: string;
  ballast?: string;
  trailerIncluded: boolean;
  trailerDetails: string;
}

export interface BoatListing {
  id: string;
  stockNumber: string;
  slug: string;
  legacyPaths?: string[];
  year: number;
  manufacturer: string;
  model: string;
  title: string;
  boatType: BoatType;
  priceCad: number;
  currency: BoatCurrency;
  originalPriceCad?: number;
  status: BoatStatus;
  featured: boolean;
  location: string;
  lakeRegion: string;
  dateAdded: string;
  soldDate?: string;
  summary: string;
  description: string[];
  highlights: string[];
  features: string[];
  inclusionNote?: string;
  ownershipHistory?: string;
  specs: BoatSpecifications;
  specGroups?: BoatSpecGroup[];
  images: BoatImage[];
  cloudPanoUrl?: string;
  youtubeEmbedUrl?: string;
  videoTour?: {
    title: string;
    duration: string;
    description: string;
    thumbnailUrl: string;
    embedUrl?: string;
  };
  showInGrid?: boolean;
  gridOrder?: number;
  gridBadge?: string;
  relatedListingIds?: string[];
  financing?: {
    enabled?: boolean;
    downPaymentPercent?: number;
    interestRate?: number;
    termYears?: number;
    disclaimer?: string;
  };
  dataSource: 'verified-site-audit' | 'live-firestore' | 'inventory-dashboard';
}

export interface InquiryPayload {
  inquiryType:
    | 'Request More Information'
    | 'Schedule a Viewing'
    | 'Speak With the Broker'
    | 'Make an Offer'
    | 'Seller Representation'
    | 'Boat Valuation'
    | 'Buyer Concierge'
    | 'Financing Inquiry'
    | 'General Contact'
    | 'AI Assistant Handoff';
  name: string;
  email: string;
  phone: string;
  preferredContact: 'Phone' | 'Text' | 'Email';
  boatSlug?: string;
  boatTitle?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  hasTradeIn?: boolean;
  // Optional seller/valuation fields
  vesselYear?: string;
  vesselMakeModel?: string;
  vesselHours?: string;
  vesselLocation?: string;
  // Anti-spam and CASL privacy consent
  consentGiven: boolean;
  website?: string; // Honeypot field (must remain empty)
  conversationSummary?: string;
}

export interface InquiryResponse {
  ok: boolean;
  referenceId?: string;
  submittedAt?: string;
  message: string;
  forwardedToWebhook?: boolean;
  error?: string;
}

export interface AssistantBoatCard {
  slug: string;
  stockNumber: string;
  title: string;
  priceCad: number;
  currency: BoatCurrency;
  status: BoatStatus;
  engineHours: number;
  lengthOverall: string;
  location: string;
  imageUrl: string;
  boatType: BoatType;
}

export interface ChatTurnMessage {
  role: 'user' | 'assistant';
  content: string;
  recommendedBoats?: AssistantBoatCard[];
  handoffSubmitted?: {
    referenceId: string;
    inquiryType: string;
  };
  timestamp: string;
}
