export const BROKERAGE_CONTACT = {
  companyName: 'Bentley Dockside',
  legalName: 'Bentley Dockside Boat Sales',
  brokerName: 'Tony Bentley',
  brokerRole: 'Listing Broker',
  phoneDisplay: '(705) 706-1045',
  phoneHref: 'tel:+17057061045',
  smsHref: 'sms:+17057061045',
  email: 'info@bentleydockside.com',
  location: 'Port Carling, Ontario',
  serviceAreas: [
    'Lake Muskoka',
    'Lake Rosseau',
    'Lake Joseph',
    'Lake of Bays',
    'Georgian Bay',
    'Lake Simcoe',
    'Port Carling',
    'Bracebridge',
    'Gravenhurst',
    'Huntsville',
    'Parry Sound',
    'Haliburton & Kawarthas',
  ],
  hours: 'Available 7 days a week by appointment across Muskoka & Georgian Bay',
  websiteUrl: 'https://www.bentleydockside.com',
} as const;

export const SELLER_REPRESENTATION_CONTENT = {
  headline: 'Sell Your Boat Directly From Your Boathouse',
  subheadline:
    'A modern yacht-style brokerage approach tailored specifically for Muskoka’s day-boat market—connecting local sellers with qualified buyers across Ontario and Canada.',
  commissionNote:
    'Standard 10% brokerage commission payable only upon successful sale, with zero upfront listing costs.',
  boathouseBenefits: [
    {
      number: '01',
      title: 'Keep Enjoying Your Boat Until It Sells',
      body: 'Unlike traditional dealerships that take physical possession of your boat for the entire season, Bentley Dockside markets your vessel directly from your boathouse or slip. You never risk losing a Muskoka summer while waiting for the right buyer.',
    },
    {
      number: '02',
      title: 'Editorial Media & 360° Presentation',
      body: 'Every brokerage listing receives studio-calibre photography, aerial drone visuals, immersive 360-degree virtual inspections, walkthrough video, and a dedicated search-indexed listing page built to give out-of-region buyers complete confidence.',
    },
    {
      number: '03',
      title: 'National Reach Beyond Local Foot Traffic',
      body: 'Targeted digital marketing, Meta advertising campaigns, private buyer list matching, and search visibility place your vessel in front of serious buyers across the GTA, Ottawa, Ontario, and Canada.',
    },
    {
      number: '04',
      title: 'Qualified Showings & Seamless Closing',
      body: 'We handle every inquiry, pre-qualify buyers, coordinate dockside viewings and sea trials, draft purchase agreements, manage lien checks, and oversee closing from initial valuation to final handover.',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Complimentary Market Valuation',
      detail:
        'We assess comparable Ontario sales, engine hours, maintenance records, and seasonal demand to establish a sharp, defensible asking price.',
    },
    {
      step: '02',
      title: 'On-Site Dockside Media Production',
      detail:
        'We visit your boathouse or marina to capture high-resolution photography, video walkthroughs, 360° cabin views, and complete technical specifications.',
    },
    {
      step: '03',
      title: 'Targeted Launch & Private Buyer Matching',
      detail:
        'Your vessel launches across Bentley Dockside, our private active-buyer list, and targeted Ontario digital channels.',
    },
    {
      step: '04',
      title: 'Negotiation, Survey & Closing',
      detail:
        'We qualify offers, coordinate marine surveys and sea trials, prepare documentation, and finalize a clean, stress-free closing.',
    },
  ],
};

export const BUYER_CONCIERGE_CONTENT = {
  headline: 'Private Buyer Concierge & Representation',
  subheadline:
    'Independent representation dedicated solely to your best interests—whether you are sourcing an off-market Muskoka boat or negotiating a dealership purchase.',
  programs: [
    {
      id: 'private-concierge',
      title: 'Private Acquisition Concierge',
      subtitle: 'End-to-end boat sourcing & representation',
      description:
        'Ideal for buyers who want a trusted marine specialist to locate, vet, negotiate, and deliver the right vessel—including private off-market boats across Muskoka, Georgian Bay, and beyond.',
      includes: [
        'Bespoke search across off-market boathouse owners, brokerages, and dealerships',
        'Objective market valuation and comparable pricing analysis',
        'Independent price negotiation and trade-in optimization',
        'Coordination of mechanical inspections, marine surveys, and sea trials',
        'Financing guidance, lien verification, and dockside delivery oversight',
      ],
    },
    {
      id: 'quick-buy',
      title: 'Quick-Buy & Negotiation Program',
      subtitle: 'Professional backing when you have already found your boat',
      description:
        'Already found a specific new or pre-owned boat at a dealership or private seller? Engage Bentley Dockside to handle negotiations, protect your trade-in value, and navigate closing pitfalls without guesswork.',
      includes: [
        'Stress-free dealership or private-seller price negotiation',
        'Trade-in value benchmarking and optimization',
        'Review of purchase contracts and marine financing terms',
        'Step-by-step mentorship through inspection, insurance, and delivery',
      ],
    },
  ],
};

