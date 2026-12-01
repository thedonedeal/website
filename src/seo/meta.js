// Single source of truth for per-route SEO metadata, used by both the <Seo />
// component (client + SSR render) and scripts/prerender.mjs (sitemap.xml).
//
// SITE_URL intentionally points at the production domain (done.deals), not the
// preview deployment host — canonical/OG URLs must resolve to where the site
// will actually live once DNS cuts over from Webflow.
import { POSTS } from '../data/posts';

export const SITE_URL = 'https://www.done.deals';
export const SITE_NAME = 'Done Deal';
export const DEFAULT_OG_IMAGE = '/assets/og/done-deal-og.png';

// Brand terms appended to every page's keywords.
const BRAND_KEYWORDS = ['Done Deal', 'done.deals'];

// Merges keyword lists, drops case-insensitive duplicates, and appends the
// brand terms. Keep each page's list short and specific to that page — long,
// repetitive keyword lists read as spam to the engines that still use them.
function withBrand(...lists) {
  const seen = new Set();
  return [...lists.flat(), ...BRAND_KEYWORDS].filter((kw) => {
    const key = kw.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Core topics the business covers — used for the Organization schema's
// `knowsAbout`, which search engines read even though they ignore the
// keywords meta tag.
export const ORGANIZATION_TOPICS = [
  'Investment banking',
  'Mergers and acquisitions',
  'Sell-side M&A advisory',
  'Buy-side acquisition sourcing',
  'Startup fundraising',
  'Growth and acquisition financing',
  'Acquihires',
  'Startup valuation',
  'Due diligence',
  'Mid-market M&A in India',
];

export const ROUTE_META = {
  '/': {
    title: 'Investment bank for ambitious founders | Done Deal',
    description:
      "Done Deal is the AI-native investment bank for founders raising capital and buyers sourcing acquisitions. We run every deal from mandate to close.",
    keywords: withBrand([
      'AI investment bank',
      'AI-native investment bank',
      'investment bank India',
      'M&A advisory India',
      'mergers and acquisitions India',
      'mid-market M&A India',
      'sell my startup',
      'sell my business India',
      'startup acquisition India',
      'startup fundraising India',
      'raise capital for startups',
      'sell-side advisory',
      'success fee M&A advisor',
      'no retainer investment bank',
      'startup valuation calculator',
      'free startup valuation India',
    ]),
  },
  '/investors': {
    title: 'Find Your Next Acquisition | Done Deal for Investors',
    description:
      'Source vetted, high-intent acquisition and investment opportunities before the market does — Done Deal connects investors with founder-verified deal flow.',
    keywords: withBrand([
      'buy a business in India',
      'startups for sale India',
      'companies for sale India',
      'acquisition opportunities India',
      'investment opportunities India',
      'proprietary deal flow',
      'verified deal flow',
      'buy-side deal sourcing',
      'acquisition sourcing',
      'acquihire India',
      'family office deal flow',
      'corporate venture capital India',
      'strategic acquisitions',
    ]),
  },
  '/mandates': {
    title: 'Live Buyer Mandates | Done Deal',
    description:
      'Browse live mandates from buyers ready to deploy capital now. See what active acquirers and investors are looking for on Done Deal.',
    keywords: withBrand([
      'buyer mandates',
      'live buyer mandates',
      'acquisition mandates',
      'investment mandates',
      'active acquirers India',
      'strategic buyers India',
      'investors looking to acquire startups',
      'find buyers for my business',
      'M&A buyers India',
      'startup valuation calculator',
    ]),
  },
  '/faq': {
    title: 'Frequently Asked Questions | Done Deal',
    description:
      'Everything you need to know about getting acquired, raising capital, and how Done Deal works — for founders and buyers alike.',
    keywords: withBrand([
      'how to sell my startup',
      'how to get acquired',
      'how to raise capital',
      'M&A process',
      'investment banking fees India',
      'M&A success fee',
      'no retainer M&A advisor',
      'acquihire fee',
      'confidential business sale',
    ]),
  },
  '/blog': {
    title: 'The Done Deal Blog — Insights for Founders & Buyers',
    description:
      'Guides and insights on M&A, fundraising, due diligence, and deal-making from the team behind Done Deal.',
    keywords: withBrand([
      'M&A blog',
      'M&A insights India',
      'recent M&A deals India',
      'startup acquisitions India',
      'startup fundraising guide',
      'due diligence',
      'confidential information memorandum',
      'private equity India',
      'deal-making insights',
    ]),
  },
  '/legal': {
    title: 'Terms & Privacy Policy | Done Deal',
    description:
      'The terms and policies that govern your use of Done Deal — for investors, for companies, and the data we hold on your behalf.',
    keywords: withBrand([
      'Done Deal terms of service',
      'Done Deal privacy policy',
      'Done Deal terms and conditions',
    ]),
  },
  '/contact': {
    title: 'Contact Us | Done Deal',
    description:
      "Have questions about a deal, a mandate, or a partnership? Get in touch with the Done Deal team.",
    keywords: withBrand([
      'contact Done Deal',
      'talk to an investment banker',
      'investment banker India',
      'M&A advisor India',
      'sell my business consultation',
      'fundraising advisor India',
    ]),
  },
  '/about': {
    title: 'About Done Deal | An Investment Bank, Backed by AI',
    description:
      'Done Deal pairs AI-driven buyer discovery and document generation with experienced bankers to get deals done faster.',
    keywords: withBrand([
      'about Done Deal',
      'Done Deal team',
      'AI investment banking',
      'AI-native investment bank',
      'AI M&A advisory',
      'investment bankers India',
      'boutique investment bank India',
    ]),
  },
};

// Topic keywords shared by every blog post in a category (post.cat).
const BLOG_CATEGORY_KEYWORDS = {
  deal: ['M&A deals India', 'startup acquisitions India', 'startup funding India'],
  buyer: ['M&A for investors', 'acquisition strategy', 'deal sourcing'],
  founder: ['startup founders India', 'selling a startup', 'startup fundraising'],
};

export function resolveImageUrl(image) {
  if (!image) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  if (image.startsWith('http') || image.startsWith('data:')) return image;
  return `${SITE_URL}${image}`;
}

export function getBlogPostMeta(post) {
  return {
    title: `${post.title} | Done Deal Blog`,
    description: post.excerpt,
    image: post.image,
    path: `/blog/${post.slug}`,
    keywords: withBrand(post.keywords ?? [], BLOG_CATEGORY_KEYWORDS[post.cat] ?? []),
  };
}

// Every route the app serves, used to drive prerendering + sitemap generation.
export function getAllRoutes() {
  const staticRoutes = Object.keys(ROUTE_META);
  const blogRoutes = POSTS.map((post) => `/blog/${post.slug}`);
  return [...staticRoutes, ...blogRoutes];
}
