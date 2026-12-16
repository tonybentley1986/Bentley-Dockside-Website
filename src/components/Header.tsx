import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BROKERAGE_CONTACT } from '../../shared/siteContent.ts';
import { trackEvent } from '../utils/analytics.ts';
import { BrandLogo } from './BrandLogo.tsx';

type DropdownKey = 'buy' | 'sell' | null;

export function Header() {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isBuyActive =
    location.pathname.startsWith('/listings') ||
    location.pathname === '/buyer-concierge' ||
    location.pathname === '/financing';

  const isSellActive =
    location.pathname === '/seller-representation' ||
    location.pathname === '/valuation' ||
    location.pathname === '/sell-your-boat';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5E4DF]">
      <div
        ref={navRef}
        className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8"
      >
        {/* Zone 1: Single-line Black & White Brand Logo */}
        <Link
          to="/"
          aria-label="Bentley Dockside — Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85"
        >
          <BrandLogo />
        </Link>

        {/* Zone 2: Preserved Navigation Hierarchy (Desktop) */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          <Link
            to="/"
            className={`relative py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              location.pathname === '/'
                ? 'text-[#0F223A] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0F223A]'
                : 'text-[#475569] hover:text-[#0F223A]'
            }`}
          >
            Home
          </Link>

          {/* Buy Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('buy')}
            onMouseLeave={() => setOpenDropdown((prev) => (prev === 'buy' ? null : prev))}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'buy'}
              aria-haspopup="menu"
              onClick={() => setOpenDropdown((prev) => (prev === 'buy' ? null : 'buy'))}
              className={`relative py-5 inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isBuyActive
                  ? 'text-[#0F223A] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0F223A]'
                  : 'text-[#475569] hover:text-[#0F223A]'
              }`}
            >
              <span>Buy</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'buy' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'buy' && (
              <div
                role="menu"
                className="absolute left-0 top-full w-64 bg-white border border-[#E5E4DF] shadow-[0_12px_32px_rgba(15,34,58,0.08)] py-2 rounded-sm"
              >
                <Link
                  role="menuitem"
                  to="/listings"
                  className="block px-4 py-2.5 hover:bg-[#F8F7F4] transition-colors"
                >
                  <span className="block text-sm font-medium text-[#111827]">Listings</span>
                  <span className="block text-xs text-[#64748B] mt-0.5">
                    Browse current &amp; sold Muskoka inventory
                  </span>
                </Link>
                <Link
                  role="menuitem"
                  to="/buyer-concierge"
                  className="block px-4 py-2.5 hover:bg-[#F8F7F4] transition-colors"
                >
                  <span className="block text-sm font-medium text-[#111827]">Buyer Concierge</span>
                  <span className="block text-xs text-[#64748B] mt-0.5">
                    Off-market sourcing &amp; Quick-Buy negotiation
                  </span>
                </Link>
                <Link
                  role="menuitem"
                  to="/financing"
                  className="block px-4 py-2.5 hover:bg-[#F8F7F4] transition-colors"
                >
                  <span className="block text-sm font-medium text-[#111827]">Get Financing</span>
                  <span className="block text-xs text-[#64748B] mt-0.5">
                    Canadian marine lending guidance
                  </span>
                </Link>
              </div>
            )}
          </div>

          {/* Sell Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('sell')}
            onMouseLeave={() => setOpenDropdown((prev) => (prev === 'sell' ? null : prev))}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'sell'}
              aria-haspopup="menu"
              onClick={() => setOpenDropdown((prev) => (prev === 'sell' ? null : 'sell'))}
              className={`relative py-5 inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isSellActive
                  ? 'text-[#0F223A] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0F223A]'
                  : 'text-[#475569] hover:text-[#0F223A]'
              }`}
            >
              <span>Sell</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'sell' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'sell' && (
              <div
                role="menu"
                className="absolute left-0 top-full w-64 bg-white border border-[#E5E4DF] shadow-[0_12px_32px_rgba(15,34,58,0.08)] py-2 rounded-sm"
              >
                <Link
                  role="menuitem"
                  to="/seller-representation"
                  className="block px-4 py-2.5 hover:bg-[#F8F7F4] transition-colors"
                >
                  <span className="block text-sm font-medium text-[#111827]">
                    Seller Representation
                  </span>
                  <span className="block text-xs text-[#64748B] mt-0.5">
                    Sell directly from your Muskoka boathouse
                  </span>
                </Link>
                <Link
                  role="menuitem"
                  to="/valuation"
                  className="block px-4 py-2.5 hover:bg-[#F8F7F4] transition-colors"
                >
                  <span className="block text-sm font-medium text-[#111827]">Free Valuation</span>
                  <span className="block text-xs text-[#64748B] mt-0.5">
                    Market-based Ontario pricing assessment
                  </span>
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/blog"
            className={`relative py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              location.pathname.startsWith('/blog')
                ? 'text-[#0F223A] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0F223A]'
                : 'text-[#475569] hover:text-[#0F223A]'
            }`}
          >
            Blog
          </Link>

          <Link
            to="/contact"
            className={`relative py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              location.pathname === '/contact'
                ? 'text-[#0F223A] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0F223A]'
                : 'text-[#475569] hover:text-[#0F223A]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/sell-your-boat"
            className="hidden md:inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#0F223A] hover:bg-[#173356] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Sell Your Boat
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#0F223A] border border-[#E5E4DF] rounded-sm"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#E5E4DF] px-5 py-6 space-y-6">
          <div className="space-y-1">
            <Link
              to="/"
              className="block py-2.5 text-base font-medium text-[#111827] border-b border-[#F3F2EE]"
            >
              Home
            </Link>

            <div className="pt-3 pb-1">
              <p className="text-xs font-medium text-[#64748B] mb-1.5">Buy</p>
              <div className="pl-3 space-y-1 border-l border-[#E5E4DF]">
                <Link to="/listings" className="block py-2 text-base text-[#111827]">
                  Listings
                </Link>
                <Link to="/buyer-concierge" className="block py-2 text-base text-[#111827]">
                  Buyer Concierge
                </Link>
                <Link to="/financing" className="block py-2 text-base text-[#111827]">
                  Get Financing
                </Link>
              </div>
            </div>

            <div className="pt-3 pb-1">
              <p className="text-xs font-medium text-[#64748B] mb-1.5">Sell</p>
              <div className="pl-3 space-y-1 border-l border-[#E5E4DF]">
                <Link to="/seller-representation" className="block py-2 text-base text-[#111827]">
                  Seller Representation
                </Link>
                <Link to="/valuation" className="block py-2 text-base text-[#111827]">
                  Free Valuation
                </Link>
              </div>
            </div>

            <Link
              to="/blog"
              className="block py-2.5 text-base font-medium text-[#111827] border-b border-[#F3F2EE]"
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className="block py-2.5 text-base font-medium text-[#111827] border-b border-[#F3F2EE]"
            >
              Contact
            </Link>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              to="/sell-your-boat"
              className="w-full inline-flex items-center justify-center py-3 px-4 text-sm font-medium text-white bg-[#0F223A] rounded-sm"
            >
              Sell Your Boat
            </Link>
            <a
              href={BROKERAGE_CONTACT.phoneHref}
              onClick={() => trackEvent('phone_click', { placement: 'mobile_menu' })}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium text-[#0F223A] border border-[#E5E4DF] rounded-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BROKERAGE_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