export const FINANCING_CONTENT = {
  headline: 'Marine Financing Guidance',
  subheadline:
    'Clear, transparent pathways to finance your next new or pre-owned vessel in Canada—whether purchasing through Bentley Dockside or privately.',
  highlights: [
    {
      title: 'Competitive Canadian Marine Rates',
      detail:
        'Access established Canadian marine lending partners offering fixed and variable terms tailored specifically for pleasure craft.',
    },
    {
      title: 'Extended Amortization Options',
      detail:
        'Flexible amortization schedules designed to keep monthly payments manageable while preserving capital liquidity.',
    },
    {
      title: 'Private & Brokerage Transactions',
      detail:
        'Financing support applies to Bentley Dockside brokerage inventory as well as qualifying private-party purchases arranged through our Buyer Concierge.',
    },
    {
      title: 'Pre-Approval Before You Shop',
      detail:
        'Secure pre-approval ahead of viewings so you can act decisively when a sought-after Muskoka vessel hits the market.',
    },
  ],
};

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'evaluating-engine-hours-on-used-boats',
    title: 'Evaluating Engine Hours on Used Boats: What Actually Matters in Muskoka',
    category: 'Buyer Guide',
    date: 'May 2026',
    readTime: '5 min read',
    excerpt:
      'Why engine hours alone rarely tell the full story of a pre-owned Muskoka boat—and how maintenance history, winterization, and usage patterns matter more.',
    body: [
      'One of the first questions every boat buyer asks is simple: how many hours are on the engine? While low hours can indicate light seasonal use, treating hour count as the sole measure of vessel health can lead buyers to overlook exceptional boats—or buy poorly maintained ones.',
      'In Ontario’s cottage country, a typical freshwater season runs roughly 30 to 50 hours per summer. A well-used boat with 220 hours that has been stored indoors, serviced annually by a certified marine technician, and exercised regularly often outperforms a five-year-old vessel with 25 hours that sat idle with stale fuel and neglected impellers.',
      'When evaluating any pre-owned wake boat, bowrider, or classic runabout, request documented winterization receipts, oil-change intervals, and—for modern fuel-injected V8s—an ECM diagnostic scan showing RPM distribution across the engine’s life. Combined with a qualified marine survey and on-water sea trial, these records provide true peace of mind.',
    ],
  },
  {
    slug: 'what-to-look-for-when-buying-an-older-boat',
    title: 'What to Look For When Buying an Older Pre-Owned Boat',
    category: 'Inspection & Valuation',
    date: 'April 2026',
    readTime: '6 min read',
    excerpt:
      'A practical checklist covering hull integrity, upholstery longevity, electrical systems, and documentation before making an offer on an older freshwater vessel.',
    body: [
      'Well-built freshwater boats hold their appeal for decades—especially in Muskoka, where vessels are never exposed to corrosive saltwater. Still, purchasing a boat over eight to ten years old calls for disciplined inspection beyond a quick dockside glance.',
      'Start with structural and mechanical fundamentals: inspect gelcoat below the waterline for blistering or impact repairs, check transom firmness and bilge cleanliness, verify smooth steering and throttle engagement, and test every switch on the helm including ballast pumps, blowers, and navigation lighting.',
      'Equally important is verifying clear title and lien status under Ontario’s PPSA registry prior to closing. Working with an independent brokerage ensures purchase agreements include proper sea-trial and mechanical-inspection contingencies before funds change hands.',
    ],
  },
  {
    slug: 'why-selling-from-your-boathouse-outperforms-consignment-lots',
    title: 'Why Selling Directly From Your Boathouse Outperforms Traditional Consignment Lots',
    category: 'Seller Strategy',
    date: 'March 2026',
    readTime: '4 min read',
    excerpt:
      'How yacht-style brokerage representation lets Muskoka boat owners maximize resale value without surrendering their summer on the water.',
    body: [
      'Traditionally, cottage owners looking to sell a day boat faced two imperfect options: haul the vessel to a dealership consignment lot and lose use of it for the summer, or navigate endless low-ball inquiries and unqualified dock visits on classified websites.',
      'Bentley Dockside was built to solve that exact problem. By bringing full-service yacht brokerage standards to Muskoka day boats, wake surf boats, and runabouts, your boat stays safely in your own boathouse while our team handles studio-grade photography, 360° virtual tours, targeted Ontario marketing, and vetted private viewings.',
      'Buyers appreciate inspecting a boat in its real freshwater environment, and owners retain full enjoyment of their vessel right up until closing day.',
    ],
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      'Bentley Dockside photographed and marketed our boat right from our Lake Rosseau boathouse. We kept using it through June, avoided hauling it to a lot, and closed smoothly with a qualified buyer from Toronto.',
    author: 'Mark & Carolyn H.',
    context: 'Seller Representation · Lake Rosseau',
  },
  {
    quote:
      'We wanted a low-hour wakesurf boat that wasn’t publicly listed yet. Bentley Dockside sourced the exact hull we were after, coordinated the mechanical inspection, and handled every detail before our long weekend.',
    author: 'David R.',
    context: 'Private Buyer Concierge · Lake Muskoka',
  },
  {
    quote:
      'Transparent, responsive, and zero pressure. Having an independent broker benchmark our trade-in and negotiate our new boat saved us time and thousands of dollars.',
    author: 'Sarah & Andrew T.',
    context: 'Quick-Buy Program · Georgian Bay',
  },
];

