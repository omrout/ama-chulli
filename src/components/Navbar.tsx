import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useCart } from '../context/CartContext';
import { formatInr } from '../utils/orderUtils';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Checkout', to: '/checkout' },
];

export function Navbar() {
  const { totalItemCount, totals, openCartDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#29251F]/10 bg-[#FFF6E9]/95 backdrop-blur-md">
      {/* Subtle top heritage strip */}
      <div className="bg-[#29251F] px-4 py-1.5 text-center text-xs font-medium text-[#FFF6E9]">
        <span className="font-odia text-[#D9A441]">{BUSINESS_CONFIG.brand.odiaTagline}</span>
        <span className="mx-2 text-[#FFF6E9]/40">•</span>
        <span>Fresh Homestyle Odia Delivery in {BUSINESS_CONFIG.delivery.estimatedDeliveryTime}</span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="AMA CHULLI Home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#A8492D] text-[#FFF6E9] shadow-xs transition-transform group-hover:scale-105">
            {/* Minimalist clay pot / chulha emblem */}
            <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
              <path
                d="M9 22c0 4.97 4.03 8.5 9 8.5s9-3.53 9-8.5v-3H9v3z"
                fill="currentColor"
              />
              <path d="M7.5 17.5h21a2 2 0 0 0-2-2h-17a2 2 0 0 0-2 2z" fill="#D9A441" />
              <path
                d="M14.5 12c0-2 1.8-3 1.8-5M19 12c0-2 1.8-3 1.8-5M23 12c0-1.6 1.2-2.5 1.2-4"
                stroke="#FFF6E9"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold tracking-tight text-[#29251F] sm:text-xl">
                {BUSINESS_CONFIG.brand.name}
              </span>
              <span className="font-odia text-sm font-semibold text-[#A8492D] sm:text-base">
                {BUSINESS_CONFIG.brand.odiaName}
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wide text-[#645B50]">
              {BUSINESS_CONFIG.brand.tagline}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[#A8492D] underline decoration-[#D9A441] decoration-2 underline-offset-8'
                    : 'text-[#29251F]/80 hover:text-[#A8492D]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Cart Button & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCartDrawer}
            aria-label={`Open cart with ${totalItemCount} items`}
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#A8492D] px-3.5 py-2 text-sm font-semibold text-[#FFF6E9] shadow-xs transition hover:bg-[#8A3A22]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#D9A441] px-1.5 text-xs font-extrabold text-[#29251F]">
              {totalItemCount}
            </span>
            {totals.subtotal > 0 && (
              <span className="hidden border-l border-[#FFF6E9]/25 pl-2.5 text-xs font-bold lg:inline">
                {formatInr(totals.subtotal)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#29251F]/15 text-[#29251F] transition hover:bg-[#F4E6D2] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#29251F]/10 bg-[#FFF6E9] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#A8492D]/10 text-[#A8492D]'
                      : 'text-[#29251F] hover:bg-[#F4E6D2]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
