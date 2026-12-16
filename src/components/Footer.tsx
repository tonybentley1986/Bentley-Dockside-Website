import { Link } from 'react-router-dom';
import { BROKERAGE_CONTACT } from '../../shared/siteContent.ts';
import { trackEvent } from '../utils/analytics.ts';
import { BrandLogo } from './BrandLogo.tsx';

export function Footer() {
  return (
    <footer className="bg-[#F8F7F4] border-t border-[#E5E4DF] text-[#475569]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Region */}
          <div className="space-y-4">
            <Link
              to="/"
              aria-label="Bentley Dockside — Home"
              className="inline-flex items-center transition-opacity duration-150 hover:opacity-85"
            >
              <BrandLogo compact />
            </Link>
            <p className="text-sm leading-relaxed text-[#475569] max-w-xs">
              Independent boat brokerage operating in {BROKERAGE_CONTACT.location}. Bringing yacht-style representation to Muskoka, Georgian Bay, Lake Simcoe, and Ontario’s premier freshwater lakes.
            </p>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Serving Lake Muskoka · Lake Rosseau · Lake Joseph · Lake of Bays · Georgian Bay · Haliburton
            </p>
          </div>

          {/* Buy */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.08em] text-[#111827]">Buy</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/listings" className="hover:text-[#0F223A] transition-colors">
                  All Boat Listings
                </Link>
              </li>
              <li>
                <Link
                  to="/listings?categories=Wake%20%2F%20Surf"
                  className="hover:text-[#0F223A] transition-colors"
                >
                  Wake &amp; Surf Boats
                </Link>
              </li>
              <li>
                <Link to="/buyer-concierge" className="hover:text-[#0F223A] transition-colors">
                  Private Buyer Concierge
                </Link>
              </li>
              <li>
                <Link to="/financing" className="hover:text-[#0F223A] transition-colors">
                  Get Marine Financing
                </Link>
              </li>
            </ul>
          </div>

          {/* Sell & Brokerage */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.08em] text-[#111827]">Sell &amp; Resources</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/seller-representation" className="hover:text-[#0F223A] transition-colors">
                  Seller Representation
                </Link>
              </li>
              <li>
                <Link to="/sell-your-boat" className="hover:text-[#0F223A] transition-colors">
                  Sell From Your Boathouse
                </Link>
              </li>
              <li>
                <Link to="/valuation" className="hover:text-[#0F223A] transition-colors">
                  Free Boat Valuation
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#0F223A] transition-colors">
                  Boating Journal &amp; Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Broker Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.08em] text-[#111827]">Direct Brokerage</h3>
            <div className="space-y-2 text-sm">
              <p className="font-medium text-[#111827]">
                {BROKERAGE_CONTACT.companyName} · {BROKERAGE_CONTACT.location}
              </p>
              <p>
                <a
                  href={BROKERAGE_CONTACT.phoneHref}
                  onClick={() => trackEvent('phone_click', { placement: 'footer' })}
                  className="font-mono tabular-nums text-[#0F223A] hover:underline"
                >
                  {BROKERAGE_CONTACT.phoneDisplay}
                </a>
                <span className="text-[#64748B]"> · Call or Text</span>
              </p>
              <p>
                <a
                  href={`mailto:${BROKERAGE_CONTACT.email}`}
                  onClick={() => trackEvent('email_click', { placement: 'footer' })}
                  className="hover:text-[#0F223A] hover:underline"
                >
                  {BROKERAGE_CONTACT.email}
                </a>
              </p>
              <p className="text-xs text-[#64748B] pt-1">{BROKERAGE_CONTACT.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#E5E4DF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            © {new Date().getFullYear()} {BROKERAGE_CONTACT.legalName}. All prices listed in Canadian Dollars (CAD).
          </p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-[#0F223A] transition-colors">
              Privacy &amp; CASL Consent
            </Link>
            <a href="/sitemap.xml" className="hover:text-[#0F223A] transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
