import { PLACEHOLDER_IMAGE } from './assets';

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  fullDescription?: string;
  variants?: ProductVariant;
}

export interface ProductVariant {
  sizes?: string[];
  pages?: string[];
  bindingTypes?: string[];
}

export const BRANDING_STRIP = [
  { label: 'Premium Quality', icon: 'award' },
  { label: 'Bulk Supply', icon: 'package' },
  { label: 'Custom Printing', icon: 'printer' },
  { label: 'Pan India Distribution', icon: 'map' },
] as const;

const LONG_FULLSCAPE_PAGES = ['56', '60', '64', '120', '136', '144', '152', '240', '288'];
const KING_PAGES = ['136', '144', '152'];
const SHORT_COLLEGE_PAGES = ['56', '64', '136', '144', '152'];

function product(
  id: string,
  name: string,
  description: string,
  fullDescription: string,
  pages: string[]
): Product {
  return {
    id,
    name,
    description,
    image: PLACEHOLDER_IMAGE,
    fullDescription,
    variants: { pages },
  };
}

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'long-fullscape-ruled',
    name: 'Long Size Notebook (Fullscape) - Ruled',
    description: 'Fullscape ruled notebooks. Available in multiple page counts.',
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: 'king-ruled',
    name: 'King Size Notebook - Ruled',
    description: 'King size ruled notebooks for students and professionals.',
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: 'short-college-maths',
    name: 'Short Size Notebook (College Special) - Maths',
    description: 'College special maths notebooks. Multiple page options.',
    image: PLACEHOLDER_IMAGE,
  },
];

export const ALL_PRODUCTS: Product[] = [
  // Long Size Notebook (Fullscape)
  product(
    'long-fullscape-unruled',
    'Long Size Notebook (Fullscape) - Unruled',
    'Fullscape unruled notebooks. Available in 56 to 288 pages.',
    'Premium long size (Fullscape) unruled notebooks. Ideal for sketching, drafting and free-form note-taking. Available in the page counts listed.',
    LONG_FULLSCAPE_PAGES
  ),
  product(
    'long-fullscape-ruled',
    'Long Size Notebook (Fullscape) - Ruled',
    'Fullscape ruled notebooks. Multiple page options.',
    'Long size (Fullscape) ruled notebooks for students and professionals. Quality paper, clear ruling. Available in the page counts listed.',
    LONG_FULLSCAPE_PAGES
  ),
  product(
    'long-fullscape-accountancy',
    'Long Size Notebook (Fullscape) - Accountancy',
    'Fullscape accountancy notebooks. 56 to 288 pages.',
    'Accountancy format long size (Fullscape) notebooks for accounts and ledger use. Available in the page counts listed.',
    LONG_FULLSCAPE_PAGES
  ),
  product(
    'long-fullscape-margin-unruled',
    'Long Size Notebook (Fullscape) - Margin Unruled',
    'Fullscape margin unruled notebooks. Multiple page counts.',
    'Long size (Fullscape) margin unruled notebooks. Unruled writing area with margin. Available in the page counts listed.',
    LONG_FULLSCAPE_PAGES
  ),
  // King Size Notebook
  product(
    'king-unruled',
    'King Size Notebook - Unruled',
    'King size unruled notebooks. 136, 144 or 152 pages.',
    'King size unruled notebooks for versatile use. Available in 136, 144 and 152 pages.',
    KING_PAGES
  ),
  product(
    'king-ruled',
    'King Size Notebook - Ruled',
    'King size ruled notebooks. 136, 144, 152 pages.',
    'King size ruled notebooks. Popular for school and college. Available in 136, 144 and 152 pages.',
    KING_PAGES
  ),
  product(
    'king-2-line',
    'King Size Notebook - 2 Line',
    'King size 2-line notebooks. 136, 144, 152 pages.',
    'King size 2-line format notebooks. Available in 136, 144 and 152 pages.',
    KING_PAGES
  ),
  product(
    'king-4-line',
    'King Size Notebook - 4 Line',
    'King size 4-line notebooks. 136, 144, 152 pages.',
    'King size 4-line format notebooks. Available in 136, 144 and 152 pages.',
    KING_PAGES
  ),
  product(
    'king-maths',
    'King Size Notebook - Maths',
    'King size maths notebooks. 136, 144, 152 pages.',
    'King size maths grid notebooks. Available in 136, 144 and 152 pages.',
    KING_PAGES
  ),
  product(
    'king-science',
    'King Size Notebook - Science',
    'King size science notebooks. 136, 144, 152 pages.',
    'King size science format notebooks. Available in 136, 144 and 152 pages.',
    KING_PAGES
  ),
  product(
    'king-checked',
    'King Size Notebook - Checked / Square',
    'King size checked notebooks. 136, 144, 152 pages.',
    'King size checked (square grid) notebooks. Available in 136, 144 and 152 pages.',
    KING_PAGES
  ),
  // Short Size Notebook (College Special)
  product(
    'short-college-unruled',
    'Short Size Notebook (College Special) - Unruled',
    'College special unruled. 56, 64, 136, 144, 152 pages.',
    'Short size (College Special) unruled notebooks. Available in 56, 64, 136, 144 and 152 pages.',
    SHORT_COLLEGE_PAGES
  ),
  product(
    'short-college-ruled',
    'Short Size Notebook (College Special) - Ruled',
    'College special ruled. Multiple page options.',
    'Short size (College Special) ruled notebooks. Available in 56, 64, 136, 144 and 152 pages.',
    SHORT_COLLEGE_PAGES
  ),
  product(
    'short-college-2-line',
    'Short Size Notebook (College Special) - 2 Line',
    'College special 2-line. 56, 64, 136, 144, 152 pages.',
    'Short size (College Special) 2-line notebooks. Available in the page counts listed.',
    SHORT_COLLEGE_PAGES
  ),
  product(
    'short-college-4-line',
    'Short Size Notebook (College Special) - 4 Line',
    'College special 4-line. 56, 64, 136, 144, 152 pages.',
    'Short size (College Special) 4-line notebooks. Available in the page counts listed.',
    SHORT_COLLEGE_PAGES
  ),
  product(
    'short-college-maths',
    'Short Size Notebook (College Special) - Maths',
    'College special maths. 56, 64, 136, 144, 152 pages.',
    'Short size (College Special) maths grid notebooks. Available in the page counts listed.',
    SHORT_COLLEGE_PAGES
  ),
  product(
    'short-college-science',
    'Short Size Notebook (College Special) - Science',
    'College special science. 56, 64, 136, 144, 152 pages.',
    'Short size (College Special) science format notebooks. Available in the page counts listed.',
    SHORT_COLLEGE_PAGES
  ),
  product(
    'short-college-checked',
    'Short Size Notebook (College Special) - Checked / Square',
    'College special checked. 56, 64, 136, 144, 152 pages.',
    'Short size (College Special) checked (square grid) notebooks. Available in the page counts listed.',
    SHORT_COLLEGE_PAGES
  ),
  // Special Products
  {
    id: 'special-account-books',
    name: 'Account Books',
    description: 'Account books for ledger and record-keeping.',
    image: PLACEHOLDER_IMAGE,
    fullDescription:
      'Account books for business and institutional use. Suitable for ledger entries and record-keeping. Contact us for page options and bulk orders.',
  },
];

