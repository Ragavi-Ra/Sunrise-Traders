import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { LOGO_IMAGE } from '@/constants/assets';

const NAV_LINKS = [
  { to: ROUTES.HOME, label: 'Home' },
  { to: ROUTES.PRODUCTS, label: 'Products' },
  { to: ROUTES.ABOUT, label: 'About Us' },
  { to: ROUTES.CONTACT, label: 'Contact Us' },
];

const SCROLL_THRESHOLD = 24;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === ROUTES.HOME;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isFloating = isHome && !isScrolled;
  const glassBackgroundStyle = {
    background: 'color-mix(in oklch, var(--color-sky) 75%, transparent)',
  } as const;

  return (
    <header
      className={`z-50 border border-white/30 backdrop-blur-md motion-reduce:transition-none ${
        isHome ? 'fixed' : 'sticky top-0 border-x-0 border-t-0'
      } ${
        isHome
          ? isFloating
            ? 'top-[var(--content-gutter)] left-[var(--content-gutter)] right-[var(--content-gutter)] rounded-[var(--radius)] shadow-lg'
            : 'top-0 left-0 right-0 rounded-none shadow-md'
          : 'shadow-none'
      } transition-[top,left,right,border-radius,box-shadow] duration-300 ease-out`}
      style={isHome ? glassBackgroundStyle : { background: 'var(--color-sky)' }}
    >
      <div className="container-fluid flex h-16 items-center justify-between">
        <NavLink
          to={ROUTES.HOME}
          className="flex items-center gap-2 text-xl font-bold text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500 focus-visible:outline-offset-2"
        >
          <img
            src={LOGO_IMAGE}
            alt=""
            className="h-20 w-auto object-contain"
            aria-hidden
          />
        </NavLink>

        <nav className="hidden md:flex md:items-center md:gap-8" aria-label="Main navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500 focus-visible:outline-offset-2 ${
                  isActive ? 'font-semibold text-primary-600' : 'text-neutral-700 hover:text-primary-600'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-neutral-700 hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500 md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className={`border-t md:hidden ${
            isHome ? 'border-white/20 backdrop-blur-md' : 'border-white/30'
          }`}
          style={isHome ? glassBackgroundStyle : { background: 'var(--color-sky)' }}
          aria-label="Mobile navigation"
        >
          <div className="container-fluid flex flex-col gap-1 py-4">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-100 text-primary-600'
                      : 'text-neutral-700 hover:bg-white/30'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
