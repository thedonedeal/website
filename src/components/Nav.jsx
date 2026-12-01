import React, { useEffect, useRef, useState } from 'react';
import useNav from '../hooks/useNav';
import { trackEvent } from '../helper/posthogHelper';
import { POSTHOG_EVENTS } from '../constants/posthogEvents';
import { Link, useLocation } from 'react-router-dom';
import { appUrl } from '../config/app';
import useUtmSource, { pageSlugFromPath } from '../hooks/useUtmSource';

const NAV_LINKS = [
  { key: 'investors', label: 'For Investors', href: '/investors', event: POSTHOG_EVENTS.HEADER.WEBSITE_HEADER_FOR_INVESTORS_CLICKED },
  { key: 'mandates', label: 'Mandates', href: '/mandates', event: POSTHOG_EVENTS.HEADER.WEBSITE_HEADER_MANDATES_CLICKED },
  { key: 'faq', label: 'FAQ', href: '/faq', event: POSTHOG_EVENTS.HEADER.WEBSITE_HEADER_FAQ_CLICKED },
  { key: 'blog', label: 'Blog', href: '/blog', event: POSTHOG_EVENTS.HEADER.WEBSITE_HEADER_BLOG_CLICKED },
  { key: 'about', label: 'About Us', href: '/about', event: POSTHOG_EVENTS.HEADER.WEBSITE_HEADER_ABOUT_US_CLICKED },
];

// The calculator lives in the product app, not on the marketing site.
const VALUATION_URL = appUrl('valuation-calculator');
// Descriptive link text for crawlers and screen readers. The accessible name
// starts with the visible label ("Get your valuation"), which is hidden below
// 1180px where only the icon shows.
const VALUATION_LABEL = 'Get your valuation with our free startup valuation calculator';
const VALUATION_TITLE = 'Free startup valuation calculator';

// Calculator glyph from the valuation-calculator design reference.
function CalculatorIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="3" width="14" height="18" rx="2.5" />
      <path d="M8.5 7.5h7" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01" />
    </svg>
  );
}

const brandLogoClass = 'brand-logo h-[26px] w-auto [body.is-light_&]:invert';
const linkClass =
  'whitespace-nowrap text-[14.5px] tracking-[-0.01em] text-[var(--bone-dim)] no-underline transition-colors duration-200 hover:text-[var(--bone)] [body.is-light_&]:text-[rgba(19,17,25,0.62)] [body.is-light_&]:hover:text-[#131119]';
const ctaClass =
  'nav-cta inline-flex items-center justify-center whitespace-nowrap rounded-[11px] px-5 py-[11px] text-[14.5px] font-semibold text-white no-underline shadow-[0_0_0_1px_rgba(255,255,255,.12),inset_0_1px_0_rgba(255,255,255,.22),0_8px_28px_rgba(92,111,255,.38)] transition-[filter,box-shadow,transform] duration-200 [background:radial-gradient(120%_160%_at_50%_-40%,rgba(166,174,255,.50),transparent_60%),linear-gradient(180deg,#6577FF_0%,#4B5CE8_100%)] hover:brightness-110 active:scale-[.98]';
const valuationBaseClass =
  'nav-valuation inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[11px] border border-white/[.16] bg-white/[.03] px-4 font-semibold text-[var(--bone)] no-underline transition-[background,border-color] duration-200 hover:border-white/30 hover:bg-white/[.07]';
// Header button: follows the page into light mode.
const valuationClass = `${valuationBaseClass} py-[10px] text-[14.5px] [body.is-light_&]:border-[rgba(19,17,25,0.16)] [body.is-light_&]:bg-transparent [body.is-light_&]:text-[#131119] [body.is-light_&]:hover:bg-[rgba(19,17,25,0.05)]`;
// Mobile menu button: the menu overlay is always dark, so it keeps the dark
// colours even when the page behind it is in light mode.
const mobileValuationClass = `${valuationBaseClass} mt-auto w-full py-4 text-[17px]`;

