import { BROKERAGE_CONTACT, BLOG_ARTICLES } from '../shared/siteContent.ts';
import type { BoatListing } from '../shared/types.ts';
import { getBoatBySlug, getInventory } from './inventoryStore.ts';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

function getBaseUrl(): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured !== 'MY_APP_URL') {
    return configured.replace(/\/+$/, '');
  }
  return BROKERAGE_CONTACT.websiteUrl;
}

function formatPrice(amount: number, currency: 'CAD' | 'USD' = 'CAD'): string {
  const formatted = new Intl.NumberFormat(currency === 'USD' ? 'en-US' : 'en-CA', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
  return `${formatted} ${currency}`;
}

function resolveImageUrl(baseUrl: string, url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return `${baseUrl}${url}`;
}

function formatEngineLabel(engineMake: string, engineModel: string): string {
  const make = engineMake.trim();
  const model = engineModel.trim();
  if (!model) return make;
  if (!make || model.toLowerCase().includes(make.toLowerCase())) return model;
  return `${make} ${model}`;
}

function buildLocalBusinessSchema(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#organization`,
    name: BROKERAGE_CONTACT.companyName,
    legalName: BROKERAGE_CONTACT.legalName,
    url: baseUrl,
    telephone: '+1-705-706-1045',
    email: BROKERAGE_CONTACT.email,
    description:
      'Independent luxury boat brokerage operating in Port Carling, Muskoka, Ontario specializing in boat sales, seller representation from your boathouse, buyer concierge, and marine valuations.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Port Carling',
      addressRegion: 'ON',
      addressCountry: 'CA',
    },
    areaServed: BROKERAGE_CONTACT.serviceAreas.map((area) => ({
      '@type': 'Place',
      name: `${area}, Ontario`,
    })),
    priceRange: '$$$',
  };
}

function buildProductSchema(boat: BoatListing, baseUrl: string) {
  const availabilityMap: Record<BoatListing['status'], string> = {
    Available: 'https://schema.org/InStock',
    'Coming Soon': 'https://schema.org/PreOrder',
    Pending: 'https://schema.org/LimitedAvailability',
    Sold: 'https://schema.org/SoldOut',
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: boat.title,
    description: boat.summary,
    sku: boat.stockNumber || boat.id,
    brand: {
      '@type': 'Brand',
      name: boat.manufacturer,
    },
    model: boat.model,
    category: boat.boatType,
    image: boat.images.slice(0, 8).map((img) => resolveImageUrl(baseUrl, img.url)),
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Model Year', value: String(boat.year) },
      { '@type': 'PropertyValue', name: 'Length Overall', value: boat.specs.lengthOverall },
      {
        '@type': 'PropertyValue',
        name: 'Engine Hours',
        value: boat.specs.engineHoursDisplay || `${boat.specs.engineHours} hrs`,
      },
      {
        '@type': 'PropertyValue',
        name: 'Engine',
        value: formatEngineLabel(boat.specs.engineMake, boat.specs.engineModel),
      },
      { '@type': 'PropertyValue', name: 'Location', value: boat.location },
    ],
    offers: {
      '@type': 'Offer',
      url: `${baseUrl}/listings/${boat.slug}`,
      priceCurrency: boat.currency,
      price: String(boat.priceCad),
      itemCondition:
        boat.specs.engineHours === 0 && boat.year >= 2023
          ? 'https://schema.org/NewCondition'
          : 'https://schema.org/UsedCondition',
      availability: availabilityMap[boat.status],
      seller: {
        '@type': 'Organization',
        name: BROKERAGE_CONTACT.companyName,
      },
    },
  };
}