export const APPROVED_BROKERAGE_KNOWLEDGE = `
Company: Bentley Dockside Boat Sales (Port Carling, Ontario, Canada)
Phone / Text: (705) 706-1045
Email: info@bentleydockside.com
Service Regions: Muskoka (Lake Muskoka, Lake Rosseau, Lake Joseph, Lake of Bays), Port Carling, Bracebridge, Gravenhurst, Huntsville, Georgian Bay, Parry Sound, Lake Simcoe, Orillia, Haliburton, Kawarthas, and buyers across Ontario and Canada.
Core Focus: Independent boat brokerage bringing a yacht-style representation model to the Muskoka day-boat, wake/surf boat, bowrider, pontoon, and classic wood runabout market.
Seller Representation ("Sell From Your Boathouse"):
- Owners keep their boat safely in their own boathouse or slip and can continue using it until sold, avoiding traditional dealership consignment lots.
- Includes professional photography, aerial drone media, 360-degree virtual tours, custom walkthrough videos, dedicated SEO listing pages, targeted Meta/social ads, buyer screening, in-person showings, offer drafting, and closing coordination.
- Standard brokerage commission is 10% payable upon successful sale, with no upfront costs until sold. (Final listing terms are always confirmed directly with Bentley Dockside.)
Buyer Representation:
- Private Buyer Concierge: End-to-end boat sourcing (including off-market boathouse owners and dealerships), objective market valuations, negotiation, survey/inspection/sea-trial coordination, and delivery oversight.
- Quick-Buy Program: For buyers who already found a boat at a dealership or private seller and want professional negotiation, trade-in optimization, and contract/financing review.
- Off-Market Buyer List: If a visitor does not see the exact boat in current inventory, Bentley Dockside maintains an active buyer list and off-market network across Muskoka and Georgian Bay.
Free Boat Valuations:
- Complimentary, market-based boat assessments factoring in Ontario comparable sales, age, engine hours, maintenance records, and condition.
Marine Financing:
- Financing guidance and referrals through Canadian marine lenders for brokerage and qualifying private purchases.
Brands Frequently Handled:
- New & brokerage experience spanning Tigé, ATX, Crest, NauticStar, MasterCraft, Malibu, Centurion, Moomba, Four Winns, Ski Sanger, Scarab, Godfrey, Boston Whaler, Hacker-Craft, and classic Muskoka runabouts.
`;