export const INDUSTRIES = [
  {
    title: 'Schools',
    description: 'Exercise books, registers, and stationery for K-12 institutions.',
    icon: 'school' as const,
  },
  {
    title: 'Colleges',
    description: 'Academic notebooks and lab books for higher education.',
    icon: 'graduation-cap' as const,
  },
  {
    title: 'Corporate Offices',
    description: 'Executive journals, branded supplies for businesses.',
    icon: 'building' as const,
  },
  {
    title: 'Retail Distributors',
    description: 'Wholesale supply for retail outlets across India.',
    icon: 'store' as const,
  },
  {
    title: 'Government Institutions',
    description: 'Tender-based supply for government offices.',
    icon: 'landmark' as const,
  },
];

export const WHY_CHOOSE_US = [
  { title: 'High Quality Paper', icon: 'file-text' as const },
  { title: 'Durable Binding', icon: 'book-open' as const },
  { title: 'Custom Printing Available', icon: 'printer' as const },
  { title: 'Competitive Pricing', icon: 'badge-indian-rupee' as const },
];

export const COMPANY_INFO = {
  address: '123 Industrial Area, Phase 2, New Delhi 110020',
  phone: '+91 98765 43210',
  email: 'contact@sunrisetraders.in',
  workingHours: 'Mon - Sat: 9:00 AM - 6:00 PM',
};

export const TIMELINE = [
  { year: '2010', title: 'Established', description: 'Sunrise Traders founded with a vision to deliver quality notebooks.' },
  { year: '2015', title: 'Growth Milestone', description: 'Expanded production capacity and product range.' },
  { year: '2020', title: 'Expansion', description: 'Pan India distribution network established.' },
  { year: '2026', title: 'Current Operations', description: 'Serving 500+ institutions and distributors nationwide.' },
];

export const FAQS = [
  {
    q: 'Do you offer bulk discounts?',
    a: 'Yes, we offer competitive bulk pricing for orders above 500 units. Contact us for a custom quote.',
  },
  {
    q: 'Can we customize notebooks?',
    a: 'Absolutely. We offer custom printing, branding, and specifications. Minimum order quantities apply.',
  },
  {
    q: 'What is the minimum order quantity?',
    a: 'MOQ varies by product. For standard notebooks, minimum is 100 units. Custom orders may have higher MOQs.',
  },
  {
    q: 'What is the delivery timeline?',
    a: 'Standard orders ship within 5-7 business days. Bulk and custom orders typically take 2-3 weeks.',
  },
  {
    q: 'Do you deliver across India?',
    a: 'Yes, we have pan-India distribution. Delivery time depends on location.',
  },
];
