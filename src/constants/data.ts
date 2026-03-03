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

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic A4 Notebook',
    description: 'Premium quality ruled notebooks for students and professionals.',
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: '2',
    name: 'Spiral Bound Diary',
    description: 'Durable spiral binding for easy page turning.',
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: '3',
    name: 'Executive Journal',
    description: 'Elegant hardcover for corporate use.',
    image: PLACEHOLDER_IMAGE,
  },
];

export const ALL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic A4 Notebook',
    description: 'Premium quality ruled notebooks for students and professionals.',
    image: PLACEHOLDER_IMAGE,
    fullDescription:
      'Our flagship A4 notebook features 80 GSM paper, smooth ruling, and a sturdy cover. Ideal for students, teachers, and office use. Available in multiple page counts and binding options.',
    variants: {
      sizes: ['A4', 'A5'],
      pages: ['100', '200', '300'],
      bindingTypes: ['Spiral', 'Softcover', 'Hardcover'],
    },
  },
  {
    id: '2',
    name: 'Spiral Bound Diary',
    description: 'Durable spiral binding for easy page turning.',
    image: PLACEHOLDER_IMAGE,
    fullDescription:
      'Perfect for daily planning and note-taking. The spiral binding allows the notebook to lie flat and pages turn effortlessly.',
    variants: {
      sizes: ['A4', 'A5'],
      pages: ['100', '200'],
      bindingTypes: ['Spiral'],
    },
  },
  {
    id: '3',
    name: 'Executive Journal',
    description: 'Elegant hardcover for corporate use.',
    image: PLACEHOLDER_IMAGE,
    fullDescription:
      'A premium hardcover journal designed for executives and professionals. Features high-quality paper and refined finish.',
    variants: {
      sizes: ['A4', 'A5'],
      pages: ['200', '300'],
      bindingTypes: ['Hardcover'],
    },
  },
  {
    id: '4',
    name: 'School Exercise Book',
    description: 'Affordable notebooks for schools and institutions.',
    image: PLACEHOLDER_IMAGE,
    fullDescription:
      'Cost-effective exercise books meeting educational standards. Bulk orders available for schools.',
  },
  {
    id: '5',
    name: 'Custom Branded Notebook',
    description: 'Notebooks with your logo and branding.',
    image: PLACEHOLDER_IMAGE,
    fullDescription:
      'Custom printing available for corporate branding. Minimum order quantities apply.',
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