function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export async function injectRouteSeo(templateHtml: string, rawPath: string): Promise<string> {
  const baseUrl = getBaseUrl();
  const cleanPath = rawPath.split('?')[0].replace(/\/+$/, '') || '/';

  let title = 'Bentley Dockside | Muskoka Independent Boat Brokerage & Sales';
  let description =
    'Independent boat brokerage in Port Carling, Muskoka. Browse curated wake surf boats, bowriders, pontoons, and classic runabouts, or sell directly from your boathouse.';
  let ogImage = `${baseUrl}/src/assets/images/hero_video_poster.webp`;
  const schemas: unknown[] = [buildLocalBusinessSchema(baseUrl)];
  let noscriptHtml = '';

  const listingMatch = cleanPath.match(/^\/listings\/([^/]+)$/);
  if (listingMatch) {
    const slug = decodeURIComponent(listingMatch[1]);
    const boat = await getBoatBySlug(slug);
    if (boat) {
      const priceLabel = formatPrice(boat.priceCad, boat.currency);
      title = `${boat.title} — ${priceLabel} | Bentley Dockside Muskoka`;
      description = `${boat.status}: ${boat.title} in ${boat.location}. ${boat.specs.lengthOverall}, ${boat.specs.engineHoursDisplay || `${boat.specs.engineHours} hrs`}, ${formatEngineLabel(boat.specs.engineMake, boat.specs.engineModel)}. Represented by Bentley Dockside.`;
      if (boat.images[0]?.url) {
        ogImage = resolveImageUrl(baseUrl, boat.images[0].url);
      }
      schemas.push(buildProductSchema(boat, baseUrl));
      schemas.push(
        buildBreadcrumbSchema([
          { name: 'Home', url: `${baseUrl}/` },
          { name: 'Listings', url: `${baseUrl}/listings` },
          { name: boat.title, url: `${baseUrl}/listings/${boat.slug}` },
        ]),
      );
      noscriptHtml = `
        <main style="max-width:960px;margin:0 auto;padding:32px;font-family:sans-serif">
          <h1>${escapeHtml(boat.title)}</h1>
          <p><strong>${escapeHtml(priceLabel)}</strong> — ${escapeHtml(boat.status)} — Stock #${escapeHtml(boat.stockNumber)} — ${escapeHtml(boat.location)}</p>
          <p>${escapeHtml(boat.summary)}</p>
          ${boat.description.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          <h2>Specifications</h2>
          <ul>
            <li>Length Overall: ${escapeHtml(boat.specs.lengthOverall)}</li>
            <li>Beam: ${escapeHtml(boat.specs.beam)}</li>
            <li>Engine: ${escapeHtml(formatEngineLabel(boat.specs.engineMake, boat.specs.engineModel))}</li>
            <li>Engine Hours: ${escapeHtml(boat.specs.engineHoursDisplay || `${boat.specs.engineHours} hrs`)}</li>
            <li>Location: ${escapeHtml(boat.location)} (${escapeHtml(boat.lakeRegion)})</li>
          </ul>
          <p>Listing Broker: ${escapeHtml(BROKERAGE_CONTACT.brokerName)} — Bentley Dockside: (705) 706-1045 or info@bentleydockside.com</p>
        </main>
      `;
    }
  } else if (cleanPath === '/listings') {
    const inventory = await getInventory();
    title = 'Current Boat Inventory | Bentley Dockside Muskoka';
    description =
      'Explore curated wake surf boats, bowriders, pontoons, performance boats, jet boats, and classic runabouts represented by Bentley Dockside in Muskoka, Ontario.';
    schemas.push(
      buildBreadcrumbSchema([
        { name: 'Home', url: `${baseUrl}/` },
        { name: 'Listings', url: `${baseUrl}/listings` },
      ]),
    );
    noscriptHtml = `
      <main style="max-width:960px;margin:0 auto;padding:32px;font-family:sans-serif">
        <h1>Current Boat Inventory — Bentley Dockside</h1>
        <ul>
          ${inventory
            .map(
              (b) =>
                `<li><a href="/listings/${escapeHtml(b.slug)}">${escapeHtml(b.title)}</a> — ${escapeHtml(formatPrice(b.priceCad, b.currency))} (${escapeHtml(b.status)}, ${escapeHtml(b.location)})</li>`,
            )
            .join('')}
        </ul>
      </main>
    `;
  } else if (cleanPath === '/seller-representation' || cleanPath === '/sell-your-boat') {
    title = 'Sell Your Boat From Your Boathouse | Seller Representation — Bentley Dockside';
    description =
      'Keep enjoying your boat in your Muskoka boathouse while Bentley Dockside markets it across Ontario with editorial media, 360° tours, and vetted showings.';
    schemas.push(
      buildBreadcrumbSchema([
        { name: 'Home', url: `${baseUrl}/` },
        { name: 'Seller Representation', url: `${baseUrl}${cleanPath}` },
      ]),
    );
  } else if (cleanPath === '/buyer-concierge') {
    title = 'Private Buyer Concierge & Quick-Buy Program | Bentley Dockside Muskoka';
    description =
      'Independent buyer representation in Muskoka and Georgian Bay. Access off-market boats, dealership negotiation support, surveys, and seamless delivery.';
    schemas.push(
      buildBreadcrumbSchema([
        { name: 'Home', url: `${baseUrl}/` },
        { name: 'Buyer Concierge', url: `${baseUrl}/buyer-concierge` },
      ]),
    );
  } else if (cleanPath === '/financing') {
    title = 'Canadian Boat Financing Guidance | Bentley Dockside Muskoka';
    description =
      'Competitive Canadian marine financing options for Bentley Dockside brokerage boats and qualifying private-party purchases across Ontario.';
  } else if (cleanPath === '/valuation') {
    title = 'Free Boat Market Valuation in Muskoka | Bentley Dockside';
    description =
      'Request a complimentary, market-based boat valuation from Bentley Dockside factoring in Ontario comparables, engine hours, and seasonal Muskoka demand.';
  } else if (cleanPath === '/blog') {
    title = 'Muskoka Boating Insights & Brokerage Guides | Bentley Dockside Blog';
    description =
      'Practical Muskoka boat buying and selling guides covering engine hours, inspections, valuations, and boathouse brokerage strategy.';
    noscriptHtml = `
      <main style="max-width:960px;margin:0 auto;padding:32px;font-family:sans-serif">
        <h1>Bentley Dockside Journal</h1>
        ${BLOG_ARTICLES.map((a) => `<article><h2>${escapeHtml(a.title)}</h2><p>${escapeHtml(a.excerpt)}</p></article>`).join('')}
      </main>
    `;
  } else if (cleanPath === '/contact') {
    title = 'Contact Bentley Dockside | Port Carling, Muskoka';
    description =
      'Reach Bentley Dockside in Port Carling, Ontario by phone or text at (705) 706-1045 or email info@bentleydockside.com.';
  } else {
    const inventory = await getInventory();
    const featured = inventory.filter((b) => b.featured && b.status === 'Available');
    noscriptHtml = `
      <main style="max-width:960px;margin:0 auto;padding:32px;font-family:sans-serif">
        <h1>Bentley Dockside — Independent Boat Brokerage in Muskoka, Ontario</h1>
        <p>${escapeHtml(description)}</p>
        <h2>Featured Inventory</h2>
        <ul>
          ${featured
            .map(
              (b) =>
                `<li><a href="/listings/${escapeHtml(b.slug)}">${escapeHtml(b.title)}</a> — ${escapeHtml(formatPrice(b.priceCad, b.currency))} (${escapeHtml(b.location)})</li>`,
            )
            .join('')}
        </ul>
        <p>Port Carling, ON · Call or Text (705) 706-1045 · info@bentleydockside.com</p>
      </main>
    `;
  }

  const canonicalUrl = `${baseUrl}${cleanPath === '/' ? '/' : cleanPath}`;
  const headInjection = [
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    ...schemas.map(
      (schema) => `<script type="application/ld+json">${safeJsonLd(schema)}</script>`,
    ),
  ].join('\n    ');

  let rendered = templateHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    )
    .replace('<!--SEO_HEAD-->', headInjection)
    .replace('<!--SEO_NOSCRIPT-->', noscriptHtml ? `<noscript>${noscriptHtml}</noscript>` : '');

  return rendered;
}

