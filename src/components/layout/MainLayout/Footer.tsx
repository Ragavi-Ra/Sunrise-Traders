import { Link, NavLink } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Award, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { COMPANY_INFO } from '@/constants/data';
import { LOGO_IMAGE } from '@/constants/assets';

const QUICK_LINKS = [
  { to: ROUTES.HOME, label: 'Home' },
  { to: ROUTES.PRODUCTS, label: 'Products' },
  { to: ROUTES.ABOUT, label: 'About Us' },
  { to: ROUTES.CONTACT, label: 'Contact Us' },
];

const INDUSTRIES_LINKS = [
  'Schools',
  'Colleges',
  'Corporate Offices',
  'Retail Distributors',
  'Government Institutions',
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-neutral-900 text-white">
      <div className="container-fluid py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              to={ROUTES.HOME}
              className="inline-flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500"
            >
              <img
                src={LOGO_IMAGE}
                alt=""
                className="h-8 w-auto object-contain"
                aria-hidden
              />
              <span className="sr-only">Sunrise Traders</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              Trusted notebook manufacturing partner delivering excellence in every page. Premium
              quality, bulk supply, and custom printing across India.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {QUICK_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className="text-sm text-neutral-300 transition-colors hover:text-primary-400 focus-visible:text-primary-400"
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white">Industries Served</h3>
            <ul className="mt-4 space-y-2">
              {INDUSTRIES_LINKS.map((label) => (
                <li key={label} className="text-sm text-neutral-300">
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-primary-400">
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-primary-400">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{COMPANY_INFO.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-700 pt-8 md:flex-row">
          <p className="text-sm text-neutral-400">
            © {currentYear} Sunrise Traders. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Award className="h-5 w-5 text-neutral-500" aria-hidden />
            <div className="flex gap-3">
              <a
                href="#"
                className="text-neutral-400 transition-colors hover:text-primary-400"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-neutral-400 transition-colors hover:text-primary-400"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-neutral-400 transition-colors hover:text-primary-400"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-neutral-400 transition-colors hover:text-primary-400"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