export default function Nav({ current }) {
  const headerRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  useNav();

  // "Get your valuation" tags the header as its source, like the header "Get
  // started" CTA ("home_header", "investors_header", …). An incoming
  // utm_source on the URL still wins.
  const { pathname } = useLocation();
  const valuationUtmSource = useUtmSource(`${pageSlugFromPath(pathname)}_header`);
  const valuationUrl = `${VALUATION_URL}?utm_source=${encodeURIComponent(valuationUtmSource)}`;

  useEffect(() => {
    document.body.classList.toggle('dd-nav-open', mobileOpen);
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.classList.remove('dd-nav-open');
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        className="topnav !fixed !inset-x-0 !top-0 !z-50 !flex !items-center !justify-between !border-b !border-transparent !px-[var(--gutter)] !py-[18px] !transition-[background,backdrop-filter,border-color,transform] !duration-300"
        id="topnav"
        ref={headerRef}
      >
        <Link className="inline-flex items-center no-underline" to="/" aria-label="Done Deal home">
          <img className={brandLogoClass} src="/assets/done-deal-icon.svg" alt="done.deals" />
        </Link>

        <nav className="nav-links hidden items-center gap-[34px] min-[801px]:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.key}
              className={`${linkClass}${current === link.key ? ' !text-[var(--purple)]' : ''}`}
              to={link.href}
              onClick={() => trackEvent(link.event)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-[10px] min-[801px]:flex">
          <Link
            className={valuationClass}
            to={valuationUrl}
            aria-label={VALUATION_LABEL}
            title={VALUATION_TITLE}
            onClick={() => trackEvent(POSTHOG_EVENTS.HEADER.WEBSITE_HEADER_GET_VALUATION_CLICKED)}
          >
            <CalculatorIcon className="h-4 w-4 flex-none text-[#B4BCFF] [body.is-light_&]:text-[var(--purple)]" />
            <span className="hidden min-[1180px]:inline">Get your valuation</span>
          </Link>
          <Link className={ctaClass} to="https://www.done.deals/get-started">
            Get started
          </Link>
        </div>

        <button
          className="dd-burger -mr-[9px] inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] border-0 bg-transparent p-0 min-[801px]:hidden"
          id="ddBurger"
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="ddMobNav"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className={`block h-0.5 w-6 rounded-sm bg-[var(--bone)] transition-transform duration-300 [body.is-light_&]:bg-[#131119]${mobileOpen ? ' translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 rounded-sm bg-[var(--bone)] transition-opacity duration-200 [body.is-light_&]:bg-[#131119]${mobileOpen ? ' opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 rounded-sm bg-[var(--bone)] transition-transform duration-300 [body.is-light_&]:bg-[#131119]${mobileOpen ? ' -translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </header>

      <nav
        className={`dd-mobnav fixed inset-0 z-[9998] flex flex-col bg-[rgba(8,8,12,0.97)] px-7 pb-10 pt-[104px] backdrop-blur-[22px] transition-[opacity,visibility,transform] duration-300 min-[801px]:hidden ${
          mobileOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }${mobileOpen ? ' is-open' : ''}`}
        id="ddMobNav"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="absolute inset-x-0 top-0 flex h-[72px] items-center justify-between px-5">
          <a className="inline-flex items-center" href="/" onClick={closeMobile} aria-label="Done Deal home">
            <img className={brandLogoClass} src="/assets/done-deal-icon.svg" alt="done.deals" />
          </a>
          <button
            className="dd-mn-close -mr-[9px] inline-flex h-11 w-11 items-center justify-center border-0 bg-transparent p-0 text-[var(--bone)]"
            id="ddNavClose"
            type="button"
            aria-label="Close menu"
            onClick={closeMobile}
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {NAV_LINKS.map((link) => (
          <Link
            key={link.key}
            className={`dd-mn-link border-b border-white/10 py-[18px] text-[30px] font-medium leading-tight tracking-[-0.02em] text-[var(--bone)] no-underline active:text-[var(--purple-soft)]${current === link.key ? ' !text-[var(--purple-soft)]' : ''}`}
            to={link.href}
            onClick={() => { trackEvent(link.event); closeMobile(); }}
          >
            {link.label}
          </Link>
        ))}

        <Link
          className={mobileValuationClass}
          to={valuationUrl}
          title={VALUATION_TITLE}
          onClick={() => { trackEvent(POSTHOG_EVENTS.HEADER.WEBSITE_HEADER_GET_VALUATION_CLICKED); closeMobile(); }}
        >
          <CalculatorIcon className="h-[18px] w-[18px] flex-none text-[#B4BCFF]" />
          Get your valuation
        </Link>

        <Link className={`${ctaClass} dd-mn-cta !mt-3 !w-full !py-[17px] !text-[17px]`} to="https://www.done.deals/get-started" onClick={closeMobile}>
          Get started
        </Link>
      </nav>
    </>
  );
}