export async function generateSitemapXml(): Promise<string> {
  const baseUrl = getBaseUrl();
  const inventory = await getInventory();
  const today = new Date().toISOString().split('T')[0];

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/listings', priority: '0.95', changefreq: 'daily' },
    { path: '/seller-representation', priority: '0.9', changefreq: 'monthly' },
    { path: '/sell-your-boat', priority: '0.9', changefreq: 'monthly' },
    { path: '/buyer-concierge', priority: '0.85', changefreq: 'monthly' },
    { path: '/valuation', priority: '0.85', changefreq: 'monthly' },
    { path: '/financing', priority: '0.75', changefreq: 'monthly' },
    { path: '/blog', priority: '0.75', changefreq: 'weekly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  ];

  const urls = [
    ...staticRoutes.map(
      (r) => `  <url>
    <loc>${escapeHtml(`${baseUrl}${r.path}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
    ),
    ...inventory.map(
      (b) => `  <url>
    <loc>${escapeHtml(`${baseUrl}/listings/${b.slug}`)}</loc>
    <lastmod>${escapeHtml(b.dateAdded)}</lastmod>
    <changefreq>${b.status === 'Sold' ? 'yearly' : 'weekly'}</changefreq>
    <priority>${b.status === 'Sold' ? '0.5' : '0.85'}</priority>
  </url>`,
    ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;
}

export function generateRobotsTxt(): string {
  const baseUrl = getBaseUrl();
  return `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml
`;
}
